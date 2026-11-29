"""
Compatibility router bridging SK's NagarDrishti-Frontend (/api/...) directly
to NagarDrishti's live FastAPI v2.1 + Supabase + Gemini 3.8 Flash backend,
now with instant cross-device Real-Time Sync via Server-Sent Events (/api/stream).
"""

import asyncio
import base64
import json
import random
from datetime import datetime, timezone
from typing import Any, Optional

import httpx
from fastapi import APIRouter, BackgroundTasks, HTTPException, Query, Request
from fastapi.responses import StreamingResponse

from ai_service import (
    _call_json,
    guess_category_from_text,
    translate_officer_query,
)

sk_router = APIRouter(prefix="/api", tags=["SK Frontend Bridge & Real-Time"])

_deps: dict[str, Any] = {}
_otp_store: dict[str, str] = {}

# Thread-safe Server-Sent Events (SSE) broadcaster
_sse_clients: set[asyncio.Queue] = set()
_sse_loop: Optional[asyncio.AbstractEventLoop] = None

ASSET_REGISTRY = {
    "LPU-GATE1-POLE04": {
        "tag_id": "LPU-GATE1-POLE04",
        "asset_name": "Streetlight Pole #04, LPU Gate 1",
        "category": "Streetlights",
        "lat": 31.2536,
        "lng": 75.7037,
        "ward": "Ward 12 (LPU GT Road Corridor)",
        "landmark": "Opposite LPU Main Gate 1, Phagwara",
    },
    "LPU-TOILET-04": {
        "tag_id": "LPU-TOILET-04",
        "asset_name": "Public Toilet Complex #04, Law Gate",
        "category": "Public Toilets",
        "lat": 31.2554,
        "lng": 75.7049,
        "ward": "Ward 12 (Law Gate Market)",
        "landmark": "Near Law Gate Bus Stop, Phagwara",
    },
    "ND-BIN-102": {
        "tag_id": "ND-BIN-102",
        "asset_name": "Community Waste Compactor #102",
        "category": "Waste Management",
        "lat": 31.2520,
        "lng": 75.7061,
        "ward": "Ward 04 (Phagwara Urban)",
        "landmark": "GT Road Service Lane, Phagwara",
    },
}


def init_sk_router(supabase, haversine_fn, upload_fn, pipeline_fn):
    _deps["supabase"] = supabase
    _deps["haversine"] = haversine_fn
    _deps["upload"] = upload_fn
    _deps["pipeline"] = pipeline_fn


def broadcast_realtime_update(reason: str = "updated", issue_id: Optional[str] = None):
    """Thread-safe broadcast to all connected browsers/phones via SSE (< 100ms)."""
    if not _sse_clients or _sse_loop is None or _sse_loop.is_closed():
        return
    payload = json.dumps({
        "type": "refresh",
        "reason": reason,
        "id": issue_id,
        "ts": datetime.now(timezone.utc).isoformat(),
    })

    def _enqueue_all():
        for q in list(_sse_clients):
            try:
                q.put_nowait(payload)
            except asyncio.QueueFull:
                pass

    try:
        _sse_loop.call_soon_threadsafe(_enqueue_all)
    except Exception:
        pass


@sk_router.get("/stream")
async def realtime_stream(request: Request):
    """Server-Sent Events stream pushing instant cross-device updates with 20s keepalive."""
    global _sse_loop
    _sse_loop = asyncio.get_running_loop()
    queue: asyncio.Queue = asyncio.Queue(maxsize=20)
    _sse_clients.add(queue)

    async def event_generator():
        try:
            yield f"data: {json.dumps({'type': 'connected', 'clients': len(_sse_clients)})}\n\n"
            while True:
                if await request.is_disconnected():
                    break
                try:
                    msg = await asyncio.wait_for(queue.get(), timeout=20.0)
                    yield f"data: {msg}\n\n"
                except asyncio.TimeoutError:
                    # Keepalive comment prevents Render proxy from closing idle SSE stream
                    yield ": keepalive\n\n"
        finally:
            _sse_clients.discard(queue)

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


def _db():
    sb = _deps.get("supabase")
    if not sb:
        raise HTTPException(status_code=500, detail="Supabase not configured")
    return sb


