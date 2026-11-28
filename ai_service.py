"""
Validated Gemini AI Service for NagarDrishti (DG-03) — Version 2.0.
Includes:
- Prompt version + model tracking on every result
- Auto-retry on 503 UNAVAILABLE spikes + strict JSON validation + deterministic fallbacks
- Occurrence likelihood, disease/public-health risk, and deep Repair Quality audit (0-100)
"""

import json
import os
import time
from collections import deque
from typing import Any, Optional

from google import genai
from google.genai import types

from prompts import (
    ANALYZE_PROMPT,
    CLUSTER_PROMPT,
    INSIGHTS_PROMPT,
    MISUSE_PROMPT,
    MODEL_NAME,
    MULTILINGUAL_PROMPT,
    PROMPT_VERSION,
    QUERY_PROMPT,
    SLA_REASON_PROMPT,
    VALID_CATEGORIES,
    VERIFY_PROMPT,
    WORK_ORDER_PROMPT,
)

MAX_CALLS_PER_HOUR = int(os.getenv("AI_MAX_CALLS_PER_HOUR", "180"))
_call_timestamps: deque = deque()

ALLOWED_URGENCY = {
    "injury",
    "child_involved",
    "night_time",
    "school_nearby",
    "blocked_road",
    "no_water",
    "disease_outbreak",
    "none",
}
ALLOWED_HAZARDS = {
    "open_manhole",
    "exposed_wire",
    "flooding",
    "deep_pothole",
    "blocked_road",
    "sanitation_risk",
    "disease_vector",
    "none",
}
ALLOWED_STATUSES = {"Reported", "Assigned", "In Progress", "Verified", "Reopened"}
ALLOWED_SEVERITIES = {"Critical", "High", "Medium", "Low"}


def _get_client() -> Optional[genai.Client]:
    key = os.getenv("GEMINI_API_KEY", "")
    return genai.Client(api_key=key, http_options=types.HttpOptions(timeout=20000)) if key else None


def _allow_ai_call() -> bool:
    now = time.time()
    while _call_timestamps and now - _call_timestamps[0] > 3600:
        _call_timestamps.popleft()
    if len(_call_timestamps) >= MAX_CALLS_PER_HOUR:
        return False
    _call_timestamps.append(now)
    return True


def _call_json(contents: list[Any]) -> Optional[dict]:
    client = _get_client()
    if not client or not _allow_ai_call():
        return None
    for attempt in range(3):
        try:
            resp = client.models.generate_content(
                model=MODEL_NAME,
                contents=contents,
                config=types.GenerateContentConfig(response_mime_type="application/json"),
            )
            return json.loads(resp.text)
        except Exception as e:
            err_str = str(e)
            if any(k in err_str for k in ("503", "UNAVAILABLE", "RemoteProtocolError", "disconnected", "Timeout")) and attempt < 2:
                time.sleep(1.5 * (attempt + 1))
                continue
            print(f"[AI_FALLBACK] {type(e).__name__}: {e}")
            return None
    return None


def _meta(used_fallback: bool) -> dict:
    return {
        "ai_model": MODEL_NAME,
        "prompt_version": PROMPT_VERSION,
        "used_fallback": used_fallback,
    }


def guess_category_from_text(description: str) -> str:
    txt = (description or "").lower()
    if any(k in txt for k in ["pothole", "road", "asphalt", "crater", "divider", "सड़क", "ਗੱਡਾ"]):
        return "Roads"
    if any(k in txt for k in ["light", "lamp", "pole", "wire", "dark", "बिजली", "ਲਾਈਟ"]):
        return "Streetlights"
    if any(k in txt for k in ["drain", "sewer", "manhole", "flood", "clog", "नाली", "ਨਾਲੀ"]):
        return "Drainage Systems"
    if any(k in txt for k in ["toilet", "washroom", "urinal", "शौचालय"]):
        return "Public Toilets"
    if any(k in txt for k in ["water", "pipe", "tap", "leak", "पानी", "ਪਾਣੀ"]):
        return "Water Facilities"
    if any(k in txt for k in ["garbage", "waste", "trash", "bin", "dump", "कचरा", "ਕੂੜਾ"]):
        return "Waste Management"
    return "Roads"


