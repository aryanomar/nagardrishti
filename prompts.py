"""
Versioned AI prompts for NagarDrishti (DG-03) — Version 2.0.
Adds:
- Hazard occurrence likelihood & disease/public-health risk scoring
- Traffic/crowd exposure assessment from scene context
- Deep Repair Quality & Workmanship Analysis (0-100 quality score + recurrence risk)
"""

PROMPT_VERSION = "v2.0"
MODEL_NAME = "gemini-3.8-flash"

VALID_CATEGORIES = [
    "Roads",
    "Streetlights",
    "Drainage Systems",
    "Public Toilets",
    "Water Facilities",
    "Waste Management",
]

ANALYZE_PROMPT = """You are NagarDrishti's senior municipal risk & public-health triage AI.
Analyze the attached photo and citizen note: "{description}".

Evaluate:
1. Which of the 6 infrastructure categories it belongs to.
2. Physical damage severity (1-5).
3. Occurrence/accident risk (1-5): how likely this hazard is to cause an accident, injury, or rapid breakdown (e.g., pothole on busy road or exposed wire = 5; minor crack on quiet lane = 1).
4. Disease/public-health risk (1-5): risk of sanitation/vector-borne disease or contamination (high for overflowing garbage, stagnant drainage, broken public toilets, leaked drinking water; low for dry road cracks).
5. Visible traffic/crowd exposure in the scene ("high" | "medium" | "low").

Return ONLY valid JSON:
{{
  "is_valid": true or false,
  "category": one of {categories},
  "title": "concise issue title, max 10 words",
  "summary": "one concise sentence explaining the defect and why it is urgent or routine",
  "damage_rating": integer 1 to 5,
  "occurrence_risk": integer 1 to 5,
  "disease_risk": integer 1 to 5,
  "scene_exposure": "high" | "medium" | "low",
  "hazards": array from ["open_manhole", "exposed_wire", "flooding", "deep_pothole", "blocked_road", "sanitation_risk", "disease_vector", "none"],
  "confidence": number 0.0 to 1.0,
  "text_image_mismatch": true or false
}}
Use only what is visible in the photo and stated in the note. Do not invent facts."""

VERIFY_PROMPT = """You are NagarDrishti's Repair Quality & Anti-Fake-Fix Audit AI for a reported "{category}" issue.
Image 1 is the BEFORE photo of the broken infrastructure.
Image 2 is the AFTER photo submitted by the repair crew claiming the issue is fixed.

Evaluate BOTH whether the issue is resolved AND the workmanship/repair quality:
- Reject sloppy/temporary fixes (e.g., loose gravel dumped in a pothole, partial garbage sweep, crooked/unsealed drain cover, different location).

Return ONLY valid JSON:
{{
  "still_visible": true or false,
  "same_location": true or false,
  "repair_quality": "excellent" | "acceptable" | "substandard" | "unrepaired" | "mismatch",
  "quality_score": integer 0 to 100,
  "recurrence_likelihood": "low" | "medium" | "high",
  "workmanship_notes": "one concise engineering sentence evaluating repair durability and finish (max 25 words)",
  "resolved": true or false,
  "confidence": number 0.0 to 1.0,
  "reason": "one clear sentence (max 25 words) explaining why the fix was approved or rejected"
}}
Mark resolved=true ONLY if still_visible is false, quality_score >= 70, and repair_quality is "excellent" or "acceptable"."""

# Feature A: Cluster Root-Cause Analysis
CLUSTER_PROMPT = """You are advising a municipal engineer. Below are open civic complaints within 300 metres of each other:
{cluster_json}
Decide whether they are isolated repairs or one systemic problem.
Return ONLY JSON:
{{
  "pattern": "isolated" | "systemic" | "unclear",
  "likely_root_cause": "string (max 25 words)",
  "departments_to_coordinate": ["string"],
  "confidence": number 0.0 to 1.0,
  "recommended_action": "string (max 25 words)"
}}
Use only the data given. Do not invent facts."""

# Feature B: Officer Query Translator
QUERY_PROMPT = """Convert the officer's question into a filter for a complaints database.
Allowed fields and values:
- category: Roads | Streetlights | Drainage Systems | Public Toilets | Water Facilities | Waste Management
- status: Reported | Assigned | In Progress | Verified | Reopened
- severity: Critical | High | Medium | Low
- overdue: true | false
- min_reports: integer
- created_within_days: integer
- bbox: [minLat, minLng, maxLat, maxLng]
Question: {question}
Return ONLY JSON: {{"filters": {{...}}, "explanation": "string (max 20 words)"}}
Use only the allowed fields. If the question cannot be answered with them, return {{"filters": {{}}, "explanation": "cannot answer"}}."""

# Feature C: Work-Order Draft
WORK_ORDER_PROMPT = """Draft a municipal work order for this confirmed civic issue:
{issue_json}
Return ONLY JSON:
{{
  "title": "string (max 10 words)",
  "scope": "string (max 40 words)",
  "suggested_crew": integer 1 to 12,
  "materials": ["string"],
  "safety_steps": ["string (max 3 items)"],
  "estimated_urgency_hours": integer 1 to 168,
  "needs_site_visit_first": true or false
}}
Base every item on the data. Do not add locations or names."""

# Feature D: Multilingual Intake & Urgency Signals
MULTILINGUAL_PROMPT = """The citizen wrote this complaint in English, Hindi, Punjabi or a mix:
{description}
Return ONLY JSON:
{{
  "english_text": "string",
  "language": "en" | "hi" | "pa" | "mixed",
  "urgency_signals": array from ["injury", "child_involved", "night_time", "school_nearby", "blocked_road", "no_water", "disease_outbreak", "none"],
  "mentions_location": "string or null"
}}
Translate faithfully. Add nothing the citizen did not write."""

# Feature E: Misuse Check
MISUSE_PROMPT = """This photo was submitted as a civic infrastructure complaint.
Description given: {description}
Return ONLY JSON:
{{
  "is_photo_of_screen": true or false,
  "looks_like_stock_or_web_image": true or false,
  "text_image_mismatch": true or false,
  "confidence": number 0.0 to 1.0,
  "reason": "string (max 20 words)"
}}
Do not identify people. Do not guess; if unsure, lower the confidence."""

# Feature F: SLA Risk Reason
SLA_REASON_PROMPT = """Write one sentence (max 20 words) explaining why this civic issue is at risk of missing its deadline.
Facts: {facts_json}
Use only these facts. Return ONLY JSON: {{"reason": "string"}}"""

# Executive Dashboard Insights
INSIGHTS_PROMPT = """You are advising a municipal commissioner based ONLY on these aggregated city complaint stats:
{stats_json}
Return ONLY JSON:
{{
  "findings": [
    {{"title": "short title", "cause": "max 20 words", "action": "max 20 words"}}
  ]
}}
Provide exactly 4 findings grounded strictly in the provided stats."""