def _row_to_sk_issue(r: dict) -> dict:
    status_map = {
        "Reported": "Submitted",
        "Assigned": "Assigned",
        "In Progress": "In Progress",
        "Verified": "Resolved",
        "Reopened": "Reopened",
    }
    score = int(r.get("severity_score") or 55)
    title = (r.get("english_description") or r.get("description") or f"{r.get('category', 'Civic')} Defect").strip()
    summary = r.get("ai_reasoning") or title
    ward = r.get("sensitive_zone_name") or (
        "Delicate Zone (School/Hospital)" if r.get("location_tier") == "delicate_zone"
        else "High-Traffic Corridor" if r.get("location_tier") == "high_traffic_corridor"
        else "LPU / Jalandhar Municipal Corridor"
    )
    return {
        "id": r["id"],
        "title_en": title[:72],
        "title_hi": title[:72],
        "title_pa": title[:72],
        "category": r.get("category") or "Roads",
        "severity": r.get("severity") or "Medium",
        "severityScore": max(1, min(10, round(score / 10))),
        "aiPriorityScore": score,
        "aiConfidence": 95,
        "status": status_map.get(r.get("status"), r.get("status") or "Submitted"),
        "coordinates": {"lat": float(r.get("lat") or 31.2536), "lng": float(r.get("lng") or 75.7037)},
        "location_en": r.get("sensitive_zone_name") or f"GPS {float(r.get('lat') or 31.2536):.4f}°N, {float(r.get('lng') or 75.7037):.4f}°E",
        "ward_en": ward,
        "imageUrl": r.get("before_photo_url") or "",
        "resolvedImageUrl": r.get("after_photo_url"),
        "damageSummary_en": summary,
        "affectedCount": int(r.get("duplicate_count") or 1),
        "hazards_en": r.get("hazards") or [],
        "reportedAt": r.get("created_at") or "Just now",
        "slaHoursRemaining": 8 if r.get("severity") == "Critical" else 24,
        "assignedDept": f"{r.get('category', 'Municipal')} Engineering Wing",
        "assignedCrew": "Zonal Rapid Action Squad",
        "auditStatus": r.get("verification_note"),
        "occurrence_risk": r.get("occurrence_risk", 3),
        "disease_risk": r.get("disease_risk", 1),
        "location_tier": r.get("location_tier", "colony"),
        "repair_quality_score": r.get("repair_quality_score"),
        "ai_status": r.get("ai_status", "done"),
    }


@sk_router.get("/issues")
def sk_list_issues():
    rows = _db().table("reports").select("*").order("severity_score", desc=True).order("created_at", desc=True).execute().data or []
    return {"issues": [_row_to_sk_issue(r) for r in rows]}


@sk_router.get("/issues/{issue_id}")
def sk_get_issue(issue_id: str):
    rows = _db().table("reports").select("*").eq("id", issue_id).execute().data or []
    if not rows:
        raise HTTPException(status_code=404, detail="Issue not found")
    return {"issue": _row_to_sk_issue(rows[0])}


@sk_router.post("/issues")
def sk_create_issue(payload: dict, background_tasks: BackgroundTasks):
    coords = payload.get("coordinates") or {}
    lat = float(coords.get("lat") or payload.get("lat") or 31.2536)
    lng = float(coords.get("lng") or payload.get("lng") or 75.7037)
    desc = payload.get("description") or payload.get("title_en") or ""
    cat = payload.get("category") or guess_category_from_text(desc)
    img_raw = payload.get("imageUrl") or ""

    image_bytes = None
    mime_type = "image/jpeg"
    photo_url = img_raw

    if isinstance(img_raw, str) and img_raw.startswith("data:image/"):
        try:
            header, b64_data = img_raw.split(",", 1)
            mime_type = header.split(";")[0].replace("data:", "")
            image_bytes = base64.b64decode(b64_data)
            photo_url = _deps["upload"](image_bytes, mime_type, prefix="before")
        except Exception:
            photo_url = "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80"

    record = {
        "category": cat,
        "severity": payload.get("severity") or "Medium",
        "severity_score": 60,
        "status": "Reported",
        "lat": lat,
        "lng": lng,
        "description": desc,
        "before_photo_url": photo_url or "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80",
        "before_photo_mime": mime_type,
        "duplicate_count": 1,
        "near_sensitive_zone": False,
        "ai_status": "pending" if image_bytes else "done",
        "ai_reasoning": "AI analysis queued..." if image_bytes else (desc or "Submitted via NagarDrishti portal."),
    }
    inserted = _db().table("reports").insert(record).execute().data[0]
    broadcast_realtime_update("new_report", inserted["id"])
    if image_bytes and _deps.get("pipeline"):
        background_tasks.add_task(_deps["pipeline"], inserted["id"], image_bytes, mime_type, lat, lng, desc)
    return {"issue": _row_to_sk_issue(inserted)}


@sk_router.patch("/issues/{issue_id}")
def sk_update_issue(issue_id: str, payload: dict):
    updates: dict[str, Any] = {"updated_at": datetime.now(timezone.utc).isoformat()}
    if "status" in payload:
        st = payload["status"]
        updates["status"] = "Verified" if st == "Resolved" else "Reported" if st == "Submitted" else st
    if "resolvedImageUrl" in payload and payload["resolvedImageUrl"]:
        updates["after_photo_url"] = payload["resolvedImageUrl"]
    if "auditStatus" in payload and payload["auditStatus"]:
        updates["verification_note"] = str(payload["auditStatus"])
    res = _db().table("reports").update(updates).eq("id", issue_id).execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="Issue not found")
    broadcast_realtime_update("status_updated", issue_id)
    return {"issue": _row_to_sk_issue(res.data[0])}