# 1. Issue Understanding + Occurrence Risk + Disease Risk
def analyze_issue(image_bytes: bytes, mime_type: str, description: str) -> dict:
    prompt = ANALYZE_PROMPT.format(
        description=description or "None",
        categories=VALID_CATEGORIES,
    )
    data = _call_json([
        types.Part.from_bytes(data=image_bytes, mime_type=mime_type or "image/jpeg"),
        prompt,
    ])
    if not isinstance(data, dict):
        cat = guess_category_from_text(description)
        default_disease = 4 if cat in {"Waste Management", "Drainage Systems", "Public Toilets"} else 1
        return {
            "is_valid": True,
            "category": cat,
            "title": (description or f"{cat} defect")[:60],
            "summary": "AI offline — categorized via keyword fallback.",
            "damage_rating": 3,
            "occurrence_risk": 3,
            "disease_risk": default_disease,
            "scene_exposure": "medium",
            "hazards": ["none"],
            "confidence": 0.4,
            "text_image_mismatch": False,
            **_meta(True),
        }

    cat = data.get("category") if data.get("category") in VALID_CATEGORIES else guess_category_from_text(description)
    rating = max(1, min(5, int(data.get("damage_rating", 3))))
    occ = max(1, min(5, int(data.get("occurrence_risk", rating))))
    dis = max(1, min(5, int(data.get("disease_risk", 4 if cat in {"Waste Management", "Drainage Systems", "Public Toilets"} else 1))))
    exposure = data.get("scene_exposure") if data.get("scene_exposure") in {"high", "medium", "low"} else "medium"
    hazards = [h for h in (data.get("hazards") or []) if h in ALLOWED_HAZARDS] or ["none"]
    conf = max(0.0, min(1.0, float(data.get("confidence", 0.75))))
    return {
        "is_valid": bool(data.get("is_valid", True)),
        "category": cat,
        "title": str(data.get("title") or f"{cat} issue")[:80],
        "summary": str(data.get("summary") or "Infrastructure issue detected.")[:220],
        "damage_rating": rating,
        "occurrence_risk": occ,
        "disease_risk": dis,
        "scene_exposure": exposure,
        "hazards": hazards,
        "confidence": conf,
        "text_image_mismatch": bool(data.get("text_image_mismatch", False)),
        **_meta(False),
    }


# 2. Repair Verification + Workmanship Quality Analysis (0-100)
def verify_repair_images(
    before_bytes: bytes,
    before_mime: str,
    after_bytes: bytes,
    after_mime: str,
    category: str,
) -> dict:
    prompt = VERIFY_PROMPT.format(category=category)
    data = _call_json([
        types.Part.from_bytes(data=before_bytes, mime_type=before_mime or "image/jpeg"),
        types.Part.from_bytes(data=after_bytes, mime_type=after_mime or "image/jpeg"),
        prompt,
    ])
    if not isinstance(data, dict):
        return {
            "still_visible": True,
            "same_location": True,
            "repair_quality": "substandard",
            "quality_score": 0,
            "recurrence_likelihood": "high",
            "workmanship_notes": "AI offline — manual engineering inspection required.",
            "resolved": False,
            "confidence": 0.0,
            "reason": "AI offline — marked substandard/pending manual check.",
            **_meta(True),
        }

    quality = data.get("repair_quality")
    if quality not in {"excellent", "acceptable", "substandard", "unrepaired", "mismatch"}:
        quality = "substandard"
    q_score = max(0, min(100, int(data.get("quality_score", 0))))
    rec = data.get("recurrence_likelihood") if data.get("recurrence_likelihood") in {"low", "medium", "high"} else "medium"
    still_vis = bool(data.get("still_visible", True))
    # Strict quality gate: only approve when genuinely fixed AND workmanship score >= 70
    resolved = bool(data.get("resolved", False)) and (not still_vis) and (q_score >= 70) and (quality in {"excellent", "acceptable"})
    return {
        "still_visible": still_vis,
        "same_location": bool(data.get("same_location", True)),
        "repair_quality": quality,
        "quality_score": q_score,
        "recurrence_likelihood": rec,
        "workmanship_notes": str(data.get("workmanship_notes") or "Standard repair inspection completed.")[:200],
        "resolved": resolved,
        "confidence": max(0.0, min(1.0, float(data.get("confidence", 0.5)))),
        "reason": str(data.get("reason") or "Verification completed.")[:200],
        **_meta(False),
    }


# Feature D: Multilingual Intake & Urgency Signals
def extract_multilingual_urgency(description: str) -> dict:
    if not (description or "").strip():
        return {
            "english_text": "",
            "language": "en",
            "urgency_signals": ["none"],
            "mentions_location": None,
            **_meta(True),
        }
    data = _call_json([MULTILINGUAL_PROMPT.format(description=description[:500])])
    if not isinstance(data, dict):
        return {
            "english_text": description,
            "language": "en",
            "urgency_signals": ["none"],
            "mentions_location": None,
            **_meta(True),
        }
    lang = data.get("language") if data.get("language") in {"en", "hi", "pa", "mixed"} else "en"
    signals = [s for s in (data.get("urgency_signals") or []) if s in ALLOWED_URGENCY] or ["none"]
    return {
        "english_text": str(data.get("english_text") or description)[:500],
        "language": lang,
        "urgency_signals": signals,
        "mentions_location": data.get("mentions_location") if isinstance(data.get("mentions_location"), str) else None,
        **_meta(False),
    }


