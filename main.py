import math
import os
import time
import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

import httpx
from dotenv import load_dotenv
from fastapi import BackgroundTasks, Depends, FastAPI, File, Form, Header, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sk_routes import broadcast_realtime_update, init_sk_router, sk_router
from pydantic import BaseModel
from supabase import Client, create_client

from ai_service import (
    analyze_cluster_root_cause,
    analyze_issue,
    check_photo_misuse,
    draft_work_order,
    explain_sla_risk,
    extract_multilingual_urgency,
    generate_executive_insights,
    guess_category_from_text,
    translate_officer_query,
    verify_repair_images,
)
from prompts import MODEL_NAME, PROMPT_VERSION, VALID_CATEGORIES

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL", "")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
AUTHORITY_API_KEY = os.getenv("AUTHORITY_API_KEY", "algoknight-officer-2026")
BUCKET_NAME = "issue-photos"

supabase: Optional[Client] = (
    create_client(SUPABASE_URL, SUPABASE_KEY) if SUPABASE_URL and SUPABASE_KEY else None
)

app = FastAPI(
    title="NagarDrishti API (DG-03)",
    description="Smart Public Infrastructure Monitoring — Context-Aware Category Prioritization, Disease Risk & Repair Quality AI",
    version="2.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory caches (110m Overpass grid cell, 10-min Insights & SLA, daily Cluster cache)
_overpass_grid_cache: dict[tuple[int, int], dict] = {}
_insights_cache: dict = {"ts": 0.0, "data": None}
_sla_cache: dict = {"ts": 0.0, "data": None}
_cluster_cache: dict[tuple[int, int, str], dict] = {}

# Category baseline urgency weight (reflects accident + disease/lifeline hazard potential)
CATEGORY_IMPORTANCE = {
    "Drainage Systems": 1.15,   # Open manholes + waterlogging + vector-borne disease risk
    "Water Facilities": 1.12,   # Essential lifeline + contamination risk
    "Roads": 1.10,              # High-speed vehicular accident hazard
    "Public Toilets": 1.05,     # Public health & sanitation disease risk
    "Waste Management": 1.05,   # Disease vector & sanitation risk
    "Streetlights": 1.00,       # Night safety & junction visibility risk
}


def require_authority_key(x_authority_key: Optional[str] = Header(default=None)):
    """Phase 0 security: protects authority reads & officer AI tools."""
    if x_authority_key != AUTHORITY_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid or missing X-Authority-Key header.")
    return True


def haversine_meters(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371000.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def compute_deterministic_priority(
    category: str,
    damage_rating: int,
    occurrence_risk: int,
    disease_risk: int,
    scene_exposure: str,
    hazards: list[str],
    duplicate_count: int,
    location_tier: str,
    urgency_signals: list[str],
    age_hours: float = 0.0,
    sla_hours: float = 24.0,
) -> tuple[int, str, dict]:
    """
    Context-Aware Category & Hazard Priority Engine (0-100):
    - Damage + Occurrence/Disease Risk (35%): blends physical damage with accident/disease probability
    - Safety Hazards & Urgency Signals (20%): explicit hazards + multilingual urgency
    - Location Importance & Exposure (20%): delicate_zone (school/hospital) > high_traffic_corridor > dense_market > colony
    - Report Cluster Density (15%): duplicate reports
    - Age against SLA (10%): elapsed hours / sla_hours
    Multiplied by category hazard importance & matched to location context (e.g. pothole on highway > colony;
    garbage/drainage/toilet near school/hospital/dense area gets disease-risk boost).
    """
    is_health_domain = category in {"Waste Management", "Drainage Systems", "Public Toilets", "Water Facilities"}
    peak_risk = max(occurrence_risk, disease_risk) if is_health_domain else occurrence_risk
    blended_5 = (damage_rating * 0.5) + (peak_risk * 0.5)
    sev_pts = round((max(1.0, min(5.0, blended_5)) / 5.0) * 35)

    real_hazards = [h for h in (hazards or []) if h != "none"]
    real_urgency = [u for u in (urgency_signals or []) if u != "none"]
    hazard_pts = min(20, len(real_hazards) * 7 + len(real_urgency) * 6)

    # Location-category synergy (schools/hospitals vs high-traffic roads vs dense markets vs quiet colony)
    loc_base = {
        "delicate_zone": 18,          # School / hospital / clinic / college
        "high_traffic_corridor": 15,  # Arterial highway / primary road / transit hub
        "dense_residential_market": 11,
        "colony": 4,                  # Quiet residential colony
    }.get(location_tier, 5)
    exposure_bonus = 2 if scene_exposure == "high" else 1 if scene_exposure == "medium" else 0
    # Extra synergy: Roads/Streetlights on high-traffic roads, or Health domains in delicate/dense zones
    if category in {"Roads", "Streetlights"} and location_tier in {"delicate_zone", "high_traffic_corridor"}:
        loc_base = min(20, loc_base + 2)
    elif is_health_domain and disease_risk >= 4 and location_tier in {"delicate_zone", "dense_residential_market"}:
        loc_base = min(20, loc_base + 2)
    loc_pts = min(20, loc_base + exposure_bonus)

    cluster_pts = min(15, 3 + max(0, duplicate_count - 1) * 4)
    sla_ratio = min(1.0, max(0.0, age_hours / max(1.0, sla_hours)))
    sla_pts = round(sla_ratio * 10)

    raw_total = sev_pts + hazard_pts + loc_pts + cluster_pts + sla_pts
    cat_mult = CATEGORY_IMPORTANCE.get(category, 1.0)
    total = max(5, min(100, round(raw_total * cat_mult)))

    tier = "Critical" if total >= 80 else "High" if total >= 60 else "Medium" if total >= 35 else "Low"
    breakdown = {
        "damage_and_risk_35": sev_pts,
        "hazards_and_urgency_20": hazard_pts,
        "location_importance_20": loc_pts,
        "cluster_15": cluster_pts,
        "sla_age_10": sla_pts,
        "category_multiplier": cat_mult,
        "location_tier": location_tier,
        "occurrence_risk": occurrence_risk,
        "disease_risk": disease_risk,
    }
    return total, tier, breakdown


def upload_to_supabase(file_bytes: bytes, content_type: str, prefix: str) -> str:
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase not configured in .env")
    ext = "png" if "png" in (content_type or "").lower() else "jpg"
    path = f"{prefix}/{uuid.uuid4().hex}.{ext}"
    supabase.storage.from_(BUCKET_NAME).upload(
        path=path,
        file=file_bytes,
        file_options={"content-type": content_type or "image/jpeg"},
    )
    return supabase.storage.from_(BUCKET_NAME).get_public_url(path)


def check_location_context_cached(lat: float, lng: float) -> dict:
    """
    Grid-cached (~110m cell) Overpass lookup classifying location importance:
    1. delicate_zone (school, hospital, clinic, college, university)
    2. high_traffic_corridor (motorway, trunk, primary, secondary road, bus/railway station)
    3. dense_residential_market (marketplace, commercial, retail)
    4. colony (quiet residential fallback)
    """
    cell = (round(lat * 1000), round(lng * 1000))
    if cell in _overpass_grid_cache:
        return _overpass_grid_cache[cell]

    query = f"""
    [out:json][timeout:4];
    (
      node(around:250,{lat},{lng})["amenity"~"school|hospital|clinic|college|university|marketplace|bus_station"];
      way(around:250,{lat},{lng})["amenity"~"school|hospital|clinic|college|university|marketplace"];
      way(around:120,{lat},{lng})["highway"~"motorway|trunk|primary|secondary"];
    );
    out tags 10;
    """
    ctx = {"tier": "colony", "near_sensitive": False, "zone_name": None}
    try:
        with httpx.Client(timeout=4.5) as client:
            resp = client.post("https://overpass-api.de/api/interpreter", data={"data": query})
            if resp.status_code == 200:
                elements = resp.json().get("elements", [])
                for el in elements:
                    tags = el.get("tags", {})
                    amenity = tags.get("amenity", "")
                    if amenity in {"school", "hospital", "clinic", "college", "university"}:
                        ctx = {
                            "tier": "delicate_zone",
                            "near_sensitive": True,
                            "zone_name": tags.get("name") or amenity.title(),
                        }
                        break
                if ctx["tier"] == "colony":
                    for el in elements:
                        tags = el.get("tags", {})
                        if tags.get("highway") in {"motorway", "trunk", "primary", "secondary"} or tags.get("amenity") == "bus_station":
                            ctx = {
                                "tier": "high_traffic_corridor",
                                "near_sensitive": False,
                                "zone_name": tags.get("name") or f"{tags.get('highway', 'Major').title()} Road",
                            }
                            break
                if ctx["tier"] == "colony":
                    for el in elements:
                        tags = el.get("tags", {})
                        if tags.get("amenity") == "marketplace":
                            ctx = {
                                "tier": "dense_residential_market",
                                "near_sensitive": False,
                                "zone_name": tags.get("name") or "Market Zone",
                            }
                            break
    except Exception:
        pass
    _overpass_grid_cache[cell] = ctx
    return ctx


def run_report_pipeline(
    report_id: str,
    image_bytes: bytes,
    mime_type: str,
    lat: float,
    lng: float,
    description: str,
):
    """Non-blocking worker thread pipeline for AI triage, context prioritization & clustering."""
    if not supabase:
        return
    try:
        # Step 1: Fast category guess + 30m / 7-day duplicate merge
        fast_cat = guess_category_from_text(description)
        cutoff = (datetime.now(timezone.utc) - timedelta(days=7)).isoformat()
        open_same = (
            supabase.table("reports")
            .select("*")
            .eq("category", fast_cat)
            .neq("status", "Verified")
            .neq("id", report_id)
            .gte("created_at", cutoff)
            .execute()
            .data
            or []
        )
        for parent in open_same:
            if haversine_meters(lat, lng, parent["lat"], parent["lng"]) <= 30.0:
                new_dups = int(parent.get("duplicate_count", 1)) + 1
                new_score, new_tier, breakdown = compute_deterministic_priority(
                    category=parent["category"],
                    damage_rating=int(parent.get("damage_rating") or 3),
                    occurrence_risk=int(parent.get("occurrence_risk") or 3),
                    disease_risk=int(parent.get("disease_risk") or 1),
                    scene_exposure="medium",
                    hazards=parent.get("hazards") or [],
                    duplicate_count=new_dups,
                    location_tier=parent.get("location_tier") or "colony",
                    urgency_signals=parent.get("urgency_signals") or [],
                )
                supabase.table("reports").update({
                    "duplicate_count": new_dups,
                    "severity_score": new_score,
                    "severity": new_tier,
                    "priority_breakdown": breakdown,
                    "updated_at": datetime.now(timezone.utc).isoformat(),
                }).eq("id", parent["id"]).execute()
                supabase.table("reports").delete().eq("id", report_id).execute()
                return

        # Step 2: AI #1 (Category + Occurrence + Disease Risk), Feature D (Multilingual), Feature E (Misuse)
        analysis = analyze_issue(image_bytes, mime_type, description)
        ml = extract_multilingual_urgency(description)
        misuse = check_photo_misuse(image_bytes, mime_type, description)

        # Step 3: Cached 110m grid location-importance lookup
        loc_ctx = check_location_context_cached(lat, lng)

        # Step 4: Context-aware category + hazard priority score
        score, tier, breakdown = compute_deterministic_priority(
            category=analysis["category"],
            damage_rating=analysis["damage_rating"],
            occurrence_risk=analysis["occurrence_risk"],
            disease_risk=analysis["disease_risk"],
            scene_exposure=analysis["scene_exposure"],
            hazards=analysis["hazards"],
            duplicate_count=1,
            location_tier=loc_ctx["tier"],
            urgency_signals=ml["urgency_signals"],
        )

        ai_status = "fallback" if analysis["used_fallback"] else "done"
        supabase.table("reports").update({
            "category": analysis["category"],
            "severity": tier,
            "severity_score": score,
            "damage_rating": analysis["damage_rating"],
            "occurrence_risk": analysis["occurrence_risk"],
            "disease_risk": analysis["disease_risk"],
            "location_tier": loc_ctx["tier"],
            "hazards": analysis["hazards"],
            "english_description": ml["english_text"],
            "detected_language": ml["language"],
            "urgency_signals": ml["urgency_signals"],
            "near_sensitive_zone": loc_ctx["near_sensitive"],
            "sensitive_zone_name": loc_ctx["zone_name"],
            "ai_reasoning": analysis["summary"],
            "priority_breakdown": breakdown,
            "needs_human_review": misuse["needs_human_review"],
            "misuse_reason": misuse["reason"] if misuse["needs_human_review"] else None,
            "ai_status": ai_status,
            "ai_model": MODEL_NAME,
            "prompt_version": PROMPT_VERSION,
            "updated_at": datetime.now(timezone.utc).isoformat(),
        }).eq("id", report_id).execute()
        broadcast_realtime_update("ai_done", report_id)

        # Step 5: Feature A — Cluster Root-Cause Analysis if >= 5 open issues within 300m
        all_open = supabase.table("reports").select("*").neq("status", "Verified").execute().data or []
        nearby = [r for r in all_open if haversine_meters(lat, lng, r["lat"], r["lng"]) <= 300.0]
        if len(nearby) >= 5:
            day_key = (round(lat * 300), round(lng * 300), datetime.now(timezone.utc).strftime("%Y-%m-%d"))
            if day_key not in _cluster_cache:
                _cluster_cache[day_key] = analyze_cluster_root_cause(nearby)
            supabase.table("reports").update({
                "cluster_analysis": _cluster_cache[day_key],
            }).eq("id", report_id).execute()
    except Exception as e:
        print(f"[PIPELINE_ERROR] {report_id}: {e}")
        supabase.table("reports").update({"ai_status": "fallback"}).eq("id", report_id).execute()


class StatusUpdate(BaseModel):
    status: str


class OfficerQueryRequest(BaseModel):
    question: str


# Frontend served via StaticFiles at bottom of file


@app.get("/health")
def health():
    return {
        "app": "NagarDrishti API",
        "team": "AlgoKnight",
        "version": "2.1.0",
        "ai_model": MODEL_NAME,
        "prompt_version": PROMPT_VERSION,
        "status": "ok",
    }


@app.post("/reports")
async def create_report(
    background_tasks: BackgroundTasks,
    photo: UploadFile = File(...),
    lat: float = Form(...),
    lng: float = Form(...),
    description: str = Form(""),
    asset_id: str = Form(""),
):
    """Returns immediately (< 1s) with ai_status='pending' while AI pipeline runs in worker thread."""
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")

    image_bytes = await photo.read()
    mime_type = photo.content_type or "image/jpeg"
    photo_url = upload_to_supabase(image_bytes, mime_type, prefix="before")
    fast_cat = guess_category_from_text(description)

    record = {
        "category": fast_cat,
        "severity": "Medium",
        "severity_score": 50,
        "status": "Reported",
        "lat": lat,
        "lng": lng,
        "description": description,
        "asset_id": asset_id or None,
        "before_photo_url": photo_url,
        "before_photo_mime": mime_type,
        "duplicate_count": 1,
        "near_sensitive_zone": False,
        "ai_status": "pending",
        "ai_reasoning": "AI analysis queued — refresh in a moment for full triage.",
        "ai_model": MODEL_NAME,
        "prompt_version": PROMPT_VERSION,
    }
    inserted = supabase.table("reports").insert(record).execute().data[0]
    broadcast_realtime_update("new_report", inserted["id"])
    background_tasks.add_task(
        run_report_pipeline,
        inserted["id"],
        image_bytes,
        mime_type,
        lat,
        lng,
        description,
    )
    return {"merged_duplicate": False, "ai_status": "pending", "report": inserted}


@app.get("/reports")
def list_reports(
    category: Optional[str] = None,
    severity: Optional[str] = None,
    status: Optional[str] = None,
):
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    q = supabase.table("reports").select("*")
    if category:
        q = q.eq("category", category)
    if severity:
        q = q.eq("severity", severity)
    if status:
        q = q.eq("status", status)
    rows = q.order("severity_score", desc=True).order("created_at", desc=True).execute().data or []
    return {"count": len(rows), "reports": rows}


@app.get("/api/authority/reports", dependencies=[Depends(require_authority_key)])
def authority_list_reports(
    category: Optional[str] = None,
    severity: Optional[str] = None,
    status: Optional[str] = None,
):
    return list_reports(category=category, severity=severity, status=status)


@app.get("/api/category-priority")
def get_category_priority_ranking():
    """
    Ranks all 6 public infrastructure categories by real-time risk index
    (combines open volume, average priority score, max disease/occurrence risk, and sensitive-zone hits).
    """
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    open_rows = supabase.table("reports").select("*").neq("status", "Verified").execute().data or []
    ranking = []
    for cat in VALID_CATEGORIES:
        items = [r for r in open_rows if r.get("category") == cat]
        if not items:
            ranking.append({
                "category": cat,
                "open_count": 0,
                "category_risk_index": 0,
                "avg_priority": 0,
                "max_disease_risk": 0,
                "max_occurrence_risk": 0,
                "delicate_zone_hits": 0,
                "recommended_focus": "No active open grievances",
            })
            continue
        avg_prio = round(sum(int(r.get("severity_score") or 50) for r in items) / len(items), 1)
        max_dis = max(int(r.get("disease_risk") or 1) for r in items)
        max_occ = max(int(r.get("occurrence_risk") or 3) for r in items)
        delicate_hits = sum(1 for r in items if r.get("near_sensitive_zone") or r.get("location_tier") == "delicate_zone")
        risk_idx = min(
            100,
            round(avg_prio * 0.65 + min(20, len(items) * 4) + delicate_hits * 5 + max(max_dis, max_occ) * 2),
        )
        focus = (
            "Disease & sanitation outbreak prevention"
            if cat in {"Waste Management", "Drainage Systems", "Public Toilets"} and max_dis >= 4
            else "High-traffic / delicate-zone accident prevention"
            if delicate_hits > 0 or max_occ >= 4
            else "Routine scheduled municipal maintenance"
        )
        ranking.append({
            "category": cat,
            "open_count": len(items),
            "category_risk_index": risk_idx,
            "avg_priority": avg_prio,
            "max_disease_risk": max_dis,
            "max_occurrence_risk": max_occ,
            "delicate_zone_hits": delicate_hits,
            "recommended_focus": focus,
        })
    ranking.sort(key=lambda x: x["category_risk_index"], reverse=True)
    return {"ranked_categories": ranking}


@app.patch("/reports/{report_id}/status")
def update_status(report_id: str, payload: StatusUpdate):
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    allowed = {"Reported", "Assigned", "In Progress", "Verified", "Reopened"}
    if payload.status not in allowed:
        raise HTTPException(status_code=400, detail=f"Status must be one of {sorted(allowed)}")
    res = (
        supabase.table("reports")
        .update({"status": payload.status, "updated_at": datetime.now(timezone.utc).isoformat()})
        .eq("id", report_id)
        .execute()
    )
    if not res.data:
        raise HTTPException(status_code=404, detail="Report not found")
    broadcast_realtime_update("status_updated", report_id)
    return {"report": res.data[0]}


@app.post("/reports/{report_id}/verify")
def verify_repair(
    report_id: str,
    after_photo: UploadFile = File(...),
    lat: float = Form(...),
    lng: float = Form(...),
    bypass_geofence: bool = Query(False),
):
    """Anti-Fake-Fix + Deep Repair Quality Audit (scores workmanship 0-100 & recurrence likelihood)."""
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")

    rows = supabase.table("reports").select("*").eq("id", report_id).execute().data
    if not rows:
        raise HTTPException(status_code=404, detail="Report not found")
    report = rows[0]

    dist = haversine_meters(lat, lng, report["lat"], report["lng"])
    if not bypass_geofence and dist > 50.0:
        note = f"Rejected: crew GPS is {round(dist)}m away from original pin (max 50m)."
        supabase.table("reports").update({"verification_note": note}).eq("id", report_id).execute()
        return {"verified": False, "distance_m": round(dist), "reason": note, "report": report}

    after_bytes = after_photo.file.read()
    after_mime = after_photo.content_type or "image/jpeg"
    with httpx.Client(timeout=10.0) as client:
        before_resp = client.get(report["before_photo_url"])
        before_bytes = before_resp.content
        before_mime = report.get("before_photo_mime") or before_resp.headers.get("content-type", "image/jpeg")

    diff = verify_repair_images(before_bytes, before_mime, after_bytes, after_mime, report["category"])
    after_url = upload_to_supabase(after_bytes, after_mime, prefix="after")
    conf_pct = round(diff["confidence"] * 100)

    if diff["resolved"]:
        note = f"Approved ({diff['repair_quality']}, quality {diff['quality_score']}/100): {diff['reason']}"
        updated = (
            supabase.table("reports")
            .update({
                "status": "Verified",
                "after_photo_url": after_url,
                "repair_quality_score": diff["quality_score"],
                "workmanship_notes": diff["workmanship_notes"],
                "verification_note": note,
                "ai_model": MODEL_NAME,
                "prompt_version": PROMPT_VERSION,
                "updated_at": datetime.now(timezone.utc).isoformat(),
            })
            .eq("id", report_id)
            .execute()
            .data[0]
        )
        broadcast_realtime_update("verified", report_id)
        return {
            "verified": True,
            "confidence": conf_pct,
            "repair_quality": diff["repair_quality"],
            "quality_score": diff["quality_score"],
            "recurrence_likelihood": diff["recurrence_likelihood"],
            "workmanship_notes": diff["workmanship_notes"],
            "reason": diff["reason"],
            "report": updated,
        }

    note = f"Rejected ({diff['repair_quality']}, quality {diff['quality_score']}/100): {diff['reason']}"
    updated = (
        supabase.table("reports")
        .update({
            "status": "In Progress",
            "after_photo_url": after_url,
            "repair_quality_score": diff["quality_score"],
            "workmanship_notes": diff["workmanship_notes"],
            "verification_note": note,
            "updated_at": datetime.now(timezone.utc).isoformat(),
        })
        .eq("id", report_id)
        .execute()
        .data[0]
    )
    return {
        "verified": False,
        "confidence": conf_pct,
        "repair_quality": diff["repair_quality"],
        "quality_score": diff["quality_score"],
        "recurrence_likelihood": diff["recurrence_likelihood"],
        "workmanship_notes": diff["workmanship_notes"],
        "reason": note,
        "report": updated,
    }


@app.get("/reports/{report_id}/cluster")
def get_cluster_analysis(report_id: str, min_cluster: int = Query(5, ge=2)):
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    rows = supabase.table("reports").select("*").eq("id", report_id).execute().data
    if not rows:
        raise HTTPException(status_code=404, detail="Report not found")
    target = rows[0]
    all_open = supabase.table("reports").select("*").neq("status", "Verified").execute().data or []
    nearby = [r for r in all_open if haversine_meters(target["lat"], target["lng"], r["lat"], r["lng"]) <= 300.0]

    if len(nearby) < min_cluster:
        return {"cluster_size": len(nearby), "triggered": False, "analysis": None}

    day_key = (round(target["lat"] * 300), round(target["lng"] * 300), datetime.now(timezone.utc).strftime("%Y-%m-%d"))
    if day_key not in _cluster_cache:
        _cluster_cache[day_key] = analyze_cluster_root_cause(nearby)
    return {"cluster_size": len(nearby), "triggered": True, "analysis": _cluster_cache[day_key]}


@app.post("/api/officer-query", dependencies=[Depends(require_authority_key)])
def officer_query(payload: OfficerQueryRequest):
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    translated = translate_officer_query(payload.question)
    if not translated["valid"]:
        return {"valid": False, "explanation": translated["explanation"], "filters": {}, "reports": []}

    f = translated["filters"]
    q = supabase.table("reports").select("*")
    if "category" in f:
        q = q.eq("category", f["category"])
    if "status" in f:
        q = q.eq("status", f["status"])
    if "severity" in f:
        q = q.eq("severity", f["severity"])
    if "min_reports" in f:
        q = q.gte("duplicate_count", f["min_reports"])
    if "created_within_days" in f:
        since = (datetime.now(timezone.utc) - timedelta(days=f["created_within_days"])).isoformat()
        q = q.gte("created_at", since)
    rows = q.order("severity_score", desc=True).execute().data or []

    if "bbox" in f:
        min_lat, min_lng, max_lat, max_lng = f["bbox"]
        rows = [r for r in rows if min_lat <= r["lat"] <= max_lat and min_lng <= r["lng"] <= max_lng]
    if f.get("overdue"):
        cutoff_dt = datetime.now(timezone.utc) - timedelta(hours=24)
        rows = [
            r for r in rows
            if r.get("status") != "Verified"
            and datetime.fromisoformat(r["created_at"].replace("Z", "+00:00")) < cutoff_dt
        ]
    return {"valid": True, "explanation": translated["explanation"], "filters": f, "count": len(rows), "reports": rows}


@app.post("/reports/{report_id}/work-order", dependencies=[Depends(require_authority_key)])
def create_work_order_draft(report_id: str):
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    rows = supabase.table("reports").select("*").eq("id", report_id).execute().data
    if not rows:
        raise HTTPException(status_code=404, detail="Report not found")
    r = rows[0]
    facts = {
        "category": r["category"],
        "severity": r["severity"],
        "hazards": r.get("hazards") or [],
        "disease_risk": r.get("disease_risk", 1),
        "occurrence_risk": r.get("occurrence_risk", 3),
        "cluster_size": r.get("duplicate_count", 1),
        "area_name": r.get("sensitive_zone_name") or "Municipal Ward Corridor",
    }
    return {"report_id": report_id, "draft": draft_work_order(facts)}


@app.get("/api/sla-risks", dependencies=[Depends(require_authority_key)])
def get_sla_risks():
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    now_ts = time.time()
    if _sla_cache["data"] and now_ts - _sla_cache["ts"] < 600:
        return _sla_cache["data"]

    open_rows = supabase.table("reports").select("*").neq("status", "Verified").execute().data or []
    cat_backlog: dict[str, int] = {}
    for r in open_rows:
        cat_backlog[r["category"]] = cat_backlog.get(r["category"], 0) + 1

    now_dt = datetime.now(timezone.utc)
    sla_map = {"Critical": 8.0, "High": 24.0, "Medium": 48.0, "Low": 72.0}
    ranked = []
    for r in open_rows:
        created = datetime.fromisoformat(r["created_at"].replace("Z", "+00:00"))
        age_hrs = round((now_dt - created).total_seconds() / 3600.0, 1)
        sla_hrs = sla_map.get(r["severity"], 48.0)
        risk_score = min(100, round((age_hrs / sla_hrs) * 70 + cat_backlog[r["category"]] * 5))
        ranked.append({
            "id": r["id"],
            "category": r["category"],
            "severity": r["severity"],
            "age_hours": age_hrs,
            "sla_hours": sla_hrs,
            "category_backlog": cat_backlog[r["category"]],
            "risk_score": risk_score,
        })

    ranked.sort(key=lambda x: x["risk_score"], reverse=True)
    top_items = ranked[:10]
    for item in top_items:
        item["reason"] = explain_sla_risk(item)

    result = {"cached_seconds": 600, "top_risks": top_items}
    _sla_cache["ts"] = now_ts
    _sla_cache["data"] = result
    return result


@app.get("/api/insights", dependencies=[Depends(require_authority_key)])
def get_insights():
    now_ts = time.time()
    if _insights_cache["data"] and now_ts - _insights_cache["ts"] < 600:
        return _insights_cache["data"]
    stats = get_stats()
    data = generate_executive_insights(stats)
    _insights_cache["ts"] = now_ts
    _insights_cache["data"] = data
    return data


@app.get("/stats")
def get_stats():
    if not supabase:
        raise HTTPException(status_code=500, detail="Supabase credentials missing in .env")
    rows = supabase.table("reports").select("category,severity,status").execute().data or []
    by_severity, by_status, by_category = {}, {}, {}
    for r in rows:
        by_severity[r["severity"]] = by_severity.get(r["severity"], 0) + 1
        by_status[r["status"]] = by_status.get(r["status"], 0) + 1
        by_category[r["category"]] = by_category.get(r["category"], 0) + 1
    return {
        "total": len(rows),
        "by_severity": by_severity,
        "by_status": by_status,
        "by_category": by_category,
    }

# Bridge all of SK's /api/... frontend routes directly to Supabase + Gemini
init_sk_router(supabase, haversine_meters, upload_to_supabase, run_report_pipeline)
app.include_router(sk_router)

# Serve SK's extracted frontend (index.html, styles.css, app.js, vendor/) directly on port 8000!
if os.path.isdir("static"):
    app.mount("/", StaticFiles(directory="static", html=True), name="static")