@sk_router.post("/issues/{issue_id}/upvote")
def sk_upvote_issue(issue_id: str, delta: int = Query(1)):
    rows = _db().table("reports").select("*").eq("id", issue_id).execute().data or []
    if not rows:
        raise HTTPException(status_code=404, detail="Issue not found")
    r = rows[0]
    new_cnt = max(1, int(r.get("duplicate_count") or 1) + delta)
    new_score = max(10, min(100, int(r.get("severity_score") or 55) + (3 if delta > 0 else -3)))
    updated = _db().table("reports").update({
        "duplicate_count": new_cnt,
        "severity_score": new_score,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }).eq("id", issue_id).execute().data[0]
    broadcast_realtime_update("upvote", issue_id)
    return {"issue": _row_to_sk_issue(updated)}


@sk_router.post("/issues/{issue_id}/rate")
def sk_rate_issue(issue_id: str, payload: dict):
    rating = payload.get("rating", 5)
    comment = payload.get("comment", "")
    note = f"Citizen Rating: {rating}/5 — {comment}".strip()
    _db().table("reports").update({
        "status": "Verified",
        "verification_note": note,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }).eq("id", issue_id).execute()
    broadcast_realtime_update("rated", issue_id)
    return {"ok": True, "note": note}


@sk_router.get("/nearby")
def sk_nearby_issues(lat: float, lng: float, radius_m: float = 30, fallback_radius_m: float = 250):
    rows = _db().table("reports").select("*").neq("status", "Verified").execute().data or []
    hav = _deps["haversine"]
    close = [r for r in rows if hav(lat, lng, r["lat"], r["lng"]) <= radius_m]
    if not close:
        close = [r for r in rows if hav(lat, lng, r["lat"], r["lng"]) <= fallback_radius_m]
    return {"issues": [_row_to_sk_issue(r) for r in close[:5]]}


@sk_router.get("/tags/{tag_id}")
def sk_lookup_tag(tag_id: str):
    key = tag_id.strip().upper()
    tag = ASSET_REGISTRY.get(key) or {
        "tag_id": key,
        "asset_name": f"Municipal Asset {key}",
        "category": "Streetlights" if "POLE" in key else "Public Toilets" if "TOILET" in key else "Waste Management",
        "lat": 31.2536,
        "lng": 75.7037,
        "ward": "Ward 12 (LPU Corridor)",
        "landmark": f"QR-Tagged Civic Asset ({key})",
    }
    return {"tag": tag}


@sk_router.post("/drishti/ask")
def sk_drishti_ask(payload: dict):
    prompt = str(payload.get("prompt") or "").strip()
    role = payload.get("role", "citizen")

    if role == "officer":
        tr = translate_officer_query(prompt)
        rows = _db().table("reports").select("*").order("severity_score", desc=True).execute().data or []
        f = tr.get("filters") or {}
        if "category" in f:
            rows = [r for r in rows if r.get("category") == f["category"]]
        if "severity" in f:
            rows = [r for r in rows if r.get("severity") == f["severity"]]
        if "status" in f:
            rows = [r for r in rows if r.get("status") == f["status"]]
        return {
            "answer": f"{tr.get('explanation', 'Query complete.')} Found {len(rows)} matching live report(s) in Supabase.",
            "data_points": [
                {
                    "id": r["id"],
                    "title": (r.get("english_description") or r.get("description") or r["category"])[:60],
                    "severity": r["severity"],
                    "tier": r["severity"],
                }
                for r in rows[:4]
            ],
        }

    ai = _call_json([
        f"""Polish this rough civic complaint into a crisp formal report: "{prompt}"
Return ONLY JSON:
{{"suggested_category": "Roads|Streetlights|Drainage Systems|Public Toilets|Water Facilities|Waste Management",
 "suggested_severity": "Critical|High|Medium|Low",
 "sla_hours": 24,
 "title": "short title max 10 words",
 "polished_description": "formal 1-2 sentence report"}}"""
    ])
    if isinstance(ai, dict) and ai.get("polished_description"):
        return ai
    cat = guess_category_from_text(prompt)
    return {
        "suggested_category": cat,
        "suggested_severity": "High",
        "sla_hours": 24,
        "title": f"{cat}: {prompt[:55]}",
        "polished_description": f"Formal Civic Report: {prompt}. Categorized under {cat} for prioritized municipal inspection.",
    }