# Feature E: Misuse Check (Flag Only, Threshold > 0.7)
def check_photo_misuse(image_bytes: bytes, mime_type: str, description: str) -> dict:
    data = _call_json([
        types.Part.from_bytes(data=image_bytes, mime_type=mime_type or "image/jpeg"),
        MISUSE_PROMPT.format(description=description or "None"),
    ])
    if not isinstance(data, dict):
        return {
            "is_photo_of_screen": False,
            "looks_like_stock_or_web_image": False,
            "text_image_mismatch": False,
            "confidence": 0.0,
            "needs_human_review": False,
            "reason": "Misuse check unavailable.",
            **_meta(True),
        }
    is_screen = bool(data.get("is_photo_of_screen", False))
    is_stock = bool(data.get("looks_like_stock_or_web_image", False))
    mismatch = bool(data.get("text_image_mismatch", False))
    conf = max(0.0, min(1.0, float(data.get("confidence", 0.0))))
    flagged = (is_screen or is_stock or mismatch) and (conf > 0.7)
    return {
        "is_photo_of_screen": is_screen,
        "looks_like_stock_or_web_image": is_stock,
        "text_image_mismatch": mismatch,
        "confidence": conf,
        "needs_human_review": flagged,
        "reason": str(data.get("reason") or "")[:160],
        **_meta(False),
    }


# Feature A: Cluster Root-Cause Analysis
def analyze_cluster_root_cause(cluster_items: list[dict]) -> dict:
    sanitized = [
        {
            "category": x.get("category"),
            "damage_rating": x.get("damage_rating", 3),
            "occurrence_risk": x.get("occurrence_risk", 3),
            "disease_risk": x.get("disease_risk", 1),
            "created_at": str(x.get("created_at", ""))[:10],
            "hazards": x.get("hazards") or [],
        }
        for x in cluster_items[:20]
    ]
    data = _call_json([CLUSTER_PROMPT.format(cluster_json=json.dumps(sanitized))])
    if not isinstance(data, dict):
        return {
            "pattern": "unclear",
            "likely_root_cause": "Pattern not analysed",
            "departments_to_coordinate": [],
            "confidence": 0.0,
            "recommended_action": "Inspect cluster sites manually.",
            **_meta(True),
        }
    pattern = data.get("pattern") if data.get("pattern") in {"isolated", "systemic", "unclear"} else "unclear"
    depts = [str(d)[:50] for d in (data.get("departments_to_coordinate") or [])][:5]
    return {
        "pattern": pattern,
        "likely_root_cause": str(data.get("likely_root_cause") or "Pattern not analysed")[:180],
        "departments_to_coordinate": depts,
        "confidence": max(0.0, min(1.0, float(data.get("confidence", 0.5)))),
        "recommended_action": str(data.get("recommended_action") or "Coordinate field inspection.")[:180],
        **_meta(False),
    }