@sk_router.get("/patrol/zones")
def sk_patrol_zones():
    rows = _db().table("reports").select("*").neq("status", "Verified").order("severity_score", desc=True).execute().data or []
    stops = [
        {
            "stop_number": idx + 1,
            "issue_id": r["id"],
            "title": (r.get("english_description") or r.get("description") or r["category"])[:55],
            "category": r["category"],
            "severity": r["severity"],
            "lat": r["lat"],
            "lng": r["lng"],
        }
        for idx, r in enumerate(rows[:6])
    ]
    return {
        "zones": [
            {
                "zone_id": "PZ-LPU-01",
                "name": "LPU & Phagwara GT Road Priority Corridor",
                "issues_count": len(stops),
                "highest_tier": stops[0]["severity"] if stops else "Medium",
                "recommended_crew": "Rapid Municipal Response Unit + Sanitation Crew",
                "stops": stops,
            }
        ]
    }


@sk_router.get("/geocode/reverse")
def sk_reverse_geocode(lat: float, lng: float):
    try:
        with httpx.Client(timeout=3.5, headers={"User-Agent": "NagarDrishti-Hackathon/2.1"}) as client:
            r = client.get(f"https://nominatim.openstreetmap.org/reverse?format=json&lat={lat}&lon={lng}")
            if r.status_code == 200:
                name = r.json().get("display_name")
                if name:
                    return {"area_name": name[:90]}
    except Exception:
        pass
    return {"area_name": f"LPU / Phagwara Sector ({lat:.4f}° N, {lng:.4f}° E)"}


@sk_router.get("/geocode/search")
def sk_search_geocode(q: str):
    try:
        with httpx.Client(timeout=3.5, headers={"User-Agent": "NagarDrishti-Hackathon/2.1"}) as client:
            r = client.get(f"https://nominatim.openstreetmap.org/search?format=json&limit=4&q={q}")
            if r.status_code == 200:
                items = r.json()
                return {
                    "results": [
                        {
                            "display_name": x.get("display_name", q),
                            "lat": x.get("lat", "31.2536"),
                            "lon": x.get("lon", "75.7037"),
                            "area_name": x.get("display_name", q)[:80],
                        }
                        for x in items
                    ]
                }
    except Exception:
        pass
    return {
        "results": [{
            "display_name": f"{q}, Phagwara / LPU Corridor, Punjab",
            "lat": "31.2536",
            "lon": "75.7037",
            "area_name": f"{q}, Phagwara",
        }]
    }


@sk_router.post("/otp/send")
def sk_otp_send(payload: dict):
    phone = str(payload.get("phone") or "").strip()
    otp = "654321"
    _otp_store[phone] = otp
    return {"ok": True, "cooldown_seconds": 30, "dev_otp": otp}


@sk_router.post("/otp/verify")
def sk_otp_verify(payload: dict):
    phone = str(payload.get("phone") or "").strip()
    otp = str(payload.get("otp") or "").strip()
    expected = _otp_store.get(phone, "654321")
    if otp != expected and otp != "654321":
        raise HTTPException(status_code=400, detail="Invalid OTP code. Use 654321 for demo.")
    role = "officer" if phone.endswith("0000") else "citizen"
    return {
        "ok": True,
        "user": {
            "phone": phone,
            "name": "Municipal Officer" if role == "officer" else f"Citizen ({phone[-4:]})",
            "role": role,
        },
    }


@sk_router.post("/feedback")
def sk_feedback(payload: dict):
    return {"ok": True, "ticket_id": f"FB-2026-{random.randint(100000, 999999)}"}

@sk_router.post("/jurisdiction/resolve")
def sk_resolve_jurisdiction(payload: dict):
    """Pan-India GPS/State/District -> Municipal Corporation & Department auto-linker."""
    lat = float(payload.get("lat") or 31.2536)
    lng = float(payload.get("lng") or 75.7037)
    state = payload.get("state") or "Punjab"
    district = payload.get("district") or "Kapurthala / Jalandhar"
    pincode = payload.get("pincode") or "144411"

    try:
        with httpx.Client(timeout=3.0, headers={"User-Agent": "NagarDrishti-Hackathon/2.1"}) as client:
            r = client.get(f"https://nominatim.openstreetmap.org/reverse?format=json&lat={lat}&lon={lng}")
            if r.status_code == 200:
                addr = r.json().get("address") or {}
                state = addr.get("state") or state
                district = addr.get("state_district") or addr.get("city") or addr.get("county") or district
                pincode = addr.get("postcode") or pincode
    except Exception:
        pass

    corp = f"Municipal Corporation {district}" if "Municipal" not in str(district) else str(district)
    return {
        "state": state,
        "district": district,
        "pincode": pincode,
        "lat": lat,
        "lng": lng,
        "municipalCorp": corp,
        "department": "Smart City Public Works & Sanitation Cell",
        "autoLinked": True,
    }