# Feature B: Officer Query Translator (Strict Allowlist + Deterministic Fallback)
def translate_officer_query(question: str) -> dict:
    data = _call_json([QUERY_PROMPT.format(question=question[:300])])
    if not isinstance(data, dict) or not isinstance(data.get("filters"), dict):
        ql = (question or "").lower()
        fb: dict[str, Any] = {}
        for kw, cat in [
            ("road", "Roads"), ("pothole", "Roads"),
            ("light", "Streetlights"), ("pole", "Streetlights"),
            ("drain", "Drainage Systems"), ("manhole", "Drainage Systems"),
            ("toilet", "Public Toilets"),
            ("water", "Water Facilities"), ("pipe", "Water Facilities"),
            ("waste", "Waste Management"), ("garbage", "Waste Management"),
        ]:
            if kw in ql:
                fb["category"] = cat
                break
        for sev in ["Critical", "High", "Medium", "Low"]:
            if sev.lower() in ql:
                fb["severity"] = sev
                break
        if "overdue" in ql:
            fb["overdue"] = True
        if fb:
            return {
                "valid": True,
                "filters": fb,
                "explanation": "Matched via deterministic fallback (Gemini temporarily busy).",
                **_meta(True),
            }
        return {
            "valid": False,
            "filters": {},
            "explanation": "Could not translate query — please use the filter dropdowns.",
            **_meta(True),
        }

    raw_f = data["filters"]
    clean: dict[str, Any] = {}
    if "category" in raw_f and raw_f["category"] in VALID_CATEGORIES:
        clean["category"] = raw_f["category"]
    if "status" in raw_f and raw_f["status"] in ALLOWED_STATUSES:
        clean["status"] = raw_f["status"]
    if "severity" in raw_f and raw_f["severity"] in ALLOWED_SEVERITIES:
        clean["severity"] = raw_f["severity"]
    if "overdue" in raw_f and isinstance(raw_f["overdue"], bool):
        clean["overdue"] = raw_f["overdue"]
    if "min_reports" in raw_f and isinstance(raw_f["min_reports"], int) and 1 <= raw_f["min_reports"] <= 1000:
        clean["min_reports"] = raw_f["min_reports"]
    if "created_within_days" in raw_f and isinstance(raw_f["created_within_days"], int) and 1 <= raw_f["created_within_days"] <= 365:
        clean["created_within_days"] = raw_f["created_within_days"]
    if "bbox" in raw_f and isinstance(raw_f["bbox"], list) and len(raw_f["bbox"]) == 4:
        try:
            clean["bbox"] = [float(v) for v in raw_f["bbox"]]
        except Exception:
            pass

    explanation = str(data.get("explanation") or "Filter applied.")[:160]
    valid = bool(clean) and explanation.lower() != "cannot answer"
    return {
        "valid": valid,
        "filters": clean,
        "explanation": explanation if valid else "Cannot answer with allowed filters — please use the dropdowns.",
        **_meta(False),
    }


# Feature C: Work-Order Draft (Code-Enforced Traffic-Control Rule for Critical)
def draft_work_order(issue_facts: dict) -> dict:
    is_critical = issue_facts.get("severity") == "Critical"
    cat = issue_facts.get("category", "Roads")
    data = _call_json([WORK_ORDER_PROMPT.format(issue_json=json.dumps(issue_facts))])

    if not isinstance(data, dict):
        steps = [
            "Deploy reflective cones and perimeter signage before work begins.",
            "Wear high-visibility PPE and verify utility line clearance.",
        ]
        if is_critical:
            steps.insert(0, "Mandatory traffic-control diversion & hazard barricading prior to repair.")
        return {
            "title": f"{cat} Repair Work Order",
            "scope": f"Inspect and remediate reported {cat.lower()} defect in {issue_facts.get('area_name', 'assigned zone')}.",
            "suggested_crew": 4 if is_critical else 2,
            "materials": ["Standard municipal repair kit", "Safety barricades"],
            "safety_steps": steps[:3],
            "estimated_urgency_hours": 6 if is_critical else 24,
            "needs_site_visit_first": True,
            **_meta(True),
        }

    steps = [str(s)[:120] for s in (data.get("safety_steps") or [])][:3]
    if is_critical and not any("traffic" in s.lower() or "barricad" in s.lower() for s in steps):
        steps = (["Enforce traffic-control barricading and high-visibility diversion."] + steps)[:3]

    return {
        "title": str(data.get("title") or f"{cat} Work Order")[:80],
        "scope": str(data.get("scope") or "Perform on-site remediation.")[:300],
        "suggested_crew": max(1, min(12, int(data.get("suggested_crew", 3)))),
        "materials": [str(m)[:80] for m in (data.get("materials") or [])][:8],
        "safety_steps": steps,
        "estimated_urgency_hours": max(1, min(168, int(data.get("estimated_urgency_hours", 12)))),
        "needs_site_visit_first": bool(data.get("needs_site_visit_first", True)),
        **_meta(False),
    }


# Feature F: SLA Risk Explanation (One-Line Reason Only)
def explain_sla_risk(facts: dict) -> str:
    data = _call_json([SLA_REASON_PROMPT.format(facts_json=json.dumps(facts))])
    if isinstance(data, dict) and data.get("reason"):
        return str(data["reason"])[:160]
    return ""


# Executive Dashboard Insights (4 Findings)
def generate_executive_insights(stats: dict) -> dict:
    data = _call_json([INSIGHTS_PROMPT.format(stats_json=json.dumps(stats))])
    if isinstance(data, dict) and isinstance(data.get("findings"), list) and data["findings"]:
        return {"findings": data["findings"][:4], **_meta(False)}
    top_cat = max(stats.get("by_category", {"Roads": 0}).items(), key=lambda kv: kv[1])[0]
    return {
        "findings": [
            {
                "title": f"Highest Volume: {top_cat}",
                "cause": f"{top_cat} currently represents the largest share of active grievances.",
                "action": f"Allocate additional inspection bandwidth to {top_cat} hotspots.",
            }
        ],
        **_meta(True),
    }