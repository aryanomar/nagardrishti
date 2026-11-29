// ========================================================
// CORE DATA STORES, I18N DICTIONARY & RESILIENT HELPERS
// ========================================================
const {
  useState,
  useEffect,
  useMemo,
  useRef
} = React;
const I18N = {
  "en": {
    "aiUnderstanding": {
      "confidence": "AI Accuracy Confidence",
      "detectedHazardsTitle": "Detected Public Hazards",
      "hazardDrain": "Monsoon urban waterlogging and viral vector propagation",
      "hazardElectric": "High-voltage electrocution risk and fire ignition",
      "hazardPothole": "Vehicle wheel rim rupture & two-wheeler skid danger",
      "hazardToilet": "Biohazard sanitation failure & public health danger",
      "hazardWaste": "Stray animal vector breeding & walkway obstruction",
      "hazardWater": "Drinking water contamination & 1500 L/min resource waste",
      "predictedCategory": "Predicted Category",
      "predictedSeverity": "Predicted Severity",
      "summaryTitle": "AI Damage Telemetry Summary",
      "title": "🧠 Live AI Understanding & Hazard Telemetry"
    },
    "beforeAfterSlider": {
      "after": "Restored Asset (After)",
      "before": "Reported Defect (Before)",
      "dragTip": "Drag the slider handle left and right to inspect the quality of the on-site physical repair.",
      "title": "🎚️ Interactive Before vs. After Drag Slider"
    },
    "bulkActions": {
      "assignCrew": "Assign Crew to Selected",
      "barTitle": "Bulk Operations",
      "clearSelection": "Deselect All",
      "exportCsv": "📥 Export CSV Report",
      "selected": "issues selected",
      "updateStatus": "Update Status"
    },
    "categories": {
      "Drainage": "Drainage Systems & Sewers",
      "Public Hazards": "Detected Public Hazards",
      "Public Toilets": "Public Toilets & Sanitation",
      "Roads": "Roads & Potholes",
      "Streetlights": "Streetlights & Wires",
      "Waste Management": "Waste Management & Garbage",
      "Water Facilities": "Water Facilities & Pipelines"
    },
    "citizenTable": {
      "colAction": "ACTION",
      "colCategory": "SECTOR",
      "colId": "TICKET ID",
      "colImpact": "COMMUNITY IMPACT",
      "colLocation": "WARD & LOCATION",
      "colPhoto": "PHOTO",
      "colSeverity": "SEVERITY",
      "colStatus": "STATUS",
      "filterAll": "All Categories",
      "inspect": "Inspect Record →",
      "meToo": "Me Too",
      "subtitle": "Live feeds of georeferenced inspection reports filed across municipal sectors",
      "title": "Recent Citizen & Field Infrastructure Grievances",
      "vouched": "Vouched",
      "colTicket": "TICKET ID",
      "colSupport": "COMMUNITY IMPACT",
      "inspectBtn": "Inspect Record →",
      "searchPlaceholder": "Search Ticket ID, locality, or keyword...",
      "noResults": "No grievances found matching your filters."
    },
    "civicImpact": {
      "avgTurnaround": "Avg. Fix Time",
      "badgeName": "Civic Champion • Level 3",
      "citizensBenefited": "Citizens Benefited",
      "reported": "Issues Reported",
      "resolved": "Issues Resolved",
      "subtitle": "Your active civic reporting helps municipal teams repair infrastructure faster.",
      "title": "🏅 Your Citizen Civic Impact"
    },
    "common": {
      "actions": "Actions",
      "all": "All",
      "appName": "NagarDrishti",
      "appNameLocalized": "NagarDrishti (नगर दृष्टि)",
      "cancel": "Cancel",
      "category": "Category",
      "charcoalTheme": "Charcoal OLED",
      "citizenDesk": "Citizen & Field Reporter Desk",
      "citizenLogin": "Citizen Login",
      "close": "Close",
      "copied": "Copied!",
      "copy": "Copy ID",
      "date": "Date",
      "dayAgo": "day ago",
      "daysAgo": "days ago",
      "digitalIndiaPartner": "MoHUA Digital India",
      "fieldDeskNav": "Field Crew",
      "filter": "Filter",
      "fontSize": "Font Size",
      "govOfIndia": "GOVERNMENT OF INDIA",
      "high": "HIGH",
      "highContrast": "High Contrast",
      "hours": "Hours",
      "hrsAgo": "hrs ago",
      "inspect": "Inspect",
      "location": "Location",
      "logout": "Logout",
      "low": "LOW",
      "ministry": "Ministry of Housing and Urban Affairs (MoHUA)",
      "minsAgo": "mins ago",
      "moderate": "MODERATE",
      "officerDesk": "Municipal Command & Triage",
      "officerLogin": "Officer Login",
      "portalSub": "National Smart Public Infrastructure Monitoring & Triage Portal",
      "portalTagline": "Smart Public Infrastructure Monitoring & Triage Portal",
      "priority": "Priority",
      "rating": "Rating",
      "reopen": "Reopen",
      "save": "Save",
      "search": "Search",
      "status": "Status",
      "submit": "Submit",
      "time": "Time",
      "tollFree": "Toll-Free Helpline: 1800-11-2026",
      "trackGrievance": "Track Grievance",
      "urgent": "URGENT",
      "verified": "Verified",
      "view": "View",
      "ward": "Ward"
    },
    "consolidation": {
      "endorsementsLabel": "Citizen Endorsements",
      "meTooBtn": "👍 I Am Also Affected (Me Too / +1 Endorsement)",
      "meTooSuccess": "Endorsement recorded! Your support has been added to ticket",
      "mergedInto": "Merged into Master Ticket",
      "mergedNotice": "Consolidated Grievance",
      "nearbyDesc": "similar grievances reported within 200m in this ward. You can endorse an existing report to increase its municipal priority instead of generating duplicate tickets.",
      "nearbyTitle": "⚠️ Nearby Similar Grievances Detected!",
      "orContinue": "— OR CONTINUE BELOW IF YOUR PROBLEM IS DIFFERENT —",
      "parentStatus": "Master Ticket Current Status",
      "submitNewBtn": "No, My Issue is Distinct — Submit New Report",
      "supportBadge": "Supporters"
    },
    "contextScoring": {
      "bar1": "1. AI Damage Telemetry",
      "bar2": "2. Real-World Risk (Hazards & Sensitive Zone)",
      "bar3": "3. Duplicate Boost (Community \"Me Too\")",
      "bar4": "4. SLA Age & Escalation",
      "reasonPrefix": "Priority Justification:",
      "sampleReasons": {
        "hospital": "Critical priority: hospital access blocked and high-voltage hazard",
        "market": "High priority: severe pedestrian market footfall and 3 duplicate complaints",
        "school": "Ranked high: school within 150 m and 4 citizen reports"
      },
      "subtitle": "Dynamic 4-factor risk calculation engine",
      "title": "Context-Aware Priority Breakdown"
    },
    "crews": {
      "Grid Line Maintenance Unit 1": "Grid Line Maintenance Unit 1",
      "Hydraulic Compactor Team 8": "Hydraulic Compactor Team 8",
      "Hydraulic Emergency Crew B": "Hydraulic Emergency Crew B",
      "Jalandhar Highway Squad 3": "Jalandhar Highway Squad 3",
      "Sanitation Maintenance Group C": "Sanitation Maintenance Group C",
      "Super-Sucker Vac Unit 4": "Super-Sucker Vac Unit 4",
      "Zonal Footpath Squad": "Zonal Footpath Squad",
      "Zonal Rapid Action Squad": "Zonal Rapid Action Squad"
    },
    "dashboard": {
      "colAction": "ACTION",
      "colCrew": "ASSIGNED CREW",
      "colImpact": "COMMUNITY IMPACT",
      "colLocation": "WARD & LOCATION",
      "colPhoto": "DEFECT PHOTO",
      "colScore": "AI PRIORITY SCORE",
      "colSla": "SLA TIMER",
      "colStatus": "STATUS",
      "colTicket": "TICKET & SECTOR",
      "filterCat": "All Sectors",
      "filterSev": "All Severities",
      "filterStatus": "All Statuses",
      "filterWard": "All Wards",
      "imminentBreach": "🚨 Imminent Breach",
      "inspectBtn": "Inspect →",
      "kpiActive": "Total Active Grievances",
      "kpiActiveSub": "14 Municipal Wards",
      "kpiCrews": "Active Field Crews",
      "kpiCrewsSub": "On-Site Dispatched",
      "kpiCritical": "Critical Priority Alerts",
      "kpiCriticalSub": "🚨 SLA < 12 Hours",
      "kpiQuality": "Citizen Quality Index",
      "kpiQualitySub": "⭐ 4.8 / 5.0 Rating",
      "kpiResolved": "Verified Rectified Today",
      "kpiResolvedSub": "100% Photo Proof",
      "kpiSla": "Avg. SLA Turnaround",
      "kpiSlaSub": "⚡ 23% Faster than norm",
      "noResults": "No matching grievances found for the selected filters.",
      "officerBadgeSub": "Official Portal for Zonal Executive Engineers & Maintenance Contractors • Jalandhar Smart City Grid",
      "officerBadgeTitle": "Municipal Authority Command & Maintenance Triage Desk",
      "rankHigh": "⚡ #%d HIGH",
      "rankModerate": "⚠️ #%d MODERATE",
      "rankStandard": "#%d STANDARD",
      "rankUrgent": "🔥 #%d URGENT",
      "searchPlaceholder": "Search by Ticket ID, locality, or keyword...",
      "spectrumDrainage": "Stormwater Drains",
      "spectrumLights": "Streetlight Grid",
      "spectrumRoads": "Roads & Potholes",
      "spectrumTitle": "City Infrastructure Health Spectrum:",
      "spectrumWaste": "Solid Waste",
      "spectrumWater": "Water Main Supply",
      "tabInsights": "Executive AI Insights",
      "tabMap": "GIS & Hazard Heatmap",
      "tabQueue": "Ranked Priority Queue",
      "triageActiveBadge": "AI Automated Triage Engine Active",
      "whyPriority": "Why this priority? ℹ️",
      "kpiOpen": "Open Grievances",
      "kpiSlaAlert": "SLA Escalations",
      "btnWhyPriority": "Why this priority?"
    },
    "explainability": {
      "cvConfidence": "CV Vision Confidence",
      "decisionTitle": "Natural Language AI Decision Synthesis:",
      "f1Title": "1. Structural Hazard & Defect Severity (40% Weight)",
      "f2Title": "2. Public Safety Risk & Vehicular Corridor Footfall (25% Weight)",
      "f3Title": "3. Community Endorsements ('Me Too' Crowd Count) (15% Weight)",
      "f4Title": "4. Statutory SLA Compliance Time Decay (10% Weight)",
      "f5Title": "5. Lifeline Urban Asset Criticality (10% Weight)",
      "formulaSub": "Score mathematically derived from physical defect dimensions, footfall exposure, and legal SLAs",
      "formulaTitle": "Component Factor Attribution Formula (Weighted Sum = 100%)",
      "rankLabel": "Triage Rank",
      "subtitle": "Mathematical Factor Attribution Formula (MoHUA Smart Triage Standard)",
      "title": "AI Priority Score Explainability & Mathematical Attribution Matrix",
      "totalScoreLabel": "AI Priority Score",
      "urgencyTier": "High Urgency Tier"
    },
    "feedback": {
      "categories": {
        "Bug": "Technical Bug or Issue",
        "Complaint about a report": "Complaint regarding an Existing Report",
        "Other": "Other Civic Inquiry",
        "Suggestion": "Feature Suggestion or Enhancement"
      },
      "categoryLabel": "Feedback Category",
      "closeBtn": "Close",
      "contactEmailLabel": "Official MoHUA Nodal Support Email:",
      "emailLabel": "Your Email Address (Optional)",
      "messageLabel": "Message / Detailed Feedback (10 - 1000 characters)",
      "messagePlaceholder": "Describe your experience, technical issue, or civic recommendation in detail...",
      "nameLabel": "Your Full Name (Optional)",
      "navTab": "Feedback",
      "submitBtn": "Submit Official Feedback",
      "subtitle": "Direct communication line to Ministry of Housing and Urban Affairs (MoHUA)",
      "successMsg": "Thank you for your valuable feedback. Your ticket reference ID is:",
      "successTitle": "Feedback Submitted Successfully",
      "title": "Citizen Grievance & Portal Feedback",
      "tollFreeLabel": "Toll-Free National Helpline: 1800-11-2026"
    },
    "fieldDesk": {
      "assignedToYou": "Dispatched to Your Unit",
      "dutyHeading": "Assigned Work Orders for Field Action",
      "markDoneBtn": "✓ Submit Resolution Proof",
      "navToSite": "🗺️ Navigate to Site",
      "noAssignedTasks": "No pending work orders assigned to this unit. All municipal assets in this zone are operational!",
      "slaAlert": "SLA Deadline Approaching",
      "subtitle": "Streamlined task list for on-site municipal field crews and repair contractors.",
      "title": "👷 Field Crew Rapid Response Desk",
      "uploadRepairPhoto": "📸 Upload Completed Repair Photo"
    },
    "filterChips": {
      "all": "All Issues",
      "consolidated": "🔗 Consolidated",
      "critical": "🚨 Critical Priority",
      "highSupport": "👥 High Support (>15)",
      "resolved": "✅ Resolved & Verified",
      "slaBreach": "⏳ SLA Breach < 12h"
    },
    "fixVerification": {
      "acceptedDesc": "Citizen audit confirmed satisfactory on-site physical restoration (Audit Score: 5.0/5.0).",
      "acceptedTitle": "✓ Work Accepted & Verified by Citizens",
      "after": "Contractor Repair (After)",
      "before": "Reported Defect (Before)",
      "beforeAfter": "Before vs. After Inspection Photos",
      "confirmBtn": "✓ Confirm Fix & Rate Quality",
      "confirmPrompt": "Are you satisfied with the physical repair on site?",
      "confirmSuccess": "Resolution verified and accepted. Thank you for citizen audit!",
      "rejectedDesc": "Citizen reported inadequate compaction and unresolved hazard. Escalated for penalty inspection.",
      "rejectedTitle": "⚠️ Work Rejected by Citizen — Escalated to Superintending Engineer",
      "reopenBtn": "⚠️ Reopen Issue (Not Fixed Properly)",
      "reopenSuccess": "Grievance reopened and escalated to Superintending Engineer.",
      "simulateFixBtn": "⚡ Simulate Field Crew Fix & Upload Photo",
      "title": "📸 Contractor Fix Verification & Social Audit",
      "uploadProofDesc": "Geo-tagged photograph with live GPS timestamp is required before grievance status can be marked as Resolved.",
      "uploadProofTitle": "Upload Work Completion Photo (Field Crew / Contractor)"
    },
    "footer": {
      "attribution": "© 2026 Ministry of Housing and Urban Affairs (MoHUA), Government of India. Designed for Tech4Society 2026 (Smart Public Infrastructure Monitoring).",
      "categoriesHeading": "Civic Infrastructure Sectors",
      "digitalIndia": "Digital India Initiative • National Urban Innovation Stack (NUIS)",
      "disclaimer": "Official Prototype for Tech4Society 2026 (Smart Public Infrastructure Monitoring). All civic telemetry & grievance data generated for demonstration purposes.",
      "helplineHeading": "National Municipal Helpline",
      "helplineSub": "24x7 Citizen Call Center & Emergency Infrastructure Control Room",
      "lastUpdated": "Portal Last Synchronized:",
      "linkCharter": "MoHUA SOP Guidelines",
      "linkGuidelines": "Citizen Service Charter",
      "linkPrivacy": "Data Protection & Privacy Policy",
      "linkTrack": "Track Grievance Status",
      "nic": "Designed, Developed & Maintained by National Informatics Centre (NIC) & MoHUA",
      "portalDesc": "National Smart Public Infrastructure Monitoring Portal powered by Edge AI, Real-time Computer Vision & GIS Triage for Ministry of Housing and Urban Affairs (MoHUA).",
      "quickLinksHeading": "Quick Government Links"
    },
    "hero": {
      "badge": "Active National Civic Mission • Swachh Bharat & Smart Cities 2.0",
      "reportBtn": "Report Infrastructure Defect",
      "statsActive": "Active Work Orders",
      "statsActiveSub": "14 Municipal Wards",
      "statsQuality": "Citizen Satisfaction",
      "statsQualitySub": "⭐ 4.8 / 5.0 Rating",
      "statsResolved": "Resolved This Week",
      "statsResolvedSub": "✓ 100% Verified",
      "statsSla": "Avg. SLA Turnaround",
      "statsSlaSub": "⚡ MoHUA SLA Standard",
      "subtitle": "Report road hazards, broken lights, sewage overflow, and sanitation defects in seconds. Our autonomous computer vision model classifies severity, maps GIS hotspots, and alerts municipal engineer squads instantly.",
      "title": "AI-Powered Civic Infrastructure Detection & Triage",
      "trackBtn": "Track by Ticket ID",
      "officialBadge": "Active National Civic Mission • Swachh Bharat & Smart Cities 2.0"
    },
    "insights": {
      "alert1Sub": "High density of road and lighting defects detected along Jalandhar-Phagwara National Highway within a 1.8km radius.",
      "alert1Title": "Spatial Hazard Clustering Alert: GT Road Corridor",
      "alert2Sub": "Weather telemetry indicates 45mm monsoon precipitation in next 24 hrs. Uncleaned siltation in Ward 06 poses 88% risk of severe waterlogging.",
      "alert2Title": "Predictive Failure Warning: Ward 06 Stormwater Culvert",
      "alert3Sub": "Grouping 3 electrical cable hazards in Ward 08 saves 42 minutes of transit time for Grid Maintenance Unit 1.",
      "alert3Title": "Route Co-Dispatch Optimization",
      "deptPower": "Civic Electrical & Lighting Wing",
      "deptPwd": "Public Works Department (Roads)",
      "deptSanitation": "Municipal Sanitation Directorate",
      "deptWater": "Water Supply & Sewerage Board",
      "scorecardTitle": "Zonal Directorate SLA Performance & Citizen Satisfaction Scorecard",
      "subtitle": "Automated corridor hazard clustering, predictive weather failure warnings, and route co-dispatch optimization",
      "title": "Executive AI Insights & Predictive Urban Telemetry",
      "barTitle": "Executive AI Insights & Predictive Corridor Telemetry"
    },
    "introModal": {
      "continueGuest": "Continue as Guest Citizen (Explore Portal)",
      "f1Desc": "Instant defect classification, severity scoring & multi-hazard detection directly on mobile devices.",
      "f1Title": "AI Edge Vision",
      "f2Desc": "Transparent 5-factor mathematical scoring balancing physical severity, public footfall, and SLA decay.",
      "f2Title": "Priority Engine",
      "f3Desc": "Spatial nearby duplicate detection & 'Me Too' endorsements to eliminate municipal queue redundancy.",
      "f3Title": "Smart Consolidation",
      "f4Desc": "Mandatory before/after photo evidence from contractors with citizen acceptance or escalation loops.",
      "f4Title": "Social Audit & Verification",
      "govHeading": "Ministry of Housing and Urban Affairs (MoHUA) • Government of India",
      "hackathonTag": "Tech4Society 2026 • Problem Statement: NagarDrishti",
      "loginMobileLabel": "Mobile Number / Aadhaar Virtual ID",
      "loginMobilePlaceholder": "Enter 10-digit mobile number or Aadhaar VID",
      "loginOfficerLabel": "Gov Employee ID / Parichay SSO",
      "loginOfficerPlaceholder": "e.g. NIC-MOHUA-84920",
      "otpBtn": "Generate Secure OTP & Enter",
      "portalMission": "An AI-powered municipal intelligence platform empowering citizens to report infrastructure defects with instant edge classification, and enabling authorities to prioritize maintenance through an explainable multi-factor priority engine.",
      "portalSubtitle": "Smart Public Infrastructure Monitoring & Redressal Portal",
      "quickDemoCitizen": "⚡ Quick Login as Citizen (Amit Sharma, Ward 7)",
      "quickDemoCrew": "⚡ Quick Login as Field Crew (Suresh Kumar, Rapid Squad 3)",
      "quickDemoOfficer": "⚡ Quick Login as Executive Engineer (Er. Rajesh Verma, PWD)",
      "selectLangTitle": "Select Portal Language / भाषा चुनें / ਭਾਸ਼ਾ ਚੁਣੋ:",
      "tabCitizen": "Citizen Login",
      "tabOfficer": "Municipal Officer / Engineer",
      "welcomeTitle": "Welcome to NagarDrishti (नगर दृष्टि)"
    },
    "map": {
      "heatmapMode": "🔥 Hazard Heatmap",
      "heatmapTitle": "Hazard Density Heatmap",
      "inspectCluster": "Inspect Cluster Record →",
      "inspectWorkOrder": "Inspect Work Order →",
      "lowCluster": "Low Risk (<65)",
      "moderateCluster": "Moderate Risk (65–85)",
      "panBengaluru": "💻 Bengaluru",
      "panDelhi": "🏢 Delhi NCR",
      "panIndia": "🇮🇳 India Overview",
      "panKolkata": "🏛️ Kolkata",
      "panLpu": "📍 LPU GT Road",
      "panMumbai": "🏙️ Mumbai",
      "pinsMode": "📍 Marker Pins",
      "pinsTitle": "Cluster Pin Map",
      "quickJumpsTitle": "Quick Pan to Indian Corridors:",
      "severeCluster": "Severe Cluster (>85 Priority)",
      "spectrumTitle": "Spatial Hazard Intensity Spectrum:",
      "subtitle": "Real-time spatial distribution across Jalandhar, Phagwara & LPU highway corridor",
      "title": "GIS Urban Infrastructure"
    },
    "misuse": {
      "badgeTitle": "Integrity & Misuse Guard",
      "confirmBtn": "✓ Confirm Authenticity",
      "confirmedToast": "Citizen report authenticity verified.",
      "filterMisuse": "⚠️ Misuse Audit Queue",
      "flagBtn": "⚠️ Flag for Misuse Audit",
      "flaggedText": "⚠️ Flagged for Misuse & Audit Review",
      "flaggedToast": "Ticket marked for municipal misuse audit.",
      "scoreLabel": "Authenticity Score:",
      "scoreSuffix": "Authenticity",
      "verifiedText": "✅ Verified Genuine Citizen Telemetry"
    },
    "officerAiSearch": {
      "aiSummaryTitle": "🧠 MoHUA AI Natural Language Synthesis:",
      "askAiBtn": "✨ Ask AI",
      "badge": "AI Assist",
      "clearQuery": "Clear Filter",
      "placeholder": "Search grievances in plain language (e.g. 'critical potholes in Ward 12', 'drainage near LPU', 'SLAs expiring in <12h')...",
      "queryTag1": "🔥 Critical Potholes (Ward 12)",
      "queryTag2": "⏳ SLA Breach < 12h",
      "queryTag3": "👥 High Crowd Endorsements",
      "queryTag4": "🌊 Drainage & Sewers",
      "queryTag5": "🗑️ Garbage Hotspots",
      "quickQueries": "Quick Queries:",
      "resultsFound": "Grievances matching AI semantic filter",
      "subtitle": "Natural language semantic search across grievances, hot-spots, and SLA timelines",
      "title": "MoHUA Municipal AI Copilot & Query Grid",
      "btnSearch": "Ask Copilot",
      "resultBadge": "AI Synthesis & Filter Applied"
    },
    "patrolMode": {
      "completedBadge": "Stop Verified & Fixed",
      "crewRecommended": "Recommended Crew:",
      "exitPatrol": "Exit Patrol Mode",
      "markComplete": "Check-off & Complete Fix",
      "navGoogle": "Navigate via Google Maps ↗",
      "navOsm": "Open in OpenStreetMap ↗",
      "navTab": "Field Patrol Mode",
      "offlineNotice": "📡 Offline Synchronized: Changes saved locally and will auto-sync on connection.",
      "resolutionNotes": "Field Resolution Notes",
      "startPatrol": "Start Patrol Route",
      "stop": "Stop",
      "stopsCount": "Inspection Stops",
      "subtitle": "Optimized clusters for on-ground repair crews with turn-by-turn navigation",
      "title": "Mobile Squad Field Patrol Routes (~300m Zones)",
      "uploadAfter": "Upload Verification Photo (After)"
    },
    "qrTags": {
      "printBtn": "Print Asset QR Tags (A4)",
      "printInstructions": "Print and mount these QR tags onto physical municipal assets. Citizens scanning this QR will instantly open the issue reporting modal with asset data pre-filled.",
      "printNow": "🖨️ Print All Tags (A4)",
      "printTitle": "MoHUA Infrastructure Asset QR Tags (Printable A4 Sheet)",
      "scanBtn": "Scan Asset QR Code",
      "scanSubtitle": "Point smartphone camera at physical QR tag on pole, bin, or drain",
      "scanTitle": "Scan Infrastructure Asset QR Tag",
      "tagVerified": "Asset QR Tag Verified:"
    },
    "rateFix": {
      "alreadyRated": "Citizen Rating Recorded",
      "feedbackPlaceholder": "Share feedback on the repair quality (e.g., surface smoothness, debris cleared, durability)...",
      "ratingBadge": "Citizen Satisfaction",
      "ratingSuccess": "Thank you! Your rating and social audit feedback have been logged.",
      "star1": "Very Poor",
      "star2": "Poor",
      "star3": "Average",
      "star4": "Good",
      "star5": "Excellent",
      "starsPrompt": "How satisfied are you with this physical repair on site?",
      "submitRatingBtn": "Submit Citizen Rating & Feedback",
      "title": "Rate the Repair & Service Quality"
    },
    "reportModal": {
      "aiAutoAnalyzed": "Telemetry auto-analyzed from visual features & description keywords",
      "aiCardTitle": "Simulated Edge AI / Computer Vision Assessment",
      "aiCategory": "Detected Category",
      "aiConfidence": "AI Confidence",
      "aiConfirmAdjust": "Review or adjust AI classification if required:",
      "aiSeverity": "Predicted Severity",
      "areaDetected": "Detected Area",
      "autoGpsBtn": "Auto-Detect GPS Location",
      "categorySelectionLabel": "Select Infrastructure Category:",
      "categorySelectionSub": "Choose category or let AI auto-detect from description/photo",
      "citizenType": "Citizen / Resident",
      "clearDraft": "Clear Draft",
      "compressSuccess": "Photo optimized successfully (JPEG 0.8)",
      "copyIdBtn": "Copy Tracking ID",
      "descLabel": "Field Notes / Citizen Description:",
      "descPlaceholder": "Describe the defect, dimensions (depth/length in meters/cm), hazards, and physical impact...",
      "detailsTitle": "Defect Title & Detailed Description",
      "draftRestored": "Restored unsaved draft report",
      "draftSaved": "Draft autosaved locally",
      "dragPinTip": "Drag pin or click map to trace exact defect spot",
      "fieldStaffType": "Municipal Field Inspector",
      "hazardBioWaste": "Rotting Garbage / Pest Vector Risk",
      "hazardCaveIn": "Deep Cavity / Pothole (>15cm depth)",
      "hazardCollapse": "Structural Masonry / Wall Collapse Risk",
      "hazardContam": "Drinking Water Pipe Contamination",
      "hazardShock": "Exposed Electrical Wire / Shock Risk",
      "hazardWaterlog": "Sewage Overflow / Blackwater Flooding",
      "hazardsChecklistLabel": "Flag Detected Public Hazards & Physical Impacts:",
      "issueTitleLabel": "Issue Headline:",
      "issueTitlePlaceholder": "e.g., Deep asphalt pothole causing traffic obstruction",
      "landmarkLabel": "Street / Landmark Address:",
      "landmarkPlaceholder": "e.g., Near City Post Office, Model Town Commercial Market",
      "latLngLabel": "Latitude / Longitude Coordinates:",
      "locationTitle": "Geotagged Incident Location",
      "photosCount": "Photos Attached",
      "photosDrop": "Drag and drop defect photos here, or click to browse",
      "photosNote": "Supports JPG, PNG, WEBP (Max 5MB each). Multi-photo upload supported.",
      "photosTitle": "Defect Photographs (Upload 1 or More)",
      "presetsLabel": "Quick Issue Presets:",
      "removePhoto": "Remove",
      "reporterNameLabel": "Reporter Name (Optional):",
      "reporterNamePlaceholder": "e.g., Rajesh Sharma",
      "reporterTypeLabel": "Report Filed By:",
      "sampleLights": "Sparking Streetlight Wire",
      "samplePhotosLabel": "Or click a sample inspection defect for quick demo:",
      "sampleRoads": "Road Crater Pothole",
      "sampleWater": "Water Pipeline Breach",
      "selectAll": "Select all that apply",
      "stepAi": "Step 2/3: Running Edge Vision & Category Inference",
      "stepCompress": "Step 1/3: Compressing & Optimizing Image (1600px)",
      "stepSpatial": "Step 3/3: Geospatial Proximity Check (30m Radius)",
      "submitBtn": "Submit Official Grievance",
      "subtitle": "Upload defect photos, auto-detect coordinates, and review simulated AI classification before dispatch",
      "successTitle": "Grievance Registered Successfully!",
      "title": "Citizen & Field Infrastructure Grievance Registration",
      "trackNowBtn": "Inspect Status Now",
      "trackingIdNote": "Your grievance has been logged into the municipal command grid with official Tracking ID:",
      "voiceBtn": "Voice Dictation",
      "voiceListening": "Listening... Speak in English, Hindi, or Punjabi",
      "wardLabel": "Municipal Ward / Zone:"
    },
    "rootCause": {
      "clusterWeight": "Correlated Defects within 150m:",
      "diagnosisTitle": "Underlying Structural Failure Diagnosis:",
      "hotspotsLinked": "3 Hotspots Linked",
      "remedyTitle": "Systemic Engineering Remedy (Prevent Recurrence):",
      "subtitle": "Sub-surface telemetry & correlation across nearby municipal defect clusters",
      "title": "🔬 Spatial Cluster & Root-Cause Analysis"
    },
    "sectors": {
      "pendingBadge": "Pending Orders",
      "subtitle": "Select a civic category to file a georeferenced inspection report",
      "title": "Public Infrastructure Service Sectors",
      "tapTip": "Tap any category card to filter live grievances below"
    },
    "sensitiveZones": {
      "title": "Sensitive Civil Zones (200m Buffer)",
      "toggleHide": "Hide Sensitive Zones",
      "toggleShow": "Show Sensitive Zones (200m)",
      "types": {
        "clinic": "Primary Health Centre / Dispensary",
        "college": "College / University",
        "hospital": "Hospital / Emergency Care",
        "school": "School / Educational Institution"
      },
      "warningNear": "⚠️ High-Sensitivity Zone Detected: Within 200m of {name} ({type}). Issue priority escalated automatically."
    },
    "severities": {
      "Critical": "Critical",
      "High": "High",
      "Low": "Low",
      "Medium": "Medium"
    },
    "severityTiers": {
      "critical": {
        "color": "#DC2626",
        "name": "Critical",
        "nextStep": "Emergency crew dispatched under 24 h SLA.",
        "shape": "Octagon / Diamond (!)",
        "shortAction": "Immediate 24h SLA",
        "sla": "Dispatch immediately. SLA 24 h."
      },
      "high": {
        "color": "#EA580C",
        "name": "High",
        "nextStep": "Same-day repair priority. Auto-escalates after 6 h.",
        "shape": "Square (▲)",
        "shortAction": "Same-day (Auto-bump)",
        "sla": "Same-day. SLA 24 h. Auto-bumps up queue after 6 h."
      },
      "legendTitle": "Map Severity Tiers & SLAs",
      "low": {
        "color": "#0D9488",
        "name": "Low",
        "nextStep": "Scheduled in municipal preventive maintenance cycle.",
        "shape": "Hexagon (▼)",
        "shortAction": "Routine 14 days",
        "sla": "Routine schedule. SLA 14 days."
      },
      "medium": {
        "color": "#D97706",
        "name": "Medium",
        "nextStep": "Batched into mobile squad patrol schedule (SLA 7 days).",
        "shape": "Circle (●)",
        "shortAction": "Zone batch 7 days",
        "sla": "Batch by zone with a crew. SLA 7 days."
      },
      "title": "Severity & Response Tiers"
    },
    "shareAction": {
      "copiedToast": "Tracking link copied to clipboard!",
      "copyLinkBtn": "Copy Tracking Link",
      "shareBtn": "📤 Share Grievance",
      "whatsappBtn": "Share via WhatsApp"
    },
    "sortOptions": {
      "label": "Sort By",
      "mostSupported": "Citizen Endorsements (Most Supported)",
      "newest": "Report Age (Newest First)",
      "oldest": "Report Age (Oldest First)",
      "priority": "AI Priority Score (Highest First)",
      "slaLeft": "SLA Time Remaining (Most Urgent)"
    },
    "statuses": {
      "Assigned": "Assigned to Crew",
      "In Progress": "In Progress",
      "Pending": "Pending Inspection",
      "Resolved": "Resolved",
      "Submitted": "Submitted",
      "Verified": "AI Verified"
    },
    "stepper": {
      "stage1": "Submitted",
      "stage2": "AI Verified",
      "stage3": "Crew Assigned",
      "stage4": "In Progress",
      "stage5": "Resolved",
      "stage6": "Citizen Closed"
    },
    "threePanel": {
      "emptyDetail": "Select a ticket from the priority queue or click a map marker to view detailed telemetry, AI breakdown bars, and audit controls.",
      "panelDetail": "Issue Telemetry & Action Desk",
      "panelMap": "GIS Hotspot & Heatmap Map",
      "panelQueue": "Priority Queue",
      "tabDetail": "3. Action Desk",
      "tabMap": "2. GIS Heatmap",
      "tabQueue": "1. Priority Queue",
      "filterQueuePlaceholder": "Filter by ID, Ward, Title..."
    },
    "ticketModal": {
      "afterPhotoLabel": "2. Contractor Resolution Proof (After)",
      "afterPhotoSub": "Comparison between citizen report photo and verified contractor completion proof",
      "afterPhotoTitle": "After-Photo Proof & Computer Vision Rectification Audit",
      "auditPrompt": "Are you satisfied with the contractor's repair on ground?",
      "auditTitle": "Citizen Social Audit & Quality Verification",
      "auditVerifiedSub": "Citizen rated this repair. Contractor performance milestone logged in MoHUA portal.",
      "auditVerifiedTitle": "Citizen Audit Verified & Cleared",
      "awaitingAudit": "Awaiting Verification",
      "beforePhotoLabel": "1. Citizen Initial Evidence (Before)",
      "cancelReopenBtn": "Cancel Reopen",
      "confirmFixBtn": "Confirm Fix (Satisfied)",
      "contractorProofRequired": "On-Site Contractor Proof Required",
      "contractorProofSub": "Work order cannot be marked closed without photo proof.",
      "cvMatchBadge": "✓ 96.8% CV Match",
      "cvVerifiedBadge": "✓ AI Computer Vision Audit Verified",
      "emergencySla": "Emergency 4-Hr SLA",
      "escalateBtn": "Escalate to Superintending Engineer →",
      "impactCardSub": "verified citizens have registered direct physical impact from this hazard.",
      "impactCardTitle": "Citizen Impact & Community Validation",
      "meTooBtn": "Me Too (+1 Affected)",
      "rateQualityLabel": "Rate Repair Quality:",
      "reopenAlertSub": "Citizen Audit Feedback:",
      "reopenAlertTitle": "Grievance Reopened & Escalated",
      "reopenBoxTitle": "Escalation & Reopen Form:",
      "reopenDeptNote": "Re-assigned directly to Zonal Executive Engineer & MoHUA Quality Inspection Wing.",
      "reopenReasonPlaceholder": "Describe defect recurrence (e.g., loose gravel washed away after rain, patch uneven)...",
      "reopenTriggerBtn": "⚠️ Defect Recurred? Reopen Grievance →",
      "resolutionNotesPlaceholder": "Add technician notes, compaction measurements, materials used (e.g. 50mm Bituminous Concrete)...",
      "resolutionNotesTitle": "Contractor Resolution Notes & Audit Comments:",
      "saveNotesBtn": "Update Resolution Log",
      "scoreLabel": "Priority Score",
      "severityLabel": "AI Severity",
      "showingAfter": "Contractor Completion Proof",
      "showingBefore": "Initial Citizen Defect",
      "sideBySide": "Side-by-Side",
      "simulateFixBtn": "⚡ Simulate Contractor Fix & Upload",
      "slaLabel": "SLA Remaining",
      "statusLabel": "Status",
      "title": "Work Order Details & Verified Proof Inspector",
      "toggleAfterBtn": "View After Photo (Contractor Proof)",
      "toggleBeforeBtn": "View Before Photo (Initial Hazard)",
      "toggleView": "Before ↔ After Toggle",
      "vouchedBtn": "✓ You Vouched (Me Too)",
      "whyPriorityTitle": "Why This Priority? (AI Component Score Breakdown)"
    },
    "timeSlider": {
      "activeHotspots": "Hotspots Active",
      "day": "Day",
      "pause": "⏸ Pause",
      "play": "▶ Play Timeline",
      "resolvedTotal": "Cumulative Restorations",
      "speed": "Speed",
      "subtitle": "Drag slider or click Play to observe municipal hotspot cluster evolution and repair velocity over time.",
      "title": "⏳ Temporal Hotspot Timeline (Last 45 Days)"
    },
    "tourGuide": {
      "citizenSteps": [{
        "desc": "National portal for reporting and tracking public infrastructure issues across India.",
        "title": "1. Welcome to NagarDrishti"
      }, {
        "desc": "Select an infrastructure category, snap or upload photos, and let Edge AI automatically detect severity.",
        "title": "2. 1-Click AI Issue Reporting"
      }, {
        "desc": "Automatic GPS geofencing identifies nearby schools, hospitals, and high-pedestrian zones to escalate priority.",
        "title": "3. Location & Sensitive Zones"
      }, {
        "desc": "Track real-time progress through 6 stages and endorse nearby reports to prevent duplicates.",
        "title": "4. Live Status Tracker & \"Me Too\""
      }, {
        "desc": "Switch font size (A- / A+), High Contrast WCAG mode, and language seamlessly between English, Hindi, and Punjabi.",
        "title": "5. Accessibility & Multilingual Bar"
      }],
      "citizenTourTitle": "Citizen Portal Walkthrough (5 Steps)",
      "helpModalTitle": "NagarDrishti User Guide & Knowledge Base",
      "officerSteps": [{
        "desc": "Executive overview of open grievances, emergency SLA countdowns, and field crew deployment status.",
        "title": "1. Command Desk KPI Bar"
      }, {
        "desc": "Transparent priority scoring combining AI damage, real-world hazards, community duplicates, and SLA age.",
        "title": "2. Context-Aware 4-Bar Priority"
      }, {
        "desc": "Interactive Leaflet map displaying defect clusters and 200m safety perimeters around schools and hospitals.",
        "title": "3. GIS Hotspot Map & 200m Buffers"
      }, {
        "desc": "Route on-ground repair squads in ~300m clusters with turn-by-turn navigation via Google Maps and OpenStreetMap.",
        "title": "4. Field Patrol Mode & Work Orders"
      }, {
        "desc": "Inspect contractor repairs with interactive drag sliders and AI authenticity misuse guards.",
        "title": "5. Before / After Fix Verification"
      }],
      "officerTourTitle": "Officer Command Desk Walkthrough (5 Steps)",
      "replayCitizenTour": "Replay Citizen Tour",
      "replayOfficerTour": "Replay Officer Tour",
      "stepFinish": "Got it, Finish Tour!",
      "stepNext": "Next Step →",
      "stepPrev": "← Previous",
      "takeTourBtn": "Take the Tour"
    },
    "tracker": {
      "btn": "Track Grievance",
      "lifecycleTitle": "Statutory Redressal Lifecycle Timeline",
      "notFound": "No grievance found with Ticket ID",
      "placeholder": "Enter Ticket ID (e.g. ND-2026-84920)...",
      "stageAssigned": "Work Order Issued",
      "stageProgress": "Field Crew On-Site",
      "stageResolved": "Rectified & Verified",
      "stageSubmitted": "Grievance Logged",
      "stageVerified": "AI Edge Verification",
      "subtitle": "Check real-time statutory resolution progress, crew deployment, and proof of rectification",
      "timelineSub": "(6-Stage MoHUA Lifecycle)",
      "title": "Track Grievance by Ticket ID",
      "searchBtn": "Track Grievance",
      "fullDetailsBtn": "Inspect Full Details →",
      "timelineHeading": "Statutory Redressal Lifecycle Timeline"
    },
    "voiceInput": {
      "btnStart": "Voice Dictation",
      "btnStop": "Stop Recording",
      "listening": "Listening... Speak now",
      "selectLang": "Speech Language:",
      "unsupported": "Speech recognition not supported in this browser. Please type description manually."
    },
    "wards": {
      "Ward 02 (Central Mandi)": "Ward 02 (Central Mandi)",
      "Ward 03 (Civil Lines)": "Ward 03 (Civil Lines)",
      "Ward 04 (Model Town)": "Ward 04 (Model Town)",
      "Ward 06 (Civil Lines)": "Ward 06 (Civil Lines)",
      "Ward 08 (Urban Estate)": "Ward 08 (Urban Estate)",
      "Ward 09 (Bus Stand Complex)": "Ward 09 (Bus Stand Complex)",
      "Ward 11 (Industrial Area)": "Ward 11 (Industrial Area)",
      "Ward 12 (North Corridor / LPU)": "Ward 12 (North Corridor / LPU)"
    },
    "workOrder": {
      "collapseBtn": "▲ Collapse",
      "contractorLabel": "Assigned Contractor / Rapid Squad:",
      "draftBtn": "📝 Draft Official Work Order",
      "estCostLabel": "Estimated Financial Sanction (INR):",
      "estDaysLabel": "Statutory SLA Completion Timeline:",
      "exportBtn": "🖨️ Export PDF Work Order",
      "materialsLabel": "Bill of Quantities (BOQ) & Sanctioned Materials:",
      "orderNo": "Work Order Ref No:",
      "saveBtn": "💾 Approve & Issue Work Order",
      "savedToast": "Municipal Work Order approved and dispatched to contractor!",
      "specialInstructions": "Special Engineering Instructions (Site Safety & Compaction Standards):",
      "statusIssued": "Work Order Issued to Field Contractor",
      "title": "Official Municipal Work Order (MoHUA Form WO-4)"
    },
    "workload": {
      "activeTasks": "Active Work Orders",
      "balanced": "Optimal Load",
      "capacity": "Capacity Utilization",
      "overloaded": "High Load",
      "title": "📊 Crew Workload & Operational Balance"
    }
  },
  "hi": {
    "aiUnderstanding": {
      "confidence": "एआई सटीकता विश्वास",
      "detectedHazardsTitle": "पहचाने गए सार्वजनिक खतरे",
      "hazardDrain": "शहरी जलभराव एवं जलजनित संक्रामक रोगों का खतरा",
      "hazardElectric": "हाई-वोल्टेज करंट लगने और आग लगने का गंभीर खतरा",
      "hazardPothole": "वाहनों के पहियों का टूटना एवं दोपहिया वाहनों के फिसलने का खतरा",
      "hazardToilet": "स्वच्छता विफलता एवं सार्वजनिक स्वास्थ्य के लिए गंभीर खतरा",
      "hazardWaste": "अवारा पशुओं का जमावड़ा एवं पैदल आवागमन में रुकावट",
      "hazardWater": "पेयजल संदूषण एवं 1500 लीटर/मिनट पानी की भारी बर्बादी",
      "predictedCategory": "पहचानी गई श्रेणी",
      "predictedSeverity": "पहचानी गई गंभीरता",
      "summaryTitle": "एआई क्षति सारांश",
      "title": "🧠 लाइव एआई समझ एवं संभावित खतरे का विश्लेषण"
    },
    "beforeAfterSlider": {
      "after": "मरम्मत सुधार (पश्चात)",
      "before": "दर्ज समस्या (पूर्व)",
      "dragTip": "मौके पर किए गए भौतिक सुधार की गुणवत्ता देखने के लिए स्लाइडर को बाएं-दाएं खींचें।",
      "title": "🎚️ मरम्मत पूर्व एवं पश्चात इंटरैक्टिव तुलना स्लाइडर"
    },
    "bulkActions": {
      "assignCrew": "चयनित को क्रू आवंटित करें",
      "barTitle": "सामूहिक कार्रवाई",
      "clearSelection": "चयन रद्द करें",
      "exportCsv": "📥 CSV रिपोर्ट डाउनलोड करें",
      "selected": "शिकायतें चयनित",
      "updateStatus": "स्थिति अपडेट करें"
    },
    "categories": {
      "Drainage": "जल निकासी प्रणाली एवं सीवर",
      "Public Hazards": "पहचाने गए सार्वजनिक खतरे",
      "Public Toilets": "सार्वजनिक शौचालय एवं स्वच्छता",
      "Roads": "सड़कें एवं गड्ढे",
      "Streetlights": "स्ट्रीटलाइट्स एवं बिजली के तार",
      "Waste Management": "अपशिष्ट प्रबंधन एवं कचरा",
      "Water Facilities": "जल सुविधाएं एवं पाइपलाइन"
    },
    "citizenTable": {
      "colAction": "कार्रवाई",
      "colCategory": "क्षेत्र",
      "colId": "टिकट आईडी",
      "colImpact": "सामुदायिक प्रभाव",
      "colLocation": "वार्ड एवं स्थान",
      "colPhoto": "फ़ोटो",
      "colSeverity": "गंभीरता",
      "colStatus": "स्थिति",
      "filterAll": "सभी श्रेणियां",
      "inspect": "विवरण देखें →",
      "meToo": "मुझे भी समस्या है",
      "subtitle": "विभिन्न नगर निगम क्षेत्रों में दर्ज भू-संदर्भित निरीक्षण रिपोर्टों का लाइव प्रवाह",
      "title": "नागरिकों एवं फील्ड कर्मियों द्वारा दर्ज हालिया शिकायतें",
      "vouched": "समर्थन दिया",
      "colTicket": "टिकट आईडी",
      "colSupport": "जन-समर्थन प्रभाव",
      "inspectBtn": "रिकॉर्ड देखें →",
      "searchPlaceholder": "टिकट आईडी, क्षेत्र या शब्द खोजें...",
      "noResults": "चयनित फ़िल्टर के लिए कोई शिकायत नहीं मिली।"
    },
    "civicImpact": {
      "avgTurnaround": "औसत समाधान समय",
      "badgeName": "नागरिक गौरव • स्तर 3",
      "citizensBenefited": "लाभान्वित नागरिक",
      "reported": "दर्ज शिकायतें",
      "resolved": "समाधानित कार्य",
      "subtitle": "आपकी सक्रिय भागीदारी से नगर निगम टीमों को त्वरित मरम्मत में सहायता मिलती है।",
      "title": "🏅 आपका नागरिक प्रभाव सूचकांक"
    },
    "common": {
      "actions": "कार्रवाई",
      "all": "सभी",
      "appName": "नगर दृष्टि",
      "appNameLocalized": "नगर दृष्टि (NagarDrishti)",
      "cancel": "रद्द करें",
      "category": "श्रेणी",
      "charcoalTheme": "चारकोल डार्क",
      "citizenDesk": "नागरिक एवं फील्ड रिपोर्टर पटल",
      "citizenLogin": "नागरिक लॉगिन",
      "close": "बंद करें",
      "copied": "कॉपी हो गया!",
      "copy": "आईडी कॉपी करें",
      "date": "दिनांक",
      "dayAgo": "दिन पहले",
      "daysAgo": "दिन पहले",
      "digitalIndiaPartner": "MoHUA डिजिटल इंडिया",
      "fieldDeskNav": "फील्ड क्रू",
      "filter": "फ़िल्टर",
      "fontSize": "फ़ॉन्ट आकार",
      "govOfIndia": "भारत सरकार",
      "high": "उच्च",
      "highContrast": "उच्च कंट्रास्ट",
      "hours": "घंटे",
      "hrsAgo": "घंटे पहले",
      "inspect": "निरीक्षण करें",
      "location": "स्थान",
      "logout": "लॉगआउट",
      "low": "सामान्य",
      "ministry": "आवासन और शहरी कार्य मंत्रालय (MoHUA)",
      "minsAgo": "मिनट पहले",
      "moderate": "मध्यम",
      "officerDesk": "नगर निगम नियंत्रण एवं निवारण कक्ष",
      "officerLogin": "अधिकारी लॉगिन",
      "portalSub": "राष्ट्रीय स्मार्ट सार्वजनिक अवसंरचना निगरानी एवं निवारण पोर्टल",
      "portalTagline": "स्मार्ट सार्वजनिक अवसंरचना निगरानी एवं निवारण पोर्टल",
      "priority": "प्राथमिकता",
      "rating": "रेटिंग",
      "reopen": "पुनः खोलें",
      "save": "सहेजें",
      "search": "खोजें",
      "status": "स्थिति",
      "submit": "दर्ज करें",
      "time": "समय",
      "tollFree": "टोल-फ्री हेल्पलाइन: 1800-11-2026",
      "trackGrievance": "शिकायत स्थिति",
      "urgent": "अति आवश्यक",
      "verified": "सत्यापित",
      "view": "देखें",
      "ward": "वार्ड"
    },
    "consolidation": {
      "endorsementsLabel": "नागरिक समर्थन संख्या",
      "meTooBtn": "👍 मैं भी इससे प्रभावित हूँ (+1 नागरिक समर्थन)",
      "meTooSuccess": "समर्थन दर्ज किया गया! आपकी पुष्टि टिकट में जोड़ दी गई है",
      "mergedInto": "मुख्य शिकायत में समेकित",
      "mergedNotice": "समेकित शिकायत",
      "nearbyDesc": "समान शिकायतें आपके वार्ड में 200 मीटर के भीतर पहले से दर्ज हैं। अलग टिकट बनाने के बजाय आप इसका समर्थन करके प्राथमिकता बढ़ा सकते हैं।",
      "nearbyTitle": "⚠️ आस-पास समान शिकायत पहचानी गई!",
      "orContinue": "— अथवा यदि आपकी समस्या भिन्न है तो नीचे जारी रखें —",
      "parentStatus": "मुख्य टिकट की वर्तमान स्थिति",
      "submitNewBtn": "नहीं, मेरी समस्या भिन्न है — नई शिकायत दर्ज करें",
      "supportBadge": "समर्थक"
    },
    "contextScoring": {
      "bar1": "1. एआई क्षति टेलीमेट्री",
      "bar2": "2. वास्तविक दुनिया का जोखिम (खतरे एवं संवेदनशील क्षेत्र)",
      "bar3": "3. डुप्लीकेट वृद्धि (सामुदायिक समर्थन)",
      "bar4": "4. एसएलए समयावधि एवं वृद्धि",
      "reasonPrefix": "प्राथमिकता का कारण:",
      "sampleReasons": {
        "hospital": "अति-गंभीर: अस्पताल का रास्ता अवरुद्ध एवं उच्च-वोल्टेज बिजली खतरा",
        "market": "उच्च प्राथमिकता: सब्जी मंडी में भारी पैदल आवागमन एवं 3 डुप्लीकेट रिपोर्ट",
        "school": "उच्च प्राथमिकता: 150 मीटर के भीतर स्कूल एवं 4 नागरिक शिकायतें"
      },
      "subtitle": "गतिशील 4-कारक जोखिम गणना इंजन",
      "title": "संदर्भ-आधारित प्राथमिकता विश्लेषण"
    },
    "crews": {
      "Grid Line Maintenance Unit 1": "ग्रिड लाइन मरम्मत इकाई 1",
      "Hydraulic Compactor Team 8": "सॉलिड वेस्ट कंपैक्टर टीम 8",
      "Hydraulic Emergency Crew B": "हाइड्रोलिक इमरजेंसी दल बी",
      "Jalandhar Highway Squad 3": "जालंधर हाईवे स्क्वाड 3",
      "Sanitation Maintenance Group C": "स्वच्छता अनुरक्षण समूह सी",
      "Super-Sucker Vac Unit 4": "सुपर-सकर जेटिंग यूनिट 4",
      "Zonal Footpath Squad": "ज़ोनल फुटपाथ मरम्मत दस्ता",
      "Zonal Rapid Action Squad": "त्वरित कार्य दल (रैपिड एक्शन)"
    },
    "dashboard": {
      "colAction": "कार्रवाई",
      "colCrew": "नियुक्त कार्यदल",
      "colImpact": "सामुदायिक प्रभाव",
      "colLocation": "वार्ड एवं स्थान",
      "colPhoto": "दोष फ़ोटो",
      "colScore": "एआई प्राथमिकता स्कोर",
      "colSla": "समय सीमा (SLA)",
      "colStatus": "स्थिति",
      "colTicket": "टिकट एवं क्षेत्र",
      "filterCat": "सभी क्षेत्र",
      "filterSev": "सभी गंभीरता स्तर",
      "filterStatus": "सभी स्थितियां",
      "filterWard": "सभी वार्ड",
      "imminentBreach": "🚨 समय सीमा उल्लंघन निकट",
      "inspectBtn": "निरीक्षण →",
      "kpiActive": "कुल सक्रिय शिकायतें",
      "kpiActiveSub": "14 नगर निगम वार्ड",
      "kpiCrews": "सक्रिय फील्ड टीमें",
      "kpiCrewsSub": "मौके पर तैनात",
      "kpiCritical": "अति गंभीर प्राथमिकता अलर्ट",
      "kpiCriticalSub": "🚨 समय सीमा < 12 घंटे",
      "kpiQuality": "नागरिक गुणवत्ता सूचकांक",
      "kpiQualitySub": "⭐ 4.8 / 5.0 रेटिंग",
      "kpiResolved": "आज समाधानित एवं सत्यापित",
      "kpiResolvedSub": "100% फ़ोटो प्रमाण",
      "kpiSla": "औसत समाधान समय",
      "kpiSlaSub": "⚡ सामान्य से 23% तेज़",
      "noResults": "चयनित फ़िल्टर के लिए कोई शिकायत नहीं मिली।",
      "officerBadgeSub": "ज़ोनल अधिशासी अभियंताओं एवं ठेकेदारों हेतु आधिकारिक पोर्टल • जालंधर स्मार्ट सिटी ग्रिड",
      "officerBadgeTitle": "नगर निगम प्राधिकरण कमान एवं रखरखाव कंसोल",
      "rankHigh": "⚡ #%d उच्च",
      "rankModerate": "⚠️ #%d मध्यम",
      "rankStandard": "#%d सामान्य",
      "rankUrgent": "🔥 #%d अति गंभीर",
      "searchPlaceholder": "टिकट आईडी, स्थान या कीवर्ड से खोजें...",
      "spectrumDrainage": "बरसाती नाले",
      "spectrumLights": "मार्ग प्रकाश ग्रिड",
      "spectrumRoads": "सड़कें एवं गड्ढे",
      "spectrumTitle": "शहरी अवसंरचना स्वास्थ्य स्पेक्ट्रम:",
      "spectrumWaste": "ठोस अपशिष्ट",
      "spectrumWater": "मुख्य पेयजल आपूर्ति",
      "tabInsights": "कार्यकारी एआई विश्लेषण",
      "tabMap": "जीआईएस एवं खतरा हीटमैप",
      "tabQueue": "प्राथमिकता क्रमबद्ध कतार",
      "triageActiveBadge": "एआई स्वचालित निवारण इंजन सक्रिय",
      "whyPriority": "यह प्राथमिकता क्यों? ℹ️",
      "kpiOpen": "खुली शिकायतें",
      "kpiSlaAlert": "एसएलए अलर्ट",
      "btnWhyPriority": "यह प्राथमिकता क्यों?"
    },
    "explainability": {
      "cvConfidence": "कंप्यूटर विज़न सटीकता",
      "decisionTitle": "एआई निर्णय सारांश (प्राकृतिक भाषा):",
      "f1Title": "1. संरचनात्मक क्षति एवं दोष गंभीरता (40% भार)",
      "f2Title": "2. जन सुरक्षा जोखिम एवं यातायात घनत्व (25% भार)",
      "f3Title": "3. सामुदायिक समर्थन ('मी टू' नागरिक गिनती) (15% भार)",
      "f4Title": "4. वैधानिक एसएलए समय सीमा जोखिम (10% भार)",
      "f5Title": "5. आवश्यक शहरी बुनियादी ढांचा महत्ता (10% भार)",
      "formulaSub": "स्कोर भौतिक क्षति के आकार, जन-आवागमन एवं कानूनी समय-सीमा के आधार पर निर्धारित",
      "formulaTitle": "घटक कारक विभाजन सूत्र (कुल भार = 100%)",
      "rankLabel": "कतार रैंक",
      "subtitle": "गणितीय कारक विभाजन सूत्र (MoHUA स्मार्ट ट्राइएज मानक)",
      "title": "एआई प्राथमिकता स्कोर स्पष्टीकरण एवं गणितीय कारक मैट्रिक्स",
      "totalScoreLabel": "एआई प्राथमिकता स्कोर",
      "urgencyTier": "उच्च तात्कालिकता स्तर"
    },
    "feedback": {
      "categories": {
        "Bug": "तकनीकी त्रुटि / बग",
        "Complaint about a report": "मौजूदा रिपोर्ट के संबंध में शिकायत",
        "Other": "अन्य नागरिक पूछताछ",
        "Suggestion": "सुझाव या सुधार"
      },
      "categoryLabel": "प्रतिक्रिया की श्रेणी",
      "closeBtn": "बंद करें",
      "contactEmailLabel": "आधिकारिक MoHUA नोडल सहायता ईमेल:",
      "emailLabel": "आपका ईमेल पता (वैकल्पिक)",
      "messageLabel": "संदेश / विस्तृत प्रतिक्रिया (10 - 1000 वर्ण)",
      "messagePlaceholder": "अपना अनुभव, तकनीकी समस्या या सुझाव विस्तार से लिखें...",
      "nameLabel": "आपका पूरा नाम (वैकल्पिक)",
      "navTab": "प्रतिक्रिया",
      "submitBtn": "आधिकारिक प्रतिक्रिया दर्ज करें",
      "subtitle": "आवासन और शहरी कार्य मंत्रालय (MoHUA) को प्रत्यक्ष प्रतिक्रिया भेजें",
      "successMsg": "आपके सुझाव के लिए धन्यवाद। आपका संदर्भ टिकट आईडी है:",
      "successTitle": "प्रतिक्रिया सफलतापूर्वक दर्ज की गई",
      "title": "नागरिक शिकायत एवं पोर्टल प्रतिक्रिया",
      "tollFreeLabel": "टोल-फ्री राष्ट्रीय हेल्पलाइन: 1800-11-2026"
    },
    "fieldDesk": {
      "assignedToYou": "आपकी टीम को आवंटित",
      "dutyHeading": "फील्ड कार्रवाई हेतु आवंटित कार्य आदेश",
      "markDoneBtn": "✓ कार्य पूर्णता प्रमाण जमा करें",
      "navToSite": "🗺️ मौके का मार्ग देखें (नेविगेशन)",
      "noAssignedTasks": "इस यूनिट को कोई लंबित कार्य आदेश आवंटित नहीं है। इस क्षेत्र की सभी अवसंरचना चालू है!",
      "slaAlert": "समय-सीमा समाप्त होने वाली है",
      "subtitle": "मौके पर तैनात नगर निगम टीमों और मरम्मत ठेकेदारों के लिए समर्पित कार्य सूची।",
      "title": "👷 फील्ड क्रू त्वरित कार्रवाई पटल",
      "uploadRepairPhoto": "📸 मरम्मत फोटो अपलोड करें"
    },
    "filterChips": {
      "all": "सभी शिकायतें",
      "consolidated": "🔗 समेकित शिकायतें",
      "critical": "🚨 अति गंभीर",
      "highSupport": "👥 उच्च समर्थन (>15)",
      "resolved": "✅ समाधानित एवं सत्यापित",
      "slaBreach": "⏳ समय-सीमा < 12 घंटे"
    },
    "fixVerification": {
      "acceptedDesc": "नागरिक ऑडिट द्वारा मौके पर संतोषजनक भौतिक सुधार की पुष्टि की गई (रेटिंग: 5.0/5.0)।",
      "acceptedTitle": "✓ नागरिकों द्वारा कार्य स्वीकृत एवं सत्यापित",
      "after": "ठेकेदार द्वारा किया गया सुधार (पश्चात)",
      "before": "दर्ज की गई समस्या (पूर्व)",
      "beforeAfter": "मरम्मत पूर्व एवं पश्चात फोटो तुलना",
      "confirmBtn": "✓ सुधार की पुष्टि करें एवं रेटिंग दें",
      "confirmPrompt": "क्या आप मौके पर किए गए भौतिक सुधार से संतुष्ट हैं?",
      "confirmSuccess": "समाधान सत्यापित एवं स्वीकृत। नागरिक ऑडिट में भाग लेने के लिए धन्यवाद!",
      "rejectedDesc": "नागरिक ने अपर्याप्त कार्य और अनसुलझे खतरे की सूचना दी। दंडात्मक निरीक्षण हेतु अग्रेषित।",
      "rejectedTitle": "⚠️ नागरिक द्वारा कार्य अस्वीकृत — अधीक्षण अभियंता को अग्रेषित",
      "reopenBtn": "⚠️ शिकायत पुनः खोलें (असंतोषजनक कार्य)",
      "reopenSuccess": "शिकायत पुनः खोली गई और अधीक्षण अभियंता को अग्रेषित की गई।",
      "simulateFixBtn": "⚡ फील्ड टीम मरम्मत फोटो अपलोड सिमुलेशन",
      "title": "📸 ठेकेदार कार्य सत्यापन एवं सामाजिक ऑडिट",
      "uploadProofDesc": "शिकायत को 'समाधानित' चिह्नित करने के लिए टाइमस्टैम्प सहित जियो-टैग्ड फोटो अनिवार्य है।",
      "uploadProofTitle": "कार्य पूर्णता फोटो अपलोड करें (फील्ड क्रू / ठेकेदार)"
    },
    "footer": {
      "attribution": "© 2026 आवासन और शहरी कार्य मंत्रालय (MoHUA), भारत सरकार। Tech4Society 2026 (NagarDrishti) के लिए डिज़ाइन किया गया।",
      "categoriesHeading": "नागरिक अवसंरचना क्षेत्र",
      "digitalIndia": "डिजिटल इंडिया पहल • राष्ट्रीय शहरी नवाचार ढांचा (NUIS)",
      "disclaimer": "Tech4Society 2026 (स्मार्ट सार्वजनिक अवसंरचना निगरानी) के लिए आधिकारिक प्रोटोटाइप। सभी डेटा प्रदर्शन उद्देश्यों के लिए है।",
      "helplineHeading": "राष्ट्रीय नगर पालिका हेल्पलाइन",
      "helplineSub": "24x7 नागरिक कॉल सेंटर एवं आपातकालीन नियंत्रण कक्ष",
      "lastUpdated": "पोर्टल अंतिम अद्यतन:",
      "linkCharter": "MoHUA मानक संचालन प्रक्रिया",
      "linkGuidelines": "नागरिक सेवा चार्टर",
      "linkPrivacy": "डेटा सुरक्षा एवं गोपनीयता नीति",
      "linkTrack": "शिकायत स्थिति ट्रैक करें",
      "nic": "राष्ट्रीय सूचना विज्ञान केंद्र (NIC) एवं आवासन और शहरी कार्य मंत्रालय द्वारा विकसित",
      "portalDesc": "आवासन और शहरी कार्य मंत्रालय (MoHUA) के लिए एज एआई, रियल-टाइम कंप्यूटर विज़न और जीआईएस निवारण द्वारा संचालित राष्ट्रीय स्मार्ट सार्वजनिक अवसंरचना निगरानी पोर्टल।",
      "quickLinksHeading": "त्वरित सरकारी लिंक"
    },
    "hero": {
      "badge": "सक्रिय राष्ट्रीय नागरिक मिशन • स्वच्छ भारत एवं स्मार्ट सिटीज 2.0",
      "reportBtn": "अवसंरचना समस्या दर्ज करें",
      "statsActive": "सक्रिय कार्य आदेश",
      "statsActiveSub": "14 नगर पालिका वार्ड",
      "statsQuality": "नागरिक संतुष्टि",
      "statsQualitySub": "⭐ 4.8 / 5.0 रेटिंग",
      "statsResolved": "इस सप्ताह समाधानित",
      "statsResolvedSub": "✓ 100% सत्यापित",
      "statsSla": "औसत समाधान समय",
      "statsSlaSub": "⚡ MoHUA SLA मानक",
      "subtitle": "सड़क के गड्ढों, खराब स्ट्रीटलाइट्स, सीवर ओवरफ्लो और सफाई की समस्याओं की तुरंत रिपोर्ट करें। हमारा कंप्यूटर विज़न मॉडल गंभीरता का आकलन करता है, जीआईएस हॉटस्पॉट मैप करता है और संबंधित टीमों को तुरंत भेजता है।",
      "title": "एआई-सक्षम नागरिक अवसंरचना पहचान एवं त्वरित निवारण",
      "trackBtn": "शिकायत आईडी से खोजें",
      "officialBadge": "सक्रिय राष्ट्रीय नागरिक मिशन • स्वच्छ भारत एवं स्मार्ट सिटी 2.0"
    },
    "insights": {
      "alert1Sub": "जालंधर-फगवाड़ा राष्ट्रीय राजमार्ग पर 1.8 किमी के दायरे में सड़क और लाइट के दोषों का उच्च घनत्व पाया गया।",
      "alert1Title": "स्थानिक दोष क्लस्टर अलर्ट: जीटी रोड कॉरिडोर",
      "alert2Sub": "मौसम टेलीमेट्री अगले 24 घंटों में 45 मिमी वर्षा का संकेत देती है। वार्ड 06 में गाद के कारण 88% गंभीर जलभराव का जोखिम।",
      "alert2Title": "पूर्वानुमानित विफलता चेतावनी: वार्ड 06 बरसाती नाला",
      "alert3Sub": "वार्ड 08 में बिजली के 3 दोषों को एक साथ ठीक करने से ग्रिड टीम का 42 मिनट का समय बचेगा।",
      "alert3Title": "मार्ग सह-प्रेषण अनुकूलन",
      "deptPower": "मार्ग प्रकाश एवं विद्युत शाखा",
      "deptPwd": "लोक निर्माण विभाग (सड़कें)",
      "deptSanitation": "नगर निगम स्वच्छता निदेशालय",
      "deptWater": "जल आपूर्ति एवं सीवरेज बोर्ड",
      "scorecardTitle": "क्षेत्रीय निदेशालय एसएलए प्रदर्शन एवं नागरिक संतुष्टि स्कोरकार्ड",
      "subtitle": "स्वचालित कॉरिडोर क्लस्टरिंग, मौसम जोखिम पूर्वानुमान और मार्ग अनुकूलन",
      "title": "कार्यकारी एआई विश्लेषण एवं पूर्वानुमानात्मक शहरी टेलीमेट्री",
      "barTitle": "कार्यकारी एआई अंतर्दृष्टि और कॉरिडोर पूर्वानुमान"
    },
    "introModal": {
      "continueGuest": "अतिथि नागरिक के रूप में जारी रखें (पोर्टल देखें)",
      "f1Desc": "मोबाइल पर ही तत्काल अवसंरचना क्षति वर्गीकरण, सटीकता रेटिंग और बहु-खतरा पहचान।",
      "f1Title": "एआई एज दृष्टि",
      "f2Desc": "भौतिक क्षति, जन सुरक्षा, नागरिक समर्थन और समय-सीमा पर आधारित पारदर्शी 5-घटक स्कोर।",
      "f2Title": "प्राथमिकता इंजन",
      "f3Desc": "आस-पास की समान शिकायतों की पहचान एवं 'मैं भी' समर्थन देकर नगरपालिका कतार में दोहराव रोकें।",
      "f3Title": "स्मार्ट समेकन",
      "f4Desc": "ठेकेदार द्वारा अनिवार्य पूर्व/पश्चात फोटो साक्ष्य एवं नागरिकों द्वारा समाधान स्वीकृति या पुनः खोलने की सुविधा।",
      "f4Title": "सामाजिक ऑडिट एवं सत्यापन",
      "govHeading": "आवासन और शहरी कार्य मंत्रालय (MoHUA) • भारत सरकार",
      "hackathonTag": "Tech4Society 2026 • समस्या विवरण: NagarDrishti",
      "loginMobileLabel": "मोबाइल नंबर / आधार वर्चुअल आईडी",
      "loginMobilePlaceholder": "10 अंकों का मोबाइल नंबर या आधार VID दर्ज करें",
      "loginOfficerLabel": "सरकारी कर्मचारी आईडी / परिचय SSO",
      "loginOfficerPlaceholder": "उदा. NIC-MOHUA-84920",
      "otpBtn": "सुरक्षित ओटीपी जनरेट करें एवं प्रवेश करें",
      "portalMission": "एक अत्याधुनिक एआई-संचालित नगरपालिका खुफिया मंच जो नागरिकों को तत्काल एज विज़न पहचान के साथ समस्याओं की रिपोर्ट करने और अधिकारियों को पारदर्शी प्राथमिकता इंजन द्वारा रखरखाव शेड्यूल करने में सक्षम बनाता है।",
      "portalSubtitle": "स्मार्ट सार्वजनिक अवसंरचना निगरानी एवं निवारण प्रणाली",
      "quickDemoCitizen": "⚡ डेमो नागरिक के रूप में त्वरित लॉगिन (अमित शर्मा, वार्ड 7)",
      "quickDemoCrew": "⚡ फील्ड टीम के रूप में लॉगिन (सुरेश कुमार, रैपिड स्क्वाड 3)",
      "quickDemoOfficer": "⚡ अधिशासी अभियंता के रूप में लॉगिन (इंजी. राजेश वर्मा, PWD)",
      "selectLangTitle": "पोर्टल भाषा चुनें / Select Language / ਭਾਸ਼ਾ ਚੁਣੋ:",
      "tabCitizen": "नागरिक लॉगिन",
      "tabOfficer": "नगर निगम अधिकारी / इंजीनियर",
      "welcomeTitle": "नगर दृष्टि (NagarDrishti) में आपका स्वागत है"
    },
    "map": {
      "heatmapMode": "🔥 खतरा हीटमैप",
      "heatmapTitle": "खतरा घनत्व हीटमैप",
      "inspectCluster": "क्लस्टर रिकॉर्ड देखें →",
      "inspectWorkOrder": "कार्य आदेश देखें →",
      "lowCluster": "कम जोखिम (<65)",
      "moderateCluster": "मध्यम जोखिम (65–85)",
      "panBengaluru": "💻 बेंगलुरु",
      "panDelhi": "🏢 दिल्ली एनसीआर",
      "panIndia": "🇮🇳 भारत अवलोकन",
      "panKolkata": "🏛️ कोलकाता",
      "panLpu": "📍 एलपीयू जीटी रोड",
      "panMumbai": "🏙️ मुंबई",
      "pinsMode": "📍 स्थान पिन",
      "pinsTitle": "क्लस्टर पिन मानचित्र",
      "quickJumpsTitle": "प्रमुख भारतीय क्षेत्रों पर तुरंत जाएं:",
      "severeCluster": "अति गंभीर क्लस्टर (>85 प्राथमिकता)",
      "spectrumTitle": "स्थानिक खतरा तीव्रता स्पेक्ट्रम:",
      "subtitle": "जालंधर, फगवाड़ा एवं एलपीयू हाईवे कॉरिडोर पर वास्तविक समय स्थानिक वितरण",
      "title": "जीआईएस शहरी अवसंरचना"
    },
    "misuse": {
      "badgeTitle": "सत्यनिष्ठा एवं दुरुपयोग सुरक्षा",
      "confirmBtn": "✓ प्रामाणिकता की पुष्टि करें",
      "confirmedToast": "नागरिक रिपोर्ट प्रामाणिकता सत्यापित की गई।",
      "filterMisuse": "⚠️ दुरुपयोग समीक्षा कतार",
      "flagBtn": "⚠️ दुरुपयोग ऑडिट हेतु चिह्नित करें",
      "flaggedText": "⚠️ दुरुपयोग एवं ऑडिट समीक्षा हेतु चिह्नित",
      "flaggedToast": "मामला नगर पालिका ऑडिट समीक्षा हेतु चिह्नित किया गया।",
      "scoreLabel": "प्रामाणिकता स्कोर:",
      "scoreSuffix": "प्रामाणिकता",
      "verifiedText": "✅ सत्यापित वास्तविक नागरिक रिपोर्ट"
    },
    "officerAiSearch": {
      "aiSummaryTitle": "🧠 MoHUA एआई प्राकृतिक भाषा निष्कर्ष:",
      "askAiBtn": "✨ एआई से पूछें",
      "badge": "एआई सहायक",
      "clearQuery": "फ़िल्टर साफ़ करें",
      "placeholder": "सहज भाषा में खोजें (उदा. 'वार्ड 12 में गंभीर गड्ढे', 'LPU के पास जलभराव', '12 घंटे से कम समय वाले मामले')...",
      "queryTag1": "🔥 गंभीर गड्ढे (वार्ड 12)",
      "queryTag2": "⏳ समय-सीमा उल्लंघन < 12h",
      "queryTag3": "👥 भारी नागरिक समर्थन",
      "queryTag4": "🌊 सीवर एवं जल निकासी",
      "queryTag5": "🗑️ कचरा संवेदनशील क्षेत्र",
      "quickQueries": "त्वरित प्रश्न:",
      "resultsFound": "एआई फ़िल्टर से मेल खाती शिकायतें",
      "subtitle": "शिकायतों, हॉटस्पॉट और समय-सीमा में सहज भाषा खोज",
      "title": "MoHUA नगरपालिका एआई सह-पायलट एवं प्रश्न ग्रिड",
      "btnSearch": "एआई से पूछें",
      "resultBadge": "एआई विश्लेषण एवं फ़िल्टर लागू"
    },
    "patrolMode": {
      "completedBadge": "पड़ाव सत्यापित एवं पूर्ण",
      "crewRecommended": "अनुशंसित कार्य दस्ता:",
      "exitPatrol": "गश्त मोड से बाहर निकलें",
      "markComplete": "मरम्मत सत्यापित कर पूर्ण करें",
      "navGoogle": "Google Maps द्वारा नेविगेट करें ↗",
      "navOsm": "OpenStreetMap में खोलें ↗",
      "navTab": "क्षेत्रीय गश्त मोड",
      "offlineNotice": "📡 ऑफलाइन सिंक सक्रिय: डेटा स्थानीय रूप से सुरक्षित है और इंटरनेट जुड़ने पर सिंक हो जाएगा।",
      "resolutionNotes": "कार्य समाधान विवरण",
      "startPatrol": "गश्त मार्ग शुरू करें",
      "stop": "पड़ाव",
      "stopsCount": "निरीक्षण पड़ाव",
      "subtitle": "ऑन-ग्राउंड मरम्मत दस्तों हेतु अनुकूलित कार्य मार्ग एवं नेविगेशन",
      "title": "फील्ड स्क्वाड गश्त मार्ग (~300 मीटर क्लस्टर)",
      "uploadAfter": "मरम्मत के बाद की फोटो अपलोड करें"
    },
    "qrTags": {
      "printBtn": "संपत्ति क्यूआर टैग प्रिंट करें (A4)",
      "printInstructions": "इन क्यूआर टैग को प्रिंट कर भौतिक नागरिक परिसंपत्तियों पर चिपकाएं। नागरिक इसे स्कैन कर तुरंत पूर्व-भरे फॉर्म से शिकायत दर्ज कर सकते हैं।",
      "printNow": "🖨️ सभी टैग प्रिंट करें (A4)",
      "printTitle": "MoHUA अवसंरचना संपत्ति क्यूआर टैग (प्रिंट योग्य A4 शीट)",
      "scanBtn": "संपत्ति क्यूआर स्कैन करें",
      "scanSubtitle": "खंभे, कूड़ेदान या सीवर पर लगे भौतिक क्यूआर टैग पर कैमरा केंद्रित करें",
      "scanTitle": "अवसंरचना संपत्ति क्यूआर टैग स्कैन करें",
      "tagVerified": "सत्यापित संपत्ति क्यूआर टैग:"
    },
    "rateFix": {
      "alreadyRated": "नागरिक रेटिंग दर्ज",
      "feedbackPlaceholder": "मरम्मत की गुणवत्ता पर प्रतिक्रिया दें (उदा. सड़क की सतह, मलबा हटाया गया, मजबूती)...",
      "ratingBadge": "नागरिक संतुष्टि",
      "ratingSuccess": "धन्यवाद! आपकी रेटिंग और सामाजिक ऑडिट प्रतिक्रिया दर्ज कर ली गई है।",
      "star1": "बहुत खराब",
      "star2": "खराब",
      "star3": "औसत",
      "star4": "अच्छा",
      "star5": "उत्कृष्ट",
      "starsPrompt": "साइट पर इस भौतिक मरम्मत कार्य से आप कितने संतुष्ट हैं?",
      "submitRatingBtn": "नागरिक रेटिंग और प्रतिक्रिया दर्ज करें",
      "title": "मरम्मत और सेवा गुणवत्ता का मूल्यांकन करें"
    },
    "reportModal": {
      "aiAutoAnalyzed": "तस्वीर एवं विवरण के आधार पर स्वचालित विश्लेषण",
      "aiCardTitle": "एआई कंप्यूटर विज़न क्षति मूल्यांकन",
      "aiCategory": "पहचानी गई श्रेणी",
      "aiConfidence": "एआई विश्वसनीयता",
      "aiConfirmAdjust": "यदि आवश्यक हो तो एआई वर्गीकरण की समीक्षा या बदलाव करें:",
      "aiSeverity": "अनुमानित गंभीरता",
      "areaDetected": "पहचाना गया क्षेत्र",
      "autoGpsBtn": "वर्तमान GPS का पता लगाएं",
      "categorySelectionLabel": "अवसंरचना श्रेणी चुनें:",
      "categorySelectionSub": "श्रेणी चुनें या विवरण/फोटो से एआई द्वारा स्वतः पहचान कराएं",
      "citizenType": "नागरिक / स्थानीय निवासी",
      "clearDraft": "ड्राफ्ट साफ़ करें",
      "compressSuccess": "फोटो सफलतापूर्वक अनुकूलित (JPEG 0.8)",
      "copyIdBtn": "आईडी कॉपी करें",
      "descLabel": "फील्ड नोट्स / विस्तृत विवरण:",
      "descPlaceholder": "दोष का आकार (गहराई/लंबाई मीटर या सेमी में), सुरक्षा जोखिम और प्रभाव का विवरण दें...",
      "detailsTitle": "समस्या का शीर्षक एवं विस्तृत विवरण",
      "draftRestored": "असुरक्षित ड्राफ्ट रिपोर्ट पुनर्स्थापित की गई",
      "draftSaved": "ड्राफ्ट स्वचालित रूप से स्थानीय रूप से सुरक्षित",
      "dragPinTip": "सटीक स्थान चिह्नित करने के लिए पिन खींचें या मानचित्र पर क्लिक करें",
      "fieldStaffType": "नगर निगम फील्ड निरीक्षक",
      "hazardBioWaste": "सड़ता कचरा / बीमारी फैलने का खतरा",
      "hazardCaveIn": "गहरा गड्ढा / धंसी हुई सड़क (>15 सेमी गहराई)",
      "hazardCollapse": "ढांचागत चिनाई / दीवार ढहने का खतरा",
      "hazardContam": "पीने के पानी की पाइपलाइन में संदूषण",
      "hazardShock": "खुला बिजली का तार / करंट का खतरा",
      "hazardWaterlog": "सीवर ओवरफ्लो / गंदा पानी भराव",
      "hazardsChecklistLabel": "पहचाने गए सार्वजनिक खतरे एवं भौतिक प्रभाव चिन्हित करें:",
      "issueTitleLabel": "समस्या का शीर्षक:",
      "issueTitlePlaceholder": "उदा. सड़क पर गहरा गड्ढा जिससे यातायात बाधित हो रहा है",
      "landmarkLabel": "सड़क का नाम / निकटतम लैंडमार्क:",
      "landmarkPlaceholder": "उदा. मुख्य डाकघर के पास, मॉडल टाउन कमर्शियल मार्केट",
      "latLngLabel": "अक्षांश / देशांतर निर्देशांक:",
      "locationTitle": "भू-टैग किया गया घटना स्थल",
      "photosCount": "फ़ोटो संलग्न",
      "photosDrop": "फ़ोटो यहाँ खींच कर लाएं या ब्राउज़ करने के लिए क्लिक करें",
      "photosNote": "JPG, PNG, WEBP समर्थित (अधिकतम 5MB)। बहु-फ़ोटो अपलोड समर्थित।",
      "photosTitle": "दोष की तस्वीरें (एक या अधिक अपलोड करें)",
      "presetsLabel": "त्वरित समस्या विकल्प:",
      "removePhoto": "हटाएं",
      "reporterNameLabel": "शिकायतकर्ता का नाम (वैकल्पिक):",
      "reporterNamePlaceholder": "उदा. राजेश शर्मा",
      "reporterTypeLabel": "शिकायतकर्ता प्रकार:",
      "sampleLights": "स्पार्किंग स्ट्रीटलाइट तार",
      "samplePhotosLabel": "या डेमो हेतु नमूना दोष चुनें:",
      "sampleRoads": "सड़क का गहरा गड्ढा",
      "sampleWater": "मुख्य पाइपलाइन लीकेज",
      "selectAll": "सभी लागू विकल्प चुनें",
      "stepAi": "चरण 2/3: एज एआई विज़न और श्रेणी विश्लेषण चालू है",
      "stepCompress": "चरण 1/3: फोटो संपीड़ित एवं अनुकूलित की जा रही है (1600px)",
      "stepSpatial": "चरण 3/3: भू-स्थानिक 30 मीटर निकटता और वार्ड मैपिंग",
      "submitBtn": "अधिकारिक शिकायत दर्ज करें",
      "subtitle": "दोष की तस्वीरें अपलोड करें, निर्देशांक स्वतः प्राप्त करें, और प्रेषण से पहले एआई विश्लेषण देखें",
      "successTitle": "शिकायत सफलतापूर्वक दर्ज की गई!",
      "title": "नागरिक एवं फील्ड अवसंरचना शिकायत पंजीकरण",
      "trackNowBtn": "अभी स्थिति देखें",
      "trackingIdNote": "आपकी शिकायत आधिकारिक ट्रैकिंग आईडी के साथ कमांड ग्रिड में पंजीकृत हो गई है:",
      "voiceBtn": "आवाज़ से लिखें",
      "voiceListening": "सुन रहे हैं... हिंदी, अंग्रेजी या पंजाबी में बोलें",
      "wardLabel": "नगर निगम वार्ड / ज़ोन:"
    },
    "rootCause": {
      "clusterWeight": "150 मीटर के दायरे में परस्पर जुड़े दोष:",
      "diagnosisTitle": "अंतर्निहित ढांचागत विफलता निदान:",
      "hotspotsLinked": "3 हॉटस्पॉट जुड़े हुए हैं",
      "remedyTitle": "प्रणालीगत इंजीनियरिंग समाधान (पुनरावृत्ति रोकथाम):",
      "subtitle": "आस-पास के नगर पालिका दोष क्लस्टरों में भूमिगत विफलता सहसंबंध",
      "title": "🔬 स्थानिक क्लस्टर एवं मूल-कारण विश्लेषण"
    },
    "sectors": {
      "pendingBadge": "लंबित कार्य आदेश",
      "subtitle": "भू-संदर्भित निरीक्षण रिपोर्ट दर्ज करने हेतु श्रेणी का चयन करें",
      "title": "नागरिक अवसंरचना सेवा क्षेत्र",
      "tapTip": "नीचे शिकायतें फ़िल्टर करने के लिए किसी भी श्रेणी पर टैप करें"
    },
    "sensitiveZones": {
      "title": "संवेदनशील नागरिक क्षेत्र (200 मीटर बफर)",
      "toggleHide": "संवेदनशील क्षेत्र छिपाएं",
      "toggleShow": "संवेदनशील क्षेत्र दिखाएं (200 मी)",
      "types": {
        "clinic": "प्राथमिक स्वास्थ्य केंद्र / औषधालय",
        "college": "महाविद्यालय / विश्वविद्यालय",
        "hospital": "अस्पताल / आपातकालीन चिकित्सा",
        "school": "विद्यालय / शिक्षण संस्थान"
      },
      "warningNear": "⚠️ उच्च-संवेदनशील क्षेत्र का पता चला: {name} ({type}) के 200 मीटर के भीतर। प्राथमिकता स्वतः बढ़ाई गई।"
    },
    "severities": {
      "Critical": "अति गंभीर",
      "High": "उच्च",
      "Low": "सामान्य",
      "Medium": "मध्यम"
    },
    "severityTiers": {
      "critical": {
        "color": "#DC2626",
        "name": "अति-गंभीर (Critical)",
        "nextStep": "24 घंटे के आपातकालीन एसएलए के तहत कार्य दस्ता रवाना।",
        "shape": "अष्टकोण / हीरा (!)",
        "shortAction": "आपातकालीन 24 घंटे",
        "sla": "तुरंत दस्ता रवाना करें। एसएलए 24 घंटे।"
      },
      "high": {
        "color": "#EA580C",
        "name": "उच्च (High)",
        "nextStep": "समान दिन प्राथमिकता। 6 घंटे बाद कतार में स्वतः ऊपर।",
        "shape": "वर्ग (▲)",
        "shortAction": "समान दिन (स्वतः वृद्धि)",
        "sla": "उसी दिन मरम्मत। एसएलए 24 घंटे। 6 घंटे बाद स्वतः प्राथमिकता वृद्धि।"
      },
      "legendTitle": "मानचित्र गंभीरता स्तर एवं एसएलए",
      "low": {
        "color": "#0D9488",
        "name": "सामान्य (Low)",
        "nextStep": "नियमित नगरपालिका रखरखाव चक्र में निर्धारित।",
        "shape": "षट्कोण (▼)",
        "shortAction": "नियमित 14 दिन",
        "sla": "नियमित समय-सारणी। एसएलए 14 दिन।"
      },
      "medium": {
        "color": "#D97706",
        "name": "मध्यम (Medium)",
        "nextStep": "मोबाइल दस्ते के क्षेत्रीय गश्त कार्यक्रम में शामिल (7 दिन)।",
        "shape": "वृत्त (●)",
        "shortAction": "समूह गश्त 7 दिन",
        "sla": "क्षेत्रीय दस्ते के साथ समूह मरम्मत। एसएलए 7 दिन।"
      },
      "title": "गंभीरता एवं प्रतिक्रिया स्तर"
    },
    "shareAction": {
      "copiedToast": "ट्रैकिंग लिंक क्लिपबोर्ड में कॉपी हो गया!",
      "copyLinkBtn": "ट्रैकिंग लिंक कॉपी करें",
      "shareBtn": "📤 शिकायत साझा करें",
      "whatsappBtn": "व्हाट्सएप पर साझा करें"
    },
    "sortOptions": {
      "label": "क्रमबद्ध करें",
      "mostSupported": "नागरिक समर्थन (अधिकतम समर्थक)",
      "newest": "रिपोर्ट समय (नवीनतम पहले)",
      "oldest": "रिपोर्ट समय (पुरातन पहले)",
      "priority": "एआई प्राथमिकता स्कोर (सर्वोच्च पहले)",
      "slaLeft": "शेष समय-सीमा (अति गंभीर पहले)"
    },
    "statuses": {
      "Assigned": "कार्यदल को सौंपा गया",
      "In Progress": "कार्य प्रगति पर",
      "Pending": "निरीक्षण प्रतीक्षित",
      "Resolved": "समाधानित",
      "Submitted": "दर्ज किया गया",
      "Verified": "एआई द्वारा सत्यापित"
    },
    "stepper": {
      "stage1": "दर्ज हुई",
      "stage2": "एआई सत्यापित",
      "stage3": "दल आवंटित",
      "stage4": "कार्य प्रगति पर",
      "stage5": "समाधानित",
      "stage6": "नागरिक संतुष्ट बंद"
    },
    "threePanel": {
      "emptyDetail": "विस्तृत विश्लेषण, एआई स्कोर और सत्यापन नियंत्रण देखने के लिए प्राथमिकता सूची से टिकट चुनें या नक्शे पर क्लिक करें।",
      "panelDetail": "शिकायत विश्लेषण एवं कार्रवाई पटल",
      "panelMap": "जीआईएस हॉटस्पॉट एवं हीटमैप नक्शा",
      "panelQueue": "प्राथमिकता क्रमबद्ध सूची",
      "tabDetail": "3. कार्रवाई पटल",
      "tabMap": "2. जीआईएस नक्शा",
      "tabQueue": "1. प्राथमिकता सूची",
      "filterQueuePlaceholder": "आईडी, वार्ड, शीर्षक से फ़िल्टर करें..."
    },
    "ticketModal": {
      "afterPhotoLabel": "2. ठेकेदार मरम्मत प्रमाण (बाद में)",
      "afterPhotoSub": "नागरिक द्वारा दी गई फ़ोटो और ठेकेदार के कार्य प्रमाण की तुलना",
      "afterPhotoTitle": "मरम्मत के बाद की फ़ोटो एवं एआई सत्यापन",
      "auditPrompt": "क्या आप ठेकेदार द्वारा की गई ज़मीनी मरम्मत से संतुष्ट हैं?",
      "auditTitle": "नागरिक सामाजिक अंकेक्षण एवं गुणवत्ता सत्यापन",
      "auditVerifiedSub": "नागरिक ने मरम्मत की रेटिंग दी। ठेकेदार प्रदर्शन मील का पत्थर दर्ज किया गया।",
      "auditVerifiedTitle": "नागरिक ऑडिट द्वारा सत्यापित एवं स्वीकृत",
      "awaitingAudit": "सत्यापन प्रतीक्षित",
      "beforePhotoLabel": "1. नागरिक प्रारंभिक साक्ष्य (पहले)",
      "cancelReopenBtn": "रद्द करें",
      "confirmFixBtn": "समाधान की पुष्टि करें (संतुष्ट हैं)",
      "contractorProofRequired": "मौके पर ठेकेदार द्वारा फ़ोटो प्रमाण आवश्यक",
      "contractorProofSub": "फ़ोटो प्रमाण के बिना कार्य आदेश बंद नहीं किया जा सकता।",
      "cvMatchBadge": "✓ 96.8% सीवी मिलान",
      "cvVerifiedBadge": "✓ एआई कंप्यूटर विज़न ऑडिट सत्यापित",
      "emergencySla": "आपातकालीन 4-घंटे समय सीमा",
      "escalateBtn": "अधीक्षण अभियंता को भेजें →",
      "impactCardSub": "सत्यापित नागरिकों ने इस खतरे से प्रत्यक्ष प्रभावित होने की पुष्टि की है।",
      "impactCardTitle": "नागरिक प्रभाव एवं सामुदायिक सत्यापन",
      "meTooBtn": "मुझे भी समस्या है (+1)",
      "rateQualityLabel": "मरम्मत गुणवत्ता रेटिंग:",
      "reopenAlertSub": "नागरिक अंकेक्षण प्रतिक्रिया:",
      "reopenAlertTitle": "शिकायत पुनः खोली गई एवं उच्चाधिकारियों को भेजी गई",
      "reopenBoxTitle": "पुनः खोलने एवं शिकायत दर्ज करने का फॉर्म:",
      "reopenDeptNote": "ज़ोनल अधिशासी अभियंता एवं MoHUA गुणवत्ता निरीक्षण विंग को सीधे प्रेषित।",
      "reopenReasonPlaceholder": "समस्या के दोबारा होने का कारण बताएं (उदा. बारिश के बाद बजरी बह गई, सड़क धंस गई)...",
      "reopenTriggerBtn": "⚠️ समस्या फिर हुई? शिकायत पुनः खोलें →",
      "resolutionNotesPlaceholder": "तकनीशियन नोट्स, सामग्री का विवरण (उदा. 50 मिमी डामर कंक्रीट) जोड़ें...",
      "resolutionNotesTitle": "ठेकेदार समाधान नोट्स एवं टिप्पणी:",
      "saveNotesBtn": "समाधान लॉग अपडेट करें",
      "scoreLabel": "प्राथमिकता स्कोर",
      "severityLabel": "एआई गंभीरता",
      "showingAfter": "ठेकेदार द्वारा कार्य पूर्णता प्रमाण",
      "showingBefore": "नागरिक द्वारा दर्ज प्रारंभिक दोष",
      "sideBySide": "आमने-सामने",
      "simulateFixBtn": "⚡ ठेकेदार मरम्मत एवं फ़ोटो अपलोड अनुकरण करें",
      "slaLabel": "शेष समय सीमा",
      "statusLabel": "स्थिति",
      "title": "कार्य आदेश विवरण एवं सत्यापन प्रमाण निरीक्षक",
      "toggleAfterBtn": "बाद की फ़ोटो देखें (मरम्मत प्रमाण)",
      "toggleBeforeBtn": "पहले की फ़ोटो देखें (प्रारंभिक दोष)",
      "toggleView": "पहले ↔ बाद में बदलें",
      "vouchedBtn": "✓ आपने समर्थन दिया",
      "whyPriorityTitle": "यह प्राथमिकता क्यों? (एआई घटक स्कोर विभाजन)"
    },
    "timeSlider": {
      "activeHotspots": "सक्रिय हॉटस्पॉट",
      "day": "दिन",
      "pause": "⏸ रोकें",
      "play": "▶ समयरेखा चलाएं",
      "resolvedTotal": "कुल समाधानित",
      "speed": "गति",
      "subtitle": "हॉटस्पॉट बनने और समाधान की गति को देखने के लिए स्लाइडर खींचें या प्ले दबाएं।",
      "title": "⏳ समयरेखा हॉटस्पॉट सिमुलेशन (विगत 45 दिन)"
    },
    "tourGuide": {
      "citizenSteps": [{
        "desc": "भारत भर में सार्वजनिक अवसंरचना समस्याओं की रिपोर्टिंग और ट्रैकिंग का राष्ट्रीय मंच।",
        "title": "1. नगर दृष्टि में आपका स्वागत है"
      }, {
        "desc": "अवसंरचना श्रेणी चुनें, फोटो खींचें और एआई को स्वतः गंभीरता का पता लगाने दें।",
        "title": "2. 1-क्लिक एआई समस्या रिपोर्टिंग"
      }, {
        "desc": "स्वचालित जीपीएस स्कूल, अस्पताल और उच्च-पैदल यात्री क्षेत्रों की पहचान कर प्राथमिकता बढ़ाता है।",
        "title": "3. स्थान एवं संवेदनशील क्षेत्र"
      }, {
        "desc": "6 चरणों में वास्तविक समय की प्रगति ट्रैक करें और डुप्लीकेट रोकने के लिए समर्थन दें।",
        "title": "4. लाइव स्थिति ट्रैकर एवं सामुदायिक समर्थन"
      }, {
        "desc": "फ़ॉन्ट आकार (A- / A+), उच्च कंट्रास्ट मोड और हिंदी, अंग्रेजी व पंजाबी में तुरंत स्विच करें।",
        "title": "5. सुलभता एवं बहुभाषी नियंत्रण"
      }],
      "citizenTourTitle": "नागरिक पोर्टल वॉकथ्रू (5 चरण)",
      "helpModalTitle": "नगर दृष्टि उपयोगकर्ता मार्गदर्शिका एवं सहायता केंद्र",
      "officerSteps": [{
        "desc": "लंबित शिकायतों, आपातकालीन एसएलए उल्लंघनों और क्षेत्रीय दस्तों का त्वरित अवलोकन।",
        "title": "1. कमांड डेस्क केपीआई बार"
      }, {
        "desc": "एआई क्षति, वास्तविक खतरे, सामुदायिक समर्थन और एसएलए अवधि का पारदर्शी स्कोर।",
        "title": "2. संदर्भ-आधारित 4-बार प्राथमिकता"
      }, {
        "desc": "स्कूलों और अस्पतालों के आसपास 200 मीटर सुरक्षा परिधि के साथ इंटरएक्टिव मानचित्र।",
        "title": "3. जीआईएस हॉटस्पॉट मैप एवं 200 मीटर बफर"
      }, {
        "desc": "Google Maps और OpenStreetMap नेविगेशन के साथ 300 मीटर क्लस्टर में गश्त मार्ग।",
        "title": "4. क्षेत्रीय गश्त मोड एवं कार्य आदेश"
      }, {
        "desc": "ड्रैग स्लाइडर और एआई प्रामाणिकता जांच के साथ ठेकेदार के कार्य का निरीक्षण करें।",
        "title": "5. पूर्व / पश्चात मरम्मत सत्यापन"
      }],
      "officerTourTitle": "अधिकारी कमांड डेस्क वॉकथ्रू (5 चरण)",
      "replayCitizenTour": "नागरिक टूर पुनः देखें",
      "replayOfficerTour": "अधिकारी टूर पुनः देखें",
      "stepFinish": "समझ गया, टूर समाप्त करें!",
      "stepNext": "अगला चरण →",
      "stepPrev": "← पिछला",
      "takeTourBtn": "पोर्टल टूर लें"
    },
    "tracker": {
      "btn": "शिकायत खोजें",
      "lifecycleTitle": "वैधानिक निवारण जीवनचक्र समयरेखा",
      "notFound": "इस टिकट आईडी से कोई शिकायत नहीं मिली",
      "placeholder": "टिकट आईडी दर्ज करें (उदा. ND-2026-84920)...",
      "stageAssigned": "कार्य आदेश जारी",
      "stageProgress": "फील्ड टीम मौके पर",
      "stageResolved": "मरम्मत पूर्ण एवं सत्यापित",
      "stageSubmitted": "शिकायत दर्ज",
      "stageVerified": "एआई सत्यापन",
      "subtitle": "वास्तविक समय में समाधान प्रगति, फील्ड क्रू की स्थिति एवं कार्य प्रमाण देखें",
      "timelineSub": "(6-चरणीय MoHUA जीवनचक्र)",
      "title": "टिकट आईडी से शिकायत ट्रैक करें",
      "searchBtn": "शिकायत ट्रैक करें",
      "fullDetailsBtn": "पूरा विवरण देखें →",
      "timelineHeading": "वैधानिक निवारण जीवनचक्र समयरेखा"
    },
    "voiceInput": {
      "btnStart": "आवाज़ द्वारा बोलें",
      "btnStop": "रिकॉर्डिंग रोकें",
      "listening": "सुन रहे हैं... कृपया बोलें",
      "selectLang": "भाषा चुनें:",
      "unsupported": "इस ब्राउज़र में स्पीच रिकग्निशन समर्थित नहीं है। कृपया लिखकर विवरण दर्ज करें।"
    },
    "wards": {
      "Ward 02 (Central Mandi)": "वार्ड 02 (सेंट्रल मंडी)",
      "Ward 03 (Civil Lines)": "वार्ड 03 (सिविल लाइंस)",
      "Ward 04 (Model Town)": "वार्ड 04 (मॉडल टाउन)",
      "Ward 06 (Civil Lines)": "वार्ड 06 (सिविल लाइंस)",
      "Ward 08 (Urban Estate)": "वार्ड 08 (अर्बन एस्टेट)",
      "Ward 09 (Bus Stand Complex)": "वार्ड 09 (बस स्टैंड परिसर)",
      "Ward 11 (Industrial Area)": "वार्ड 11 (औद्योगिक क्षेत्र)",
      "Ward 12 (North Corridor / LPU)": "वार्ड 12 (उत्तरी कॉरिडोर / LPU)"
    },
    "workOrder": {
      "collapseBtn": "▲ समेटें",
      "contractorLabel": "नियुक्त ठेकेदार / त्वरित दस्ता:",
      "draftBtn": "📝 कार्य आदेश तैयार करें (Work Order)",
      "estCostLabel": "अनुमानित वित्तीय स्वीकृति (₹):",
      "estDaysLabel": "वैधानिक कार्य पूर्णता समय-सीमा:",
      "exportBtn": "🖨️ पीडीएफ कार्य आदेश डाउनलोड करें",
      "materialsLabel": "सामग्री की मात्रा (BOQ) एवं स्वीकृत सामग्री:",
      "orderNo": "कार्य आदेश संदर्भ संख्या:",
      "saveBtn": "💾 कार्य आदेश स्वीकृत एवं जारी करें",
      "savedToast": "नगर पालिका कार्य आदेश स्वीकृत और ठेकेदार को भेजा गया!",
      "specialInstructions": "विशेष इंजीनियरिंग निर्देश (साइट सुरक्षा एवं मजबूती):",
      "statusIssued": "क्षेत्रीय ठेकेदार को कार्य आदेश जारी",
      "title": "आधिकारिक नगर पालिका कार्य आदेश (MoHUA प्रपत्र WO-4)"
    },
    "workload": {
      "activeTasks": "सक्रिय कार्य आदेश",
      "balanced": "सामान्य भार",
      "capacity": "क्षमता उपयोग",
      "overloaded": "अधिक भार",
      "title": "📊 फील्ड टीमों का कार्यभार संतुलन"
    }
  },
  "pa": {
    "aiUnderstanding": {
      "confidence": "ਏਆਈ ਸ਼ੁੱਧਤਾ ਭਰੋਸਾ",
      "detectedHazardsTitle": "ਪਛਾਣੇ ਗਏ ਜਨਤਕ ਖ਼ਤਰੇ",
      "hazardDrain": "ਸ਼ਹਿਰੀ ਪਾਣੀ ਭਰਨ ਅਤੇ ਬਿਮਾਰੀਆਂ ਫੈਲਣ ਦਾ ਖ਼ਤਰਾ",
      "hazardElectric": "ਹਾਈ-ਵੋਲਟੇਜ ਕਰੰਟ ਲੱਗਣ ਅਤੇ ਅੱਗ ਲੱਗਣ ਦਾ ਗੰਭੀਰ ਖ਼ਤਰਾ",
      "hazardPothole": "ਵਾਹਨਾਂ ਦੇ ਰਿਮ ਟੁੱਟਣ ਅਤੇ ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਦੇ ਫਿਸਲਣ ਦਾ ਖ਼ਤਰਾ",
      "hazardToilet": "ਸਵੱਛਤਾ ਅਸਫਲਤਾ ਅਤੇ ਜਨਤਕ ਸਿਹਤ ਲਈ ਖ਼ਤਰਾ",
      "hazardWaste": "ਅਵਾਰਾ ਪਸ਼ੂਆਂ ਦਾ ਜਮਾਵੜਾ ਅਤੇ ਪੈਦਲ ਰਸਤਾ ਬੰਦ ਹੋਣਾ",
      "hazardWater": "ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦਾ ਦੂਸ਼ਿਤ ਹੋਣਾ ਅਤੇ 1500 ਲੀਟਰ/ਮਿੰਟ ਪਾਣੀ ਦੀ ਬਰਬਾਦੀ",
      "predictedCategory": "ਪਛਾਣੀ ਗਈ ਸ਼੍ਰੇਣੀ",
      "predictedSeverity": "ਪਛਾਣੀ ਗਈ ਗੰਭੀਰਤਾ",
      "summaryTitle": "ਏਆਈ ਨੁਕਸਾਨ ਸਾਰ",
      "title": "🧠 ਲਾਈਵ ਏਆਈ ਸਮਝ ਅਤੇ ਸੰਭਾਵੀ ਖ਼ਤਰੇ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ"
    },
    "beforeAfterSlider": {
      "after": "ਮੁਰੰਮਤ ਸੁਧਾਰ (ਬਾਅਦ ਵਿੱਚ)",
      "before": "ਦਰਜ ਸਮੱਸਿਆ (ਪਹਿਲਾਂ)",
      "dragTip": "ਮੌਕੇ 'ਤੇ ਕੀਤੀ ਮੁਰੰਮਤ ਦੀ ਗੁਣਵੱਤਾ ਦੇਖਣ ਲਈ ਸਲਾਈਡਰ ਨੂੰ ਖੱਬੇ-ਸੱਜੇ ਖਿੱਚੋ।",
      "title": "🎚️ ਮੁਰੰਮਤ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਇੰਟਰਐਕਟਿਵ ਤੁਲਨਾ ਸਲਾਈਡਰ"
    },
    "bulkActions": {
      "assignCrew": "ਚੁਣੀਆਂ ਨੂੰ ਟੀਮ ਸੌਂਪੋ",
      "barTitle": "ਸਮੂਹਿਕ ਕਾਰਵਾਈ",
      "clearSelection": "ਚੋਣ ਰੱਦ ਕਰੋ",
      "exportCsv": "📥 CSV ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ",
      "selected": "ਸ਼ਿਕਾਇਤਾਂ ਚੁਣੀਆਂ ਗਈਆਂ",
      "updateStatus": "ਸਥਿਤੀ ਅੱਪਡੇਟ ਕਰੋ"
    },
    "categories": {
      "Drainage": "ਡਰੇਨੇਜ ਸਿਸਟਮ ਅਤੇ ਸੀਵਰ",
      "Public Hazards": "ਪਛਾਣੇ ਗਏ ਜਨਤਕ ਖ਼ਤਰੇ",
      "Public Toilets": "ਜਨਤਕ ਪਖਾਨੇ ਅਤੇ ਸਵੱਛਤਾ",
      "Roads": "ਸੜਕਾਂ ਅਤੇ ਟੋਏ",
      "Streetlights": "ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ ਅਤੇ ਤਾਰਾਂ",
      "Waste Management": "ਕੂੜਾ ਪ੍ਰਬੰਧਨ ਅਤੇ ਕੂੜਾ-ਕਰਕਟ",
      "Water Facilities": "ਪਾਣੀ ਦੀਆਂ ਸਹੂਲਤਾਂ ਅਤੇ ਪਾਈਪਲਾਈਨਾਂ"
    },
    "citizenTable": {
      "colAction": "ਕਾਰਵਾਈ",
      "colCategory": "ਖੇਤਰ",
      "colId": "ਟਿਕਟ ਆਈਡੀ",
      "colImpact": "ਭਾਈਚਾਰਕ ਪ੍ਰਭਾਵ",
      "colLocation": "ਵਾਰਡ ਅਤੇ ਸਥਾਨ",
      "colPhoto": "ਫ਼ੋਟੋ",
      "colSeverity": "ਗੰਭੀਰਤਾ",
      "colStatus": "ਸਥਿਤੀ",
      "filterAll": "ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ",
      "inspect": "ਵੇਰਵਾ ਦੇਖੋ →",
      "meToo": "ਮੈਨੂੰ ਵੀ ਸਮੱਸਿਆ ਹੈ",
      "subtitle": "ਸ਼ਹਿਰੀ ਖੇਤਰਾਂ ਵਿੱਚ ਦਰਜ ਭੂ-ਸੰਦਰਭਿਤ ਨਿਰੀਖਣ ਰਿਪੋਰਟਾਂ ਦਾ ਲਾਈਵ ਪ੍ਰਵਾਹ",
      "title": "ਨਾਗਰਿਕਾਂ ਅਤੇ ਫੀਲਡ ਸਟਾਫ ਦੁਆਰਾ ਦਰਜ ਤਾਜ਼ਾ ਸ਼ਿਕਾਇਤਾਂ",
      "vouched": "ਸਮਰਥਨ ਦਿੱਤਾ",
      "colTicket": "ਟਿਕਟ ਆਈਡੀ",
      "colSupport": "ਜਨ-ਸਮਰਥਨ ਪ੍ਰਭਾਵ",
      "inspectBtn": "ਰਿਕਾਰਡ ਦੇਖੋ →",
      "searchPlaceholder": "ਟਿਕਟ ਆਈਡੀ, ਖੇਤਰ ਜਾਂ ਸ਼ਬਦ ਖੋਜੋ...",
      "noResults": "ਚੁਣੇ ਫਿਲਟਰ ਲਈ ਕੋਈ ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਮਿਲੀ।"
    },
    "civicImpact": {
      "avgTurnaround": "ਔਸਤ ਹੱਲ ਸਮਾਂ",
      "badgeName": "ਨਾਗਰਿਕ ਮਾਣ • ਪੱਧਰ 3",
      "citizensBenefited": "ਲਾਭਾਨਵਿਤ ਨਾਗਰਿਕ",
      "reported": "ਦਰਜ ਸ਼ਿਕਾਇਤਾਂ",
      "resolved": "ਹੱਲ ਹੋਏ ਕੰਮ",
      "subtitle": "ਤੁਹਾਡੀ ਸਰਗਰਮ ਭਾਗੀਦਾਰੀ ਨਾਲ ਨਗਰ ਨਿਗਮ ਟੀਮਾਂ ਨੂੰ ਜਲਦੀ ਮੁਰੰਮਤ ਕਰਨ ਵਿੱਚ ਮਦਦ ਮਿਲਦੀ ਹੈ।",
      "title": "🏅 ਤੁਹਾਡਾ ਨਾਗਰਿਕ ਪ੍ਰਭਾਵ ਸੂਚਕਾਂਕ"
    },
    "common": {
      "actions": "ਕਾਰਵਾਈ",
      "all": "ਸਾਰੇ",
      "appName": "ਨਗਰ ਦ੍ਰਿਸ਼ਟੀ",
      "appNameLocalized": "ਨਗਰ ਦ੍ਰਿਸ਼ਟੀ (NagarDrishti)",
      "cancel": "ਰੱਦ ਕਰੋ",
      "category": "ਸ਼੍ਰੇਣੀ",
      "charcoalTheme": "ਚਾਰਕੋਲ ਡਾਰਕ",
      "citizenDesk": "ਨਾਗਰਿਕ ਅਤੇ ਫੀਲਡ ਰਿਪੋਰਟਰ ਡੈਸਕ",
      "citizenLogin": "ਨਾਗਰਿਕ ਲੌਗਇਨ",
      "close": "ਬੰਦ ਕਰੋ",
      "copied": "ਕਾਪੀ ਹੋ ਗਿਆ!",
      "copy": "ਆਈਡੀ ਕਾਪੀ ਕਰੋ",
      "date": "ਮਿਤੀ",
      "dayAgo": "ਦਿਨ ਪਹਿਲਾਂ",
      "daysAgo": "ਦਿਨ ਪਹਿਲਾਂ",
      "digitalIndiaPartner": "MoHUA ਡਿਜੀਟਲ ਇੰਡੀਆ",
      "fieldDeskNav": "ਫੀਲਡ ਟੀਮ",
      "filter": "ਫਿਲਟਰ",
      "fontSize": "ਫ਼ੌਂਟ ਆਕਾਰ",
      "govOfIndia": "ਭਾਰਤ ਸਰਕਾਰ",
      "high": "ਉੱਚ",
      "highContrast": "ਹਾਈ ਕੰਟ੍ਰਾਸਟ",
      "hours": "ਘੰਟੇ",
      "hrsAgo": "ਘੰਟੇ ਪਹਿਲਾਂ",
      "inspect": "ਜਾਂਚ ਕਰੋ",
      "location": "ਸਥਾਨ",
      "logout": "ਲੌਗਆਉਟ",
      "low": "ਘੱਟ",
      "ministry": "ਮਕਾਨ ਅਤੇ ਸ਼ਹਿਰੀ ਮਾਮਲਿਆਂ ਦਾ ਮੰਤਰਾਲਾ (MoHUA)",
      "minsAgo": "ਮਿੰਟ ਪਹਿਲਾਂ",
      "moderate": "ਦਰਮਿਆਨਾ",
      "officerDesk": "ਮਿਊਂਸੀਪਲ ਕਮਾਂਡ ਅਤੇ ਨਿਵਾਰਨ ਕੰਟਰੋਲ",
      "officerLogin": "ਅਧਿਕਾਰੀ ਲੌਗਇਨ",
      "portalSub": "ਰਾਸ਼ਟਰੀ ਸਮਾਰਟ ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਨਿਗਰਾਨੀ ਪੋਰਟਲ",
      "portalTagline": "ਸਮਾਰਟ ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਨਿਗਰਾਨੀ ਅਤੇ ਨਿਵਾਰਣ ਪੋਰਟਲ",
      "priority": "ਤਰਜੀਹ",
      "rating": "ਰੇਟਿੰਗ",
      "reopen": "ਮੁੜ ਖੋਲ੍ਹੋ",
      "save": "ਸੇਵ ਕਰੋ",
      "search": "ਖੋਜੋ",
      "status": "ਸਥਿਤੀ",
      "submit": "ਦਰਜ ਕਰੋ",
      "time": "ਸਮਾਂ",
      "tollFree": "ਟੋਲ-ਫ੍ਰੀ ਹੈਲਪਲਾਈਨ: 1800-11-2026",
      "trackGrievance": "ਸ਼ਿਕਾਇਤ ਸਥਿਤੀ",
      "urgent": "ਬਹੁਤ ਜ਼ਰੂਰੀ",
      "verified": "ਪੜਤਾਲਿਆ ਗਿਆ",
      "view": "ਦੇਖੋ",
      "ward": "ਵਾਰਡ"
    },
    "consolidation": {
      "endorsementsLabel": "ਨਾਗਰਿਕ ਸਮਰਥਨ ਗਿਣਤੀ",
      "meTooBtn": "👍 ਮੈਂ ਵੀ ਇਸ ਤੋਂ ਪ੍ਰਭਾਵਿਤ ਹਾਂ (+1 ਨਾਗਰਿਕ ਸਮਰਥਨ)",
      "meTooSuccess": "ਸਮਰਥਨ ਦਰਜ ਕੀਤਾ ਗਿਆ! ਤੁਹਾਡੀ ਪੁਸ਼ਟੀ ਟਿਕਟ ਵਿੱਚ ਜੋੜ ਦਿੱਤੀ ਗਈ ਹੈ",
      "mergedInto": "ਮੁੱਖ ਸ਼ਿਕਾਇਤ ਨਾਲ ਜੋੜਿਆ ਗਿਆ",
      "mergedNotice": "ਇਕੱਠੀ ਕੀਤੀ ਸ਼ਿਕਾਇਤ",
      "nearbyDesc": "ਸ਼ਿਕਾਇਤਾਂ ਤੁਹਾਡੇ ਵਾਰਡ ਵਿੱਚ 200 ਮੀਟਰ ਦੇ ਅੰਦਰ ਪਹਿਲਾਂ ਹੀ ਦਰਜ ਹਨ। ਵੱਖਰੀ ਟਿਕਟ ਬਣਾਉਣ ਦੀ ਬਜਾਏ ਤੁਸੀਂ ਇਸਦਾ ਸਮਰਥਨ ਕਰਕੇ ਤਰਜੀਹ ਵਧਾ ਸਕਦੇ ਹੋ।",
      "nearbyTitle": "⚠️ ਨੇੜੇ ਇਕੋ ਜਿਹੀ ਸ਼ਿਕਾਇਤ ਮਿਲੀ ਹੈ!",
      "orContinue": "— ਜਾਂ ਜੇ ਤੁਹਾਡੀ ਸਮੱਸਿਆ ਵੱਖਰੀ ਹੈ ਤਾਂ ਹੇਠਾਂ ਜਾਰੀ ਰੱਖੋ —",
      "parentStatus": "ਮੁੱਖ ਟਿਕਟ ਦੀ ਮੌਜੂਦਾ ਸਥਿਤੀ",
      "submitNewBtn": "ਨਹੀਂ, ਮੇਰੀ ਸਮੱਸਿਆ ਵੱਖਰੀ ਹੈ — ਨਵੀਂ ਦਰਜ ਕਰੋ",
      "supportBadge": "ਸਮਰਥਕ"
    },
    "contextScoring": {
      "bar1": "1. ਏਆਈ ਨੁਕਸਾਨ ਟੈਲੀਮੈਟਰੀ",
      "bar2": "2. ਅਸਲ ਦੁਨੀਆ ਦਾ ਜੋਖਮ (ਖ਼ਤਰੇ ਅਤੇ ਸੰਵੇਦਨਸ਼ੀਲ ਖੇਤਰ)",
      "bar3": "3. ਡੁਪਲੀਕੇਟ ਵਾਧਾ (ਭਾਈਚਾਰਕ ਸਮਰਥਨ)",
      "bar4": "4. ਐਸ.ਐਲ.ਏ. ਸਮਾਂ ਅਤੇ ਵਾਧਾ",
      "reasonPrefix": "ਤਰਜੀਹ ਦਾ ਕਾਰਨ:",
      "sampleReasons": {
        "hospital": "ਅਤਿ-ਗੰਭੀਰ: ਹਸਪਤਾਲ ਦਾ ਰਸਤਾ ਬੰਦ ਅਤੇ ਹਾਈ-ਵੋਲਟੇਜ ਬਿਜਲੀ ਖ਼ਤਰਾ",
        "market": "ਉੱਚ ਤਰਜੀਹ: ਸਬਜ਼ੀ ਮੰਡੀ ਵਿੱਚ ਭਾਰੀ ਪੈਦਲ ਆਵਾਜਾਈ ਅਤੇ 3 ਡੁਪਲੀਕੇਟ ਰਿਪੋਰਟਾਂ",
        "school": "ਉੱਚ ਤਰਜੀਹ: 150 ਮੀਟਰ ਦੇ ਅੰਦਰ ਸਕੂਲ ਅਤੇ 4 ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤਾਂ"
      },
      "subtitle": "ਗਤੀਸ਼ੀਲ 4-ਕਾਰਕ ਜੋਖਮ ਗਣਨਾ ਇੰਜਣ",
      "title": "ਸੰਦਰਭ-ਅਧਾਰਤ ਤਰਜੀਹ ਵਿਸ਼ਲੇਸ਼ਣ"
    },
    "crews": {
      "Grid Line Maintenance Unit 1": "ਗ੍ਰਿਡ ਲਾਈਨ ਮੁਰੰਮਤ ਯੂਨਿਟ 1",
      "Hydraulic Compactor Team 8": "ਠੋਸ ਕੂੜਾ ਕੰਪੈਕਟਰ ਟੀਮ 8",
      "Hydraulic Emergency Crew B": "ਹਾਈਡ੍ਰੌਲਿਕ ਐਮਰਜੈਂਸੀ ਟੀਮ ਬੀ",
      "Jalandhar Highway Squad 3": "ਜਲੰਧਰ ਹਾਈਵੇ ਸਕੁਐਡ 3",
      "Sanitation Maintenance Group C": "ਸਫ਼ਾਈ ਸੰਭਾਲ ਗਰੁੱਪ ਸੀ",
      "Super-Sucker Vac Unit 4": "ਸੁਪਰ-ਸਕਰ ਵੈਕ ਯੂਨਿਟ 4",
      "Zonal Footpath Squad": "ਜ਼ੋਨਲ ਫੁੱਟਪਾਥ ਮੁਰੰਮਤ ਦਸਤਾ",
      "Zonal Rapid Action Squad": "ਤੁਰੰਤ ਕਾਰਵਾਈ ਦਸਤਾ (ਰੈਪਿਡ ਐਕਸ਼ਨ)"
    },
    "dashboard": {
      "colAction": "ਕਾਰਵਾਈ",
      "colCrew": "ਸੌਂਪੀ ਗਈ ਟੀਮ",
      "colImpact": "ਭਾਈਚਾਰਕ ਪ੍ਰਭਾਵ",
      "colLocation": "ਵਾਰਡ ਅਤੇ ਸਥਾਨ",
      "colPhoto": "ਖ਼ਰਾਬੀ ਦੀ ਫ਼ੋਟੋ",
      "colScore": "ਏਆਈ ਤਰਜੀਹ ਸਕੋਰ",
      "colSla": "ਸਮਾਂ ਸੀਮਾ (SLA)",
      "colStatus": "ਸਥਿਤੀ",
      "colTicket": "ਟਿਕਟ ਅਤੇ ਖੇਤਰ",
      "filterCat": "ਸਾਰੇ ਖੇਤਰ",
      "filterSev": "ਸਾਰੇ ਗੰਭੀਰਤਾ ਪੱਧਰ",
      "filterStatus": "ਸਾਰੀਆਂ ਸਥਿਤੀਆਂ",
      "filterWard": "ਸਾਰੇ ਵਾਰਡ",
      "imminentBreach": "🚨 ਸਮਾਂ ਸੀਮਾ ਖਤਮ ਹੋਣ ਵਾਲੀ ਹੈ",
      "inspectBtn": "ਜਾਂਚ →",
      "kpiActive": "ਕੁੱਲ ਸਰਗਰਮ ਸ਼ਿਕਾਇਤਾਂ",
      "kpiActiveSub": "14 ਨਗਰ ਨਿਗਮ ਵਾਰਡ",
      "kpiCrews": "ਸਰਗਰਮ ਫੀਲਡ ਟੀਮਾਂ",
      "kpiCrewsSub": "ਮੌਕੇ 'ਤੇ ਤਾਇਨਾਤ",
      "kpiCritical": "ਬਹੁਤ ਗੰਭੀਰ ਚੇਤਾਵਨੀਆਂ",
      "kpiCriticalSub": "🚨 ਸਮਾਂ ਸੀਮਾ < 12 ਘੰਟੇ",
      "kpiQuality": "ਨਾਗਰਿਕ ਗੁਣਵੱਤਾ ਸੂਚਕਾਂਕ",
      "kpiQualitySub": "⭐ 4.8 / 5.0 ਰੇਟਿੰਗ",
      "kpiResolved": "ਅੱਜ ਹੱਲ ਅਤੇ ਪ੍ਰਮਾਣਿਤ",
      "kpiResolvedSub": "100% ਫ਼ੋਟੋ ਸਬੂਤ",
      "kpiSla": "ਔਸਤ ਹੱਲ ਸਮਾਂ",
      "kpiSlaSub": "⚡ ਆਮ ਨਾਲੋਂ 23% ਤੇਜ਼",
      "noResults": "ਚੁਣੇ ਹੋਏ ਫਿਲਟਰਾਂ ਲਈ ਕੋਈ ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਮਿਲੀ।",
      "officerBadgeSub": "ਜ਼ੋਨਲ ਕਾਰਜਕਾਰੀ ਇੰਜੀਨੀਅਰਾਂ ਅਤੇ ਠੇਕੇਦਾਰਾਂ ਲਈ ਅਧਿਕਾਰਤ ਪੋਰਟਲ • ਜਲੰਧਰ ਸਮਾਰਟ ਸਿਟੀ ਗਰਿੱਡ",
      "officerBadgeTitle": "ਮਿਊਂਸੀਪਲ ਅਥਾਰਟੀ ਕਮਾਂਡ ਅਤੇ ਮੁਰੰਮਤ ਕੰਸੋਲ",
      "rankHigh": "⚡ #%d ਉੱਚ",
      "rankModerate": "⚠️ #%d ਦਰਮਿਆਨਾ",
      "rankStandard": "#%d ਆਮ",
      "rankUrgent": "🔥 #%d ਅਤਿ ਜ਼ਰੂਰੀ",
      "searchPlaceholder": "ਟਿਕਟ ਆਈਡੀ, ਸਥਾਨ ਜਾਂ ਸ਼ਬਦ ਨਾਲ ਖੋਜੋ...",
      "spectrumDrainage": "ਬਰਸਾਤੀ ਨਾਲੇ",
      "spectrumLights": "ਸਟ੍ਰੀਟ ਲਾਈਟ ਗਰਿੱਡ",
      "spectrumRoads": "ਸੜਕਾਂ ਅਤੇ ਟੋਏ",
      "spectrumTitle": "ਸ਼ਹਿਰੀ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸਿਹਤ ਸਪੈਕਟ੍ਰਮ:",
      "spectrumWaste": "ਠੋਸ ਕੂੜਾ",
      "spectrumWater": "ਮੁੱਖ ਜਲ ਸਪਲਾਈ",
      "tabInsights": "ਕਾਰਜਕਾਰੀ ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ",
      "tabMap": "ਜੀਆਈਐੱਸ ਅਤੇ ਖ਼ਤਰਾ ਹੀਟਮੈਪ",
      "tabQueue": "ਦਰਜਾਬੰਦੀ ਅਨੁਸਾਰ ਤਰਜੀਹ ਸੂਚੀ",
      "triageActiveBadge": "ਏਆਈ ਆਟੋਮੈਟਿਕ ਨਿਵਾਰਨ ਇੰਜਣ ਸਰਗਰਮ",
      "whyPriority": "ਇਹ ਤਰਜੀਹ ਕਿਉਂ? ℹ️",
      "kpiOpen": "ਖੁੱਲ੍ਹੀਆਂ ਸ਼ਿਕਾਇਤਾਂ",
      "kpiSlaAlert": "ਐਸ.ਐਲ.ਏ. ਅਲਰਟ",
      "btnWhyPriority": "ਇਹ ਤਰਜੀਹ ਕਿਉਂ?"
    },
    "explainability": {
      "cvConfidence": "ਕੰਪਿਊਟਰ ਵਿਜ਼ਨ ਸ਼ੁੱਧਤਾ",
      "decisionTitle": "ਏਆਈ ਫੈਸਲਾ ਸੰਖੇਪ (ਕੁਦਰਤੀ ਭਾਸ਼ਾ):",
      "f1Title": "1. ਢਾਂਚਾਗਤ ਨੁਕਸਾਨ ਅਤੇ ਖ਼ਰਾਬੀ ਗੰਭੀਰਤਾ (40% ਭਾਰ)",
      "f2Title": "2. ਜਨਤਕ ਸੁਰੱਖਿਆ ਜੋਖਮ ਅਤੇ ਆਵਾਜਾਈ (25% ਭਾਰ)",
      "f3Title": "3. ਭਾਈਚਾਰਕ ਸਮਰਥਨ ('ਮੀ ਟੂ' ਨਾਗਰਿਕ ਗਿਣਤੀ) (15% ਭਾਰ)",
      "f4Title": "4. ਕਾਨੂੰਨੀ ਐਸਐਲਏ ਸਮਾਂ ਸੀਮਾ ਜੋਖਮ (10% ਭਾਰ)",
      "f5Title": "5. ਮਹੱਤਵਪੂਰਨ ਸ਼ਹਿਰੀ ਬੁਨਿਆਦੀ ਢਾਂਚਾ (10% ਭਾਰ)",
      "formulaSub": "ਸਕੋਰ ਭੌਤਿਕ ਨੁਕਸਾਨ, ਜਨਤਕ ਆਵਾਜਾਈ ਅਤੇ ਕਾਨੂੰਨੀ ਸਮਾਂ-ਸੀਮਾ ਦੇ ਆਧਾਰ 'ਤੇ ਤਿਆਰ ਕੀਤਾ ਗਿਆ",
      "formulaTitle": "ਘਟਕ ਕਾਰਕ ਵੰਡ ਫਾਰਮੂਲਾ (ਕੁੱਲ ਭਾਰ = 100%)",
      "rankLabel": "ਸੂਚੀ ਰੈਂਕ",
      "subtitle": "ਗਣਿਤਕ ਕਾਰਕ ਵੰਡ ਫਾਰਮੂਲਾ (MoHUA ਸਮਾਰਟ ਟ੍ਰਾਈਏਜ ਮਿਆਰ)",
      "title": "ਏਆਈ ਤਰਜੀਹ ਸਕੋਰ ਸਪੱਸ਼ਟੀਕਰਨ ਅਤੇ ਗਣਿਤਕ ਮੈਟ੍ਰਿਕਸ",
      "totalScoreLabel": "ਏਆਈ ਤਰਜੀਹ ਸਕੋਰ",
      "urgencyTier": "ਉੱਚ ਤਤਕਾਲਤਾ ਪੱਧਰ"
    },
    "feedback": {
      "categories": {
        "Bug": "ਤਕਨੀਕੀ ਨੁਕਸ / ਬੱਗ",
        "Complaint about a report": "ਮੌਜੂਦਾ ਰਿਪੋਰਟ ਸੰਬੰਧੀ ਸ਼ਿਕਾਇਤ",
        "Other": "ਹੋਰ ਨਾਗਰਿਕ ਪੁੱਛਗਿੱਛ",
        "Suggestion": "ਸੁਝਾਅ ਜਾਂ ਸੁਧਾਰ"
      },
      "categoryLabel": "ਫੀਡਬੈਕ ਦੀ ਸ਼੍ਰੇਣੀ",
      "closeBtn": "ਬੰਦ ਕਰੋ",
      "contactEmailLabel": "ਅਧਿਕਾਰਤ MoHUA ਨੋਡਲ ਸਹਾਇਤਾ ਈਮੇਲ:",
      "emailLabel": "ਤੁਹਾਡਾ ਈਮੇਲ ਪਤਾ (ਵਿਕਲਪਿਕ)",
      "messageLabel": "ਸੰਦੇਸ਼ / ਵਿਸਤ੍ਰਿਤ ਫੀਡਬੈਕ (10 - 1000 ਅੱਖਰ)",
      "messagePlaceholder": "ਆਪਣਾ ਤਜਰਬਾ, ਤਕਨੀਕੀ ਸਮੱਸਿਆ ਜਾਂ ਸੁਝਾਅ ਵਿਸਤਾਰ ਨਾਲ ਲਿਖੋ...",
      "nameLabel": "ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਮ (ਵਿਕਲਪਿਕ)",
      "navTab": "ਫੀਡਬੈਕ",
      "submitBtn": "ਅਧਿਕਾਰਤ ਫੀਡਬੈਕ ਦਰਜ ਕਰੋ",
      "subtitle": "ਆਵਾਸ ਅਤੇ ਸ਼ਹਿਰੀ ਮਾਮਲੇ ਮੰਤਰਾਲਾ (MoHUA) ਨੂੰ ਸਿੱਧਾ ਫੀਡਬੈਕ ਭੇਜੋ",
      "successMsg": "ਤੁਹਾਡੇ ਸੁਝਾਅ ਲਈ ਧੰਨਵਾਦ। ਤੁਹਾਡਾ ਹਵਾਲਾ ਟਿਕਟ ਆਈਡੀ ਹੈ:",
      "successTitle": "ਫੀਡਬੈਕ ਸਫਲਤਾਪੂਰਵਕ ਦਰਜ ਕੀਤੀ ਗਈ",
      "title": "ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤ ਅਤੇ ਪੋਰਟਲ ਫੀਡਬੈਕ",
      "tollFreeLabel": "ਟੋਲ-ਫ੍ਰੀ ਰਾਸ਼ਟਰੀ ਹੈਲਪਲਾਈਨ: 1800-11-2026"
    },
    "fieldDesk": {
      "assignedToYou": "ਤੁਹਾਡੀ ਟੀਮ ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ",
      "dutyHeading": "ਫੀਲਡ ਕਾਰਵਾਈ ਲਈ ਸੌਂਪੇ ਗਏ ਕਾਰਜ ਆਦੇਸ਼",
      "markDoneBtn": "✓ ਕੰਮ ਪੂਰਾ ਹੋਣ ਦਾ ਸਬੂਤ ਜਮ੍ਹਾਂ ਕਰੋ",
      "navToSite": "🗺️ ਮੌਕੇ ਦਾ ਰਸਤਾ ਦੇਖੋ (ਨੇਵੀਗੇਸ਼ਨ)",
      "noAssignedTasks": "ਇਸ ਟੀਮ ਨੂੰ ਕੋਈ ਬਕਾਇਆ ਕੰਮ ਨਹੀਂ ਸੌਂਪਿਆ ਗਿਆ। ਇਸ ਖੇਤਰ ਦਾ ਸਾਰਾ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਚਾਲੂ ਹੈ!",
      "slaAlert": "ਸਮਾਂ-ਸੀਮਾ ਖ਼ਤਮ ਹੋਣ ਵਾਲੀ ਹੈ",
      "subtitle": "ਮੌਕੇ 'ਤੇ ਤਾਇਨਾਤ ਨਗਰ ਨਿਗਮ ਟੀਮਾਂ ਅਤੇ ਮੁਰੰਮਤ ਠੇਕੇਦਾਰਾਂ ਲਈ ਸਮਰਪਿਤ ਕੰਮ ਸੂਚੀ।",
      "title": "👷 ਫੀਲਡ ਟੀਮ ਤੁਰੰਤ ਕਾਰਵਾਈ ਡੈਸਕ",
      "uploadRepairPhoto": "📸 ਮੁਰੰਮਤ ਫ਼ੋਟੋ ਅੱਪਲੋਡ ਕਰੋ"
    },
    "filterChips": {
      "all": "ਸਾਰੀਆਂ ਸ਼ਿਕਾਇਤਾਂ",
      "consolidated": "🔗 ਇਕੱਠੀਆਂ ਸ਼ਿਕਾਇਤਾਂ",
      "critical": "🚨 ਬਹੁਤ ਗੰਭੀਰ",
      "highSupport": "👥 ਉੱਚ ਸਮਰਥਨ (>15)",
      "resolved": "✅ ਹੱਲ ਹੋਈਆਂ ਅਤੇ ਪ੍ਰਮਾਣਿਤ",
      "slaBreach": "⏳ ਸਮਾਂ-ਸੀਮਾ < 12 ਘੰਟੇ"
    },
    "fixVerification": {
      "acceptedDesc": "ਨਾਗਰਿਕ ਆਡਿਟ ਵੱਲੋਂ ਮੌਕੇ 'ਤੇ ਸੰਤੋਸ਼ਜਨਕ ਭੌਤਿਕ ਸੁਧਾਰ ਦੀ ਪੁਸ਼ਟੀ ਕੀਤੀ ਗਈ (ਰੇਟਿੰਗ: 5.0/5.0)।",
      "acceptedTitle": "✓ ਨਾਗਰਿਕਾਂ ਵੱਲੋਂ ਕੰਮ ਪ੍ਰਵਾਨ ਅਤੇ ਪ੍ਰਮਾਣਿਤ",
      "after": "ਠੇਕੇਦਾਰ ਵੱਲੋਂ ਕੀਤਾ ਸੁਧਾਰ (ਬਾਅਦ ਵਿੱਚ)",
      "before": "ਦਰਜ ਕੀਤੀ ਸਮੱਸਿਆ (ਪਹਿਲਾਂ)",
      "beforeAfter": "ਮੁਰੰਮਤ ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦੀ ਫ਼ੋਟੋ ਤੁਲਨਾ",
      "confirmBtn": "✓ ਮੁਰੰਮਤ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ ਅਤੇ ਰੇਟਿੰਗ ਦਿਓ",
      "confirmPrompt": "ਕੀ ਤੁਸੀਂ ਮੌਕੇ 'ਤੇ ਕੀਤੀ ਗਈ ਮੁਰੰਮਤ ਤੋਂ ਸੰਤੁਸ਼ਟ ਹੋ?",
      "confirmSuccess": "ਹੱਲ ਪ੍ਰਮਾਣਿਤ ਅਤੇ ਸਵੀਕਾਰ ਕੀਤਾ ਗਿਆ। ਨਾਗਰਿਕ ਆਡਿਟ ਵਿੱਚ ਭਾਗ ਲੈਣ ਲਈ ਧੰਨਵਾਦ!",
      "rejectedDesc": "ਨਾਗਰਿਕ ਨੇ ਨਾਕਾਫ਼ੀ ਕੰਮ ਅਤੇ ਅਣਸੁਲਝੇ ਖ਼ਤਰੇ ਦੀ ਰਿਪੋਰਟ ਦਿੱਤੀ। ਜੁਰਮਾਨਾ ਜਾਂਚ ਲਈ ਭੇਜਿਆ ਗਿਆ।",
      "rejectedTitle": "⚠️ ਨਾਗਰਿਕ ਵੱਲੋਂ ਕੰਮ ਰੱਦ — ਸੁਪਰਡੈਂਟ ਇੰਜੀਨੀਅਰ ਨੂੰ ਭੇਜਿਆ ਗਿਆ",
      "reopenBtn": "⚠️ ਮੁੜ ਖੋਲ੍ਹੋ (ਸਹੀ ਢੰਗ ਨਾਲ ਹੱਲ ਨਹੀਂ ਹੋਇਆ)",
      "reopenSuccess": "ਸ਼ਿਕਾਇਤ ਮੁੜ ਖੋਲ੍ਹੀ ਗਈ ਅਤੇ ਸੁਪਰਡੈਂਟ ਇੰਜੀਨੀਅਰ ਨੂੰ ਭੇਜੀ ਗਈ।",
      "simulateFixBtn": "⚡ ਫੀਲਡ ਟੀਮ ਮੁਰੰਮਤ ਫ਼ੋਟੋ ਅੱਪਲੋਡ ਸਿਮੂਲੇਸ਼ਨ",
      "title": "📸 ਠੇਕੇਦਾਰ ਕੰਮ ਦੀ ਤਸਦੀਕ ਅਤੇ ਸਮਾਜਿਕ ਆਡਿਟ",
      "uploadProofDesc": "ਸ਼ਿਕਾਇਤ ਨੂੰ 'ਹੱਲ ਹੋਇਆ' ਮਾਰਕ ਕਰਨ ਲਈ ਸਮੇਂ ਦੇ ਨਾਲ ਜਿਓ-ਟੈਗ ਕੀਤੀ ਫ਼ੋਟੋ ਲਾਜ਼ਮੀ ਹੈ।",
      "uploadProofTitle": "ਕੰਮ ਪੂਰਾ ਹੋਣ ਦੀ ਫ਼ੋਟੋ ਅੱਪਲੋਡ ਕਰੋ (ਫੀਲਡ ਟੀਮ / ਠੇਕੇਦਾਰ)"
    },
    "footer": {
      "attribution": "© 2026 ਆਵਾਸ ਅਤੇ ਸ਼ਹਿਰੀ ਮਾਮਲੇ ਮੰਤਰਾਲਾ (MoHUA), ਭਾਰਤ ਸਰਕਾਰ। Tech4Society 2026 (NagarDrishti) ਲਈ ਡਿਜ਼ਾਈਨ ਕੀਤਾ ਗਿਆ।",
      "categoriesHeading": "ਨਾਗਰਿਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਖੇਤਰ",
      "digitalIndia": "ਡਿਜੀਟਲ ਇੰਡੀਆ ਪਹਿਲਕਦਮੀ • ਰਾਸ਼ਟਰੀ ਸ਼ਹਿਰੀ ਨਵੀਨਤਾ ਢਾਂਚਾ (NUIS)",
      "disclaimer": "Tech4Society 2026 (ਸਮਾਰਟ ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਨਿਗਰਾਨੀ) ਲਈ ਅਧਿਕਾਰਤ ਪ੍ਰੋਟੋਟਾਈਪ। ਸਾਰਾ ਡਾਟਾ ਪ੍ਰਦਰਸ਼ਨ ਦੇ ਉਦੇਸ਼ਾਂ ਲਈ ਹੈ।",
      "helplineHeading": "ਰਾਸ਼ਟਰੀ ਨਗਰ ਨਿਗਮ ਹੈਲਪਲਾਈਨ",
      "helplineSub": "24x7 ਨਾਗਰਿਕ ਕਾਲ ਸੈਂਟਰ ਅਤੇ ਐਮਰਜੈਂਸੀ ਕੰਟਰੋਲ ਰੂਮ",
      "lastUpdated": "ਪੋਰਟਲ ਆਖਰੀ ਵਾਰ ਅੱਪਡੇਟ:",
      "linkCharter": "MoHUA ਮਿਆਰੀ ਸੰਚਾਲਨ ਨਿਰਦੇਸ਼",
      "linkGuidelines": "ਨਾਗਰਿਕ ਸੇਵਾ ਚਾਰਟਰ",
      "linkPrivacy": "ਡਾਟਾ ਸੁਰੱਖਿਆ ਅਤੇ ਗੋਪਨੀਯਤਾ ਨੀਤੀ",
      "linkTrack": "ਸ਼ਿਕਾਇਤ ਸਥਿਤੀ ਟਰੈਕ ਕਰੋ",
      "nic": "ਰਾਸ਼ਟਰੀ ਸੂਚਨਾ ਵਿਗਿਆਨ ਕੇਂਦਰ (NIC) ਅਤੇ ਸ਼ਹਿਰੀ ਮਾਮਲੇ ਮੰਤਰਾਲਾ ਦੁਆਰਾ ਵਿਕਸਤ",
      "portalDesc": "ਆਵਾਸ ਅਤੇ ਸ਼ਹਿਰੀ ਮਾਮਲੇ ਮੰਤਰਾਲਾ (MoHUA) ਲਈ ਏਆਈ, ਕੰਪਿਊਟਰ ਵਿਜ਼ਨ ਅਤੇ ਜੀਆਈਐਸ ਨਿਵਾਰਣ ਦੁਆਰਾ ਸੰਚਾਲਿਤ ਰਾਸ਼ਟਰੀ ਸਮਾਰਟ ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਨਿਗਰਾਨੀ ਪੋਰਟਲ।",
      "quickLinksHeading": "ਤੁਰੰਤ ਸਰਕਾਰੀ ਲਿੰਕ"
    },
    "hero": {
      "badge": "ਸਰਗਰਮ ਰਾਸ਼ਟਰੀ ਨਾਗਰਿਕ ਮਿਸ਼ਨ • ਸਵੱਛ ਭਾਰਤ ਅਤੇ ਸਮਾਰਟ ਸਿਟੀਜ਼ 2.0",
      "reportBtn": "ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ",
      "statsActive": "ਸਰਗਰਮ ਕਾਰਜ ਆਦੇਸ਼",
      "statsActiveSub": "14 ਨਗਰ ਨਿਗਮ ਵਾਰਡ",
      "statsQuality": "ਨਾਗਰਿਕ ਸੰਤੁਸ਼ਟੀ",
      "statsQualitySub": "⭐ 4.8 / 5.0 ਰੇਟਿੰਗ",
      "statsResolved": "ਇਸ ਹਫ਼ਤੇ ਹੱਲ ਕੀਤੇ",
      "statsResolvedSub": "✓ 100% ਪ੍ਰਮਾਣਿਤ",
      "statsSla": "ਔਸਤ ਹੱਲ ਸਮਾਂ",
      "statsSlaSub": "⚡ MoHUA SLA ਮਿਆਰ",
      "subtitle": "ਸੜਕਾਂ ਦੇ ਟੋਏ, ਖ਼ਰਾਬ ਲਾਈਟਾਂ, ਸੀਵਰੇਜ ਓਵਰਫਲੋਅ ਅਤੇ ਸਫ਼ਾਈ ਸਮੱਸਿਆਵਾਂ ਦੀ ਤੁਰੰਤ ਰਿਪੋਰਟ ਕਰੋ। ਸਾਡਾ ਕੰਪਿਊਟਰ ਵਿਜ਼ਨ ਮਾਡਲ ਗੰਭੀਰਤਾ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ, ਜੀਆਈਐੱਸ ਹੌਟਸਪੌਟ ਮੈਪ ਕਰਦਾ ਹੈ ਅਤੇ ਸੰਬੰਧਿਤ ਟੀਮਾਂ ਨੂੰ ਤੁਰੰਤ ਸੂਚਿਤ ਕਰਦਾ ਹੈ।",
      "title": "ਏਆਈ-ਅਧਾਰਿਤ ਨਾਗਰਿਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਪਛਾਣ ਅਤੇ ਤੁਰੰਤ ਹੱਲ",
      "trackBtn": "ਟਿਕਟ ਆਈਡੀ ਨਾਲ ਟ੍ਰੈਕ ਕਰੋ",
      "officialBadge": "ਸਰਗਰਮ ਰਾਸ਼ਟਰੀ ਨਾਗਰਿਕ ਮਿਸ਼ਨ • ਸਵੱਛ ਭਾਰਤ ਅਤੇ ਸਮਾਰਟ ਸਿਟੀ 2.0"
    },
    "insights": {
      "alert1Sub": "ਜਲੰਧਰ-ਫਗਵਾੜਾ ਨੈਸ਼ਨਲ ਹਾਈਵੇਅ 'ਤੇ 1.8 ਕਿਲੋਮੀਟਰ ਦੇ ਘੇਰੇ ਵਿੱਚ ਸੜਕ ਅਤੇ ਲਾਈਟਾਂ ਦੇ ਨੁਕਸਾਨ ਦੀ ਉੱਚ ਘਣਤਾ ਦਰਜ ਕੀਤੀ ਗਈ।",
      "alert1Title": "ਸਥਾਨਿਕ ਖ਼ਰਾਬੀ ਕਲੱਸਟਰ ਅਲਰਟ: ਜੀ.ਟੀ. ਰੋਡ ਕਾਰੀਡੋਰ",
      "alert2Sub": "ਮੌਸਮ ਟੈਲੀਮੈਟਰੀ ਅਗਲੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ 45 ਮਿਲੀਮੀਟਰ ਮੀਂਹ ਦਾ ਸੰਕੇਤ ਦਿੰਦੀ ਹੈ। ਵਾਰਡ 06 ਵਿੱਚ ਗਾਰ ਕਾਰਨ 88% ਗੰਭੀਰ ਜਲ-ਜਮਾਓ ਦਾ ਖ਼ਤਰਾ।",
      "alert2Title": "ਭਵਿੱਖਬਾਣੀ ਚੇਤਾਵਨੀ: ਵਾਰਡ 06 ਬਰਸਾਤੀ ਨਾਲਾ",
      "alert3Sub": "ਵਾਰਡ 08 ਵਿੱਚ ਬਿਜਲੀ ਦੀਆਂ 3 ਖ਼ਰਾਬੀਆਂ ਨੂੰ ਇਕੱਠੇ ਠੀਕ ਕਰਨ ਨਾਲ ਗਰਿੱਡ ਟੀਮ ਦੇ 42 ਮਿੰਟ ਬਚਣਗੇ।",
      "alert3Title": "ਰੂਟ ਸਹਿ-ਭੇਜਣ ਸੁਧਾਰ",
      "deptPower": "ਸਟ੍ਰੀਟ ਲਾਈਟਿੰਗ ਅਤੇ ਬਿਜਲੀ ਵਿੰਗ",
      "deptPwd": "ਲੋਕ ਨਿਰਮਾਣ ਵਿਭਾਗ (ਸੜਕਾਂ)",
      "deptSanitation": "ਮਿਊਂਸੀਪਲ ਸਫ਼ਾਈ ਡਾਇਰੈਕਟੋਰੇਟ",
      "deptWater": "ਜਲ ਸਪਲਾਈ ਅਤੇ ਸੀਵਰੇਜ ਬੋਰਡ",
      "scorecardTitle": "ਜ਼ੋਨਲ ਡਾਇਰੈਕਟੋਰੇਟ ਐਸਐਲਏ ਕਾਰਗੁਜ਼ਾਰੀ ਅਤੇ ਸੰਤੁਸ਼ਟੀ ਸਕੋਰਕਾਰਡ",
      "subtitle": "ਸਵੈਚਾਲਿਤ ਕਾਰੀਡੋਰ ਕਲੱਸਟਰਿੰਗ, ਮੌਸਮ ਜੋਖਮ ਭਵਿੱਖਬਾਣੀ ਅਤੇ ਰੂਟ ਸੁਧਾਰ",
      "title": "ਕਾਰਜਕਾਰੀ ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਭਵਿੱਖਬਾਣੀ ਟੈਲੀਮੈਟਰੀ",
      "barTitle": "ਕਾਰਜਕਾਰੀ ਏਆਈ ਇਨਸਾਈਟਸ ਅਤੇ ਭਵਿੱਖਬਾਣੀ"
    },
    "introModal": {
      "continueGuest": "ਮਹਿਮਾਨ ਨਾਗਰਿਕ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ (ਪੋਰਟਲ ਦੇਖੋ)",
      "f1Desc": "ਮੋਬਾਈਲ 'ਤੇ ਹੀ ਤੁਰੰਤ ਨੁਕਸ ਵਰਗੀਕਰਣ, ਸ਼ੁੱਧਤਾ ਰੇਟਿੰਗ ਅਤੇ ਬਹੁ-ਖ਼ਤਰਾ ਪਛਾਣ।",
      "f1Title": "ਏਆਈ ਐਜ ਵਿਜ਼ਨ",
      "f2Desc": "ਭੌਤਿਕ ਨੁਕਸਾਨ, ਜਨਤਕ ਸੁਰੱਖਿਆ, ਨਾਗਰਿਕ ਸਮਰਥਨ ਅਤੇ ਕਾਨੂੰਨੀ ਸਮੇਂ 'ਤੇ ਅਧਾਰਿਤ 5-ਕਾਰਕ ਸਕੋਰ।",
      "f2Title": "ਤਰਜੀਹ ਇੰਜਣ",
      "f3Desc": "ਨੇੜਲੀਆਂ ਇਕੋ ਜਿਹੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਦੀ ਪਛਾਣ ਅਤੇ 'ਮੈਂ ਵੀ' ਸਮਰਥਨ ਦੇ ਕੇ ਮਿਉਂਸਪਲ ਕਤਾਰ ਵਿੱਚ ਦੁਹਰਾਓ ਰੋਕੋ।",
      "f3Title": "ਸਮਾਰਟ ਇਕੱਠ",
      "f4Desc": "ਠੇਕੇਦਾਰ ਵੱਲੋਂ ਕੰਮ ਪਹਿਲਾਂ/ਬਾਅਦ ਦੇ ਫ਼ੋਟੋ ਸਬੂਤ ਅਤੇ ਨਾਗਰਿਕਾਂ ਵੱਲੋਂ ਹੱਲ ਪ੍ਰਵਾਨਗੀ ਜਾਂ ਮੁੜ ਖੋਲ੍ਹਣ ਦੀ ਸੁਵਿਧਾ।",
      "f4Title": "ਸਮਾਜਿਕ ਆਡਿਟ ਅਤੇ ਤਸਦੀਕ",
      "govHeading": "ਆਵਾਸ ਅਤੇ ਸ਼ਹਿਰੀ ਮਾਮਲੇ ਮੰਤਰਾਲਾ (MoHUA) • ਭਾਰਤ ਸਰਕਾਰ",
      "hackathonTag": "Tech4Society 2026 • ਸਮੱਸਿਆ ਵੇਰਵਾ: NagarDrishti",
      "loginMobileLabel": "ਮੋਬਾਈਲ ਨੰਬਰ / ਆਧਾਰ ਵਰਚੁਅਲ ਆਈਡੀ",
      "loginMobilePlaceholder": "10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਜਾਂ ਆਧਾਰ VID ਦਰਜ ਕਰੋ",
      "loginOfficerLabel": "ਸਰਕਾਰੀ ਕਰਮਚਾਰੀ ਆਈਡੀ / ਪਰਿਚੈ SSO",
      "loginOfficerPlaceholder": "ਉਦਾ. NIC-MOHUA-84920",
      "otpBtn": "ਸੁਰੱਖਿਅਤ ਓਟੀਪੀ ਜਨਰੇਟ ਕਰੋ ਅਤੇ ਦਾਖਲ ਹੋਵੋ",
      "portalMission": "ਇੱਕ ਉੱਨਤ ਏਆਈ-ਅਧਾਰਿਤ ਮਿਉਂਸਪਲ ਇੰਟੈਲੀਜੈਂਸ ਪਲੇਟਫਾਰਮ ਜੋ ਨਾਗਰਿਕਾਂ ਨੂੰ ਮੌਕੇ 'ਤੇ ਨੁਕਸ ਦੀ ਪਛਾਣ ਨਾਲ ਰਿਪੋਰਟ ਕਰਨ ਅਤੇ ਅਧਿਕਾਰੀਆਂ ਨੂੰ ਪਾਰਦਰਸ਼ੀ ਤਰਜੀਹ ਇੰਜਣ ਰਾਹੀਂ ਮੁਰੰਮਤ ਸ਼ਡਿਊਲ ਕਰਨ ਦੇ ਯੋਗ ਬਣਾਉਂਦਾ ਹੈ।",
      "portalSubtitle": "ਸਮਾਰਟ ਪਬਲਿਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਨਿਗਰਾਨੀ ਅਤੇ ਹੱਲ ਪ੍ਰਣਾਲੀ",
      "quickDemoCitizen": "⚡ ਡੈਮੋ ਨਾਗਰਿਕ ਵਜੋਂ ਤੁਰੰਤ ਲੌਗਇਨ (ਅਮਿਤ ਸ਼ਰਮਾ, ਵਾਰਡ 7)",
      "quickDemoCrew": "⚡ ਫੀਲਡ ਟੀਮ ਵਜੋਂ ਲੌਗਇਨ (ਸੁਰੇਸ਼ ਕੁਮਾਰ, ਰੈਪਿਡ ਸਕੁਐਡ 3)",
      "quickDemoOfficer": "⚡ ਕਾਰਜਕਾਰੀ ਇੰਜੀਨੀਅਰ ਵਜੋਂ ਲੌਗਇਨ (ਇੰਜੀ. ਰਾਜੇਸ਼ ਵਰਮਾ, PWD)",
      "selectLangTitle": "ਪੋਰਟਲ ਭਾਸ਼ਾ ਚੁਣੋ / Select Language / भाषा चुनें:",
      "tabCitizen": "ਨਾਗਰਿਕ ਲੌਗਇਨ",
      "tabOfficer": "ਮਿਊਂਸੀਪਲ ਅਧਿਕਾਰੀ / ਇੰਜੀਨੀਅਰ",
      "welcomeTitle": "ਨਗਰ ਦ੍ਰਿਸ਼ਟੀ (NagarDrishti) ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ"
    },
    "map": {
      "heatmapMode": "🔥 ਖ਼ਤਰਾ ਹੀਟਮੈਪ",
      "heatmapTitle": "ਖ਼ਤਰਾ ਘਣਤਾ ਹੀਟਮੈਪ",
      "inspectCluster": "ਕਲੱਸਟਰ ਰਿਕਾਰਡ ਦੇਖੋ →",
      "inspectWorkOrder": "ਕਾਰਜ ਆਦੇਸ਼ ਦੇਖੋ →",
      "lowCluster": "ਘੱਟ ਜੋਖਮ (<65)",
      "moderateCluster": "ਦਰਮਿਆਨਾ ਜੋਖਮ (65–85)",
      "panBengaluru": "💻 ਬੰਗਲੌਰ",
      "panDelhi": "🏢 ਦਿੱਲੀ ਐਨਸੀਆਰ",
      "panIndia": "🇮🇳 ਭਾਰਤ ਓਵਰਵਿਊ",
      "panKolkata": "🏛️ ਕੋਲਕਾਤਾ",
      "panLpu": "📍 ਐਲਪੀਯੂ ਜੀ.ਟੀ. ਰੋਡ",
      "panMumbai": "🏙️ ਮੁੰਬਈ",
      "pinsMode": "📍 ਸਥਾਨ ਪਿੰਨ",
      "pinsTitle": "ਕਲੱਸਟਰ ਪਿੰਨ ਨਕਸ਼ਾ",
      "quickJumpsTitle": "ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਖੇਤਰਾਂ 'ਤੇ ਤੁਰੰਤ ਜਾਓ:",
      "severeCluster": "ਬਹੁਤ ਗੰਭੀਰ ਕਲੱਸਟਰ (>85 ਤਰਜੀਹ)",
      "spectrumTitle": "ਸਥਾਨਿਕ ਖ਼ਤਰਾ ਤੀਬਰਤਾ ਸਪੈਕਟ੍ਰਮ:",
      "subtitle": "ਜਲੰਧਰ, ਫਗਵਾੜਾ ਅਤੇ ਐਲਪੀਯੂ ਹਾਈਵੇ ਕਾਰੀਡੋਰ 'ਤੇ ਅਸਲ ਸਮੇਂ ਦੀ ਵੰਡ",
      "title": "ਜੀਆਈਐੱਸ ਸ਼ਹਿਰੀ ਬੁਨਿਆਦੀ ਢਾਂਚਾ"
    },
    "misuse": {
      "badgeTitle": "ਸੱਚਾਈ ਅਤੇ ਦੁਰਵਰਤੋਂ ਸੁਰੱਖਿਆ",
      "confirmBtn": "✓ ਪ੍ਰਮਾਣਿਕਤਾ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
      "confirmedToast": "ਨਾਗਰਿਕ ਰਿਪੋਰਟ ਦੀ ਪ੍ਰਮਾਣਿਕਤਾ ਤਸਦੀਕ ਕੀਤੀ ਗਈ।",
      "filterMisuse": "⚠️ ਦੁਰਵਰਤੋਂ ਸਮੀਖਿਆ ਕਤਾਰ",
      "flagBtn": "⚠️ ਦੁਰਵਰਤੋਂ ਆਡਿਟ ਲਈ ਮਾਰਕ ਕਰੋ",
      "flaggedText": "⚠️ ਦੁਰਵਰਤੋਂ ਅਤੇ ਆਡਿਟ ਸਮੀਖਿਆ ਲਈ ਚਿੰਨ੍ਹਿਤ",
      "flaggedToast": "ਮਾਮਲਾ ਮਿਊਂਸਪਲ ਆਡਿਟ ਸਮੀਖਿਆ ਲਈ ਚਿੰਨ੍ਹਿਤ ਕੀਤਾ ਗਿਆ।",
      "scoreLabel": "ਪ੍ਰਮਾਣਿਕਤਾ ਸਕੋਰ:",
      "scoreSuffix": "ਪ੍ਰਮਾਣਿਕਤਾ",
      "verifiedText": "✅ ਪ੍ਰਮਾਣਿਤ ਅਸਲ ਨਾਗਰਿਕ ਰਿਪੋਰਟ"
    },
    "officerAiSearch": {
      "aiSummaryTitle": "🧠 MoHUA ਏਆਈ ਕੁਦਰਤੀ ਭਾਸ਼ਾ ਸਿੱਟਾ:",
      "askAiBtn": "✨ ਏਆਈ ਨੂੰ ਪੁੱਛੋ",
      "badge": "ਏਆਈ ਸਹਾਇਕ",
      "clearQuery": "ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ",
      "placeholder": "ਆਮ ਬੋਲਚਾਲ ਵਿੱਚ ਖੋਜੋ (ਜਿਵੇਂ 'ਵਾਰਡ 12 ਵਿੱਚ ਖਤਰਨਾਕ ਟੋਏ', 'LPU ਨੇੜੇ ਪਾਣੀ ਭਰਨਾ', '12 ਘੰਟਿਆਂ ਤੋਂ ਘੱਟ ਸਮਾਂ')...",
      "queryTag1": "🔥 ਖਤਰਨਾਕ ਟੋਏ (ਵਾਰਡ 12)",
      "queryTag2": "⏳ ਕਾਨੂੰਨੀ ਸਮਾਂ-ਸੀਮਾ < 12h",
      "queryTag3": "👥 ਵੱਡਾ ਜਨਤਕ ਸਮਰਥਨ",
      "queryTag4": "🌊 ਸੀਵਰੇਜ ਅਤੇ ਡਰੇਨੇਜ",
      "queryTag5": "🗑️ ਕੂੜਾ ਸੰਵੇਦਨਸ਼ੀਲ ਖੇਤਰ",
      "quickQueries": "ਤੁਰੰਤ ਸਵਾਲ:",
      "resultsFound": "ਏਆਈ ਫਿਲਟਰ ਨਾਲ ਮੇਲ ਖਾਂਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ",
      "subtitle": "ਸ਼ਿਕਾਇਤਾਂ, ਹੌਟਸਪੌਟਸ ਅਤੇ ਸਮਾਂ-ਸੀਮਾ ਵਿੱਚ ਆਮ ਭਾਸ਼ਾ ਖੋਜ",
      "title": "MoHUA ਮਿਊਂਸਪਲ ਏਆਈ ਕੋ-ਪਾਇਲਟ ਅਤੇ ਪ੍ਰਸ਼ਨ ਗਰਿੱਡ",
      "btnSearch": "ਏਆਈ ਤੋਂ ਪੁੱਛੋ",
      "resultBadge": "ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਫਿਲਟਰ ਲਾਗੂ"
    },
    "patrolMode": {
      "completedBadge": "ਪੜਾਅ ਪ੍ਰਮਾਣਿਤ ਅਤੇ ਪੂਰਾ",
      "crewRecommended": "ਸਿਫਾਰਸ਼ੀ ਕਾਰਜ ਦਸਤਾ:",
      "exitPatrol": "ਗਸ਼ਤ ਮੋਡ ਤੋਂ ਬਾਹਰ ਨਿਕਲੋ",
      "markComplete": "ਮੁਰੰਮਤ ਪ੍ਰਮਾਣਿਤ ਕਰਕੇ ਪੂਰਾ ਕਰੋ",
      "navGoogle": "Google Maps ਰਾਹੀਂ ਨੈਵੀਗੇਟ ਕਰੋ ↗",
      "navOsm": "OpenStreetMap ਵਿੱਚ ਖੋਲ੍ਹੋ ↗",
      "navTab": "ਖੇਤਰੀ ਗਸ਼ਤ ਮੋਡ",
      "offlineNotice": "📡 ਆਫ਼ਲਾਈਨ ਸਿੰਕ ਚਾਲੂ: ਡਾਟਾ ਸਥਾਨਕ ਤੌਰ ਤੇ ਸੁਰੱਖਿਅਤ ਹੈ ਅਤੇ ਇੰਟਰਨੈਟ ਜੁੜਨ ਤੇ ਸਿੰਕ ਹੋ ਜਾਵੇਗਾ।",
      "resolutionNotes": "ਕਾਰਜ ਹੱਲ ਵੇਰਵਾ",
      "startPatrol": "ਗਸ਼ਤ ਰੂਟ ਸ਼ੁਰੂ ਕਰੋ",
      "stop": "ਪੜਾਅ",
      "stopsCount": "ਨਿਰੀਖਣ ਪੜਾਅ",
      "subtitle": "ਜ਼ਮੀਨੀ ਮੁਰੰਮਤ ਟੀਮਾਂ ਲਈ ਅਨੁਕੂਲਿਤ ਕਾਰਜ ਮਾਰਗ ਅਤੇ ਨੈਵੀਗੇਸ਼ਨ",
      "title": "ਫੀਲਡ ਸਕੁਐਡ ਗਸ਼ਤ ਰੂਟ (~300 ਮੀਟਰ ਕਲੱਸਟਰ)",
      "uploadAfter": "ਮੁਰੰਮਤ ਤੋਂ ਬਾਅਦ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ"
    },
    "qrTags": {
      "printBtn": "ਸੰਪਤੀ ਕਿਊਆਰ ਟੈਗ ਪ੍ਰਿੰਟ ਕਰੋ (A4)",
      "printInstructions": "ਇਹਨਾਂ ਕਿਊਆਰ ਟੈਗਾਂ ਨੂੰ ਪ੍ਰਿੰਟ ਕਰਕੇ ਭੌਤਿਕ ਨਾਗਰਿਕ ਸੰਪਤੀਆਂ ਤੇ ਲਗਾਓ। ਨਾਗਰਿਕ ਇਸ ਨੂੰ ਸਕੈਨ ਕਰਕੇ ਪਹਿਲਾਂ ਤੋਂ ਭਰੇ ਫਾਰਮ ਨਾਲ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰ ਸਕਦੇ ਹਨ।",
      "printNow": "🖨️ ਸਾਰੇ ਟੈਗ ਪ੍ਰਿੰਟ ਕਰੋ (A4)",
      "printTitle": "MoHUA ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸੰਪਤੀ ਕਿਊਆਰ ਟੈਗ (ਪ੍ਰਿੰਟ ਯੋਗ A4 ਸ਼ੀਟ)",
      "scanBtn": "ਸੰਪਤੀ ਕਿਊਆਰ ਸਕੈਨ ਕਰੋ",
      "scanSubtitle": "ਖੰਭੇ, ਕੂੜੇਦਾਨ ਜਾਂ ਸੀਵਰ ਤੇ ਲੱਗੇ ਕਿਊਆਰ ਟੈਗ ਵੱਲ ਕੈਮਰਾ ਕੇਂਦਰਿਤ ਕਰੋ",
      "scanTitle": "ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸੰਪਤੀ ਕਿਊਆਰ ਟੈਗ ਸਕੈਨ ਕਰੋ",
      "tagVerified": "ਪ੍ਰਮਾਣਿਤ ਸੰਪਤੀ ਕਿਊਆਰ ਟੈਗ:"
    },
    "rateFix": {
      "alreadyRated": "ਨਾਗਰਿਕ ਰੇਟਿੰਗ ਦਰਜ",
      "feedbackPlaceholder": "ਮੁਰੰਮਤ ਦੀ ਗੁਣਵੱਤਾ ਬਾਰੇ ਫੀਡਬੈਕ ਸਾਂਝੀ ਕਰੋ (ਜਿਵੇਂ ਸੜਕ ਦੀ ਸਤ੍ਹਾ, ਮਲਬਾ ਹਟਾਉਣਾ, ਮਜ਼ਬੂਤੀ)...",
      "ratingBadge": "ਨਾਗਰਿਕ ਸੰਤੁਸ਼ਟੀ",
      "ratingSuccess": "ਧੰਨਵਾਦ! ਤੁਹਾਡੀ ਰੇਟਿੰਗ ਅਤੇ ਸਮਾਜਿਕ ਆਡਿਟ ਫੀਡਬੈਕ ਦਰਜ ਕਰ ਲਈ ਗਈ ਹੈ।",
      "star1": "ਬਹੁਤ ਮਾੜਾ",
      "star2": "ਮਾੜਾ",
      "star3": "ਔਸਤ",
      "star4": "ਚੰਗਾ",
      "star5": "ਬਹੁਤ ਵਧੀਆ",
      "starsPrompt": "ਮੌਕੇ ਤੇ ਇਸ ਭੌਤਿਕ ਮੁਰੰਮਤ ਕਾਰਜ ਤੋਂ ਤੁਸੀਂ ਕਿੰਨੇ ਸੰਤੁਸ਼ਟ ਹੋ?",
      "submitRatingBtn": "ਨਾਗਰਿਕ ਰੇਟਿੰਗ ਅਤੇ ਫੀਡਬੈਕ ਦਰਜ ਕਰੋ",
      "title": "ਮੁਰੰਮਤ ਅਤੇ ਸੇਵਾ ਗੁਣਵੱਤਾ ਦਾ ਮੁਲਾਂਕਣ ਕਰੋ"
    },
    "reportModal": {
      "aiAutoAnalyzed": "ਤਸਵੀਰ ਅਤੇ ਵੇਰਵੇ ਦੇ ਆਧਾਰ 'ਤੇ ਆਟੋਮੈਟਿਕ ਵਿਸ਼ਲੇਸ਼ਣ",
      "aiCardTitle": "ਏਆਈ ਕੰਪਿਊਟਰ ਵਿਜ਼ਨ ਜਾਂਚ ਅਤੇ ਮੁਲਾਂਕਣ",
      "aiCategory": "ਪਛਾਣੀ ਗਈ ਸ਼੍ਰੇਣੀ",
      "aiConfidence": "ਏਆਈ ਸ਼ੁੱਧਤਾ",
      "aiConfirmAdjust": "ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਏਆਈ ਸ਼੍ਰੇਣੀਕਰਨ ਦੀ ਸਮੀਖਿਆ ਜਾਂ ਤਬਦੀਲੀ ਕਰੋ:",
      "aiSeverity": "ਅਨੁਮਾਨਿਤ ਗੰਭੀਰਤਾ",
      "areaDetected": "ਪਛਾਣਿਆ ਖੇਤਰ",
      "autoGpsBtn": "ਮੌਜੂਦਾ GPS ਪਤਾ ਕਰੋ",
      "categorySelectionLabel": "ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸ਼੍ਰੇਣੀ ਚੁਣੋ:",
      "categorySelectionSub": "ਸ਼੍ਰੇਣੀ ਚੁਣੋ ਜਾਂ ਵੇਰਵੇ/ਫੋਟੋ ਤੋਂ ਏਆਈ ਦੁਆਰਾ ਸਵੈ-ਪਛਾਣ ਕਰਵਾਓ",
      "citizenType": "ਨਾਗਰਿਕ / ਸਥਾਨਕ ਨਿਵਾਸੀ",
      "clearDraft": "ਡਰਾਫਟ ਸਾਫ਼ ਕਰੋ",
      "compressSuccess": "ਫੋਟੋ ਸਫਲਤਾਪੂਰਵਕ ਅਨੁਕੂਲਿਤ (JPEG 0.8)",
      "copyIdBtn": "ਆਈਡੀ ਕਾਪੀ ਕਰੋ",
      "descLabel": "ਫੀਲਡ ਨੋਟਸ / ਨਾਗਰਿਕ ਵੇਰਵਾ:",
      "descPlaceholder": "ਖ਼ਰਾਬੀ ਦਾ ਆਕਾਰ (ਡੂੰਘਾਈ/ਲੰਬਾਈ ਮੀਟਰ ਜਾਂ ਸੈਂਟੀਮੀਟਰ ਵਿੱਚ), ਖ਼ਤਰੇ ਅਤੇ ਪ੍ਰਭਾਵ ਦਾ ਵੇਰਵਾ ਦਿਓ...",
      "detailsTitle": "ਸਮੱਸਿਆ ਦਾ ਸਿਰਲੇਖ ਅਤੇ ਵੇਰਵਾ",
      "draftRestored": "ਅਣਸੇਵ ਕੀਤਾ ਡਰਾਫਟ ਰਿਪੋਰਟ ਬਹਾਲ ਕੀਤੀ ਗਈ",
      "draftSaved": "ਡਰਾਫਟ ਸਵੈਚਲਿਤ ਤੌਰ ਤੇ ਸੁਰੱਖਿਅਤ ਕੀਤਾ ਗਿਆ",
      "dragPinTip": "ਸਹੀ ਥਾਂ ਨਿਸ਼ਾਨਬੱਧ ਕਰਨ ਲਈ ਪਿੰਨ ਖਿੱਚੋ ਜਾਂ ਨਕਸ਼ੇ 'ਤੇ ਕਲਿੱਕ ਕਰੋ",
      "fieldStaffType": "ਮਿਊਂਸੀਪਲ ਫੀਲਡ ਇੰਸਪੈਕਟਰ",
      "hazardBioWaste": "ਸੜਦਾ ਕੂੜਾ / ਬਿਮਾਰੀ ਫੈਲਣ ਦਾ ਖ਼ਤਰਾ",
      "hazardCaveIn": "ਡੂੰਘਾ ਟੋਆ / ਧਸੀ ਹੋਈ ਸੜਕ (>15 ਸੈ.ਮੀ. ਡੂੰਘਾਈ)",
      "hazardCollapse": "ਢਾਂਚਾਗਤ ਕੰਧ ਡਿੱਗਣ ਦਾ ਖ਼ਤਰਾ",
      "hazardContam": "ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੀ ਪਾਈਪ ਵਿੱਚ ਗੰਦਗੀ",
      "hazardShock": "ਨੰਗੀ ਬਿਜਲੀ ਦੀ ਤਾਰ / ਕਰੰਟ ਦਾ ਖ਼ਤਰਾ",
      "hazardWaterlog": "ਸੀਵਰ ਓਵਰਫਲੋਅ / ਗੰਦਾ ਪਾਣੀ ਭਰਨਾ",
      "hazardsChecklistLabel": "ਪਛਾਣੇ ਗਏ ਜਨਤਕ ਖ਼ਤਰੇ ਅਤੇ ਭੌਤਿਕ ਪ੍ਰਭਾਵ ਚਿੰਨ੍ਹਿਤ ਕਰੋ:",
      "issueTitleLabel": "ਸਮੱਸਿਆ ਦਾ ਸਿਰਲੇਖ:",
      "issueTitlePlaceholder": "ਉਦਾ. ਸੜਕ 'ਤੇ ਡੂੰਘਾ ਟੋਆ ਜਿਸ ਕਾਰਨ ਆਵਾਜਾਈ ਪ੍ਰਭਾਵਿਤ ਹੋ ਰਹੀ ਹੈ",
      "landmarkLabel": "ਸੜਕ ਦਾ ਨਾਮ / ਨੇੜਲਾ ਲੈਂਡਮਾਰਕ:",
      "landmarkPlaceholder": "ਉਦਾ. ਮੁੱਖ ਡਾਕਘਰ ਨੇੜੇ, ਮਾਡਲ ਟਾਊਨ ਬਾਜ਼ਾਰ",
      "latLngLabel": "ਵਿਥਕਾਰ / ਲੰਬਕਾਰ ਕੋਆਰਡੀਨੇਟਸ:",
      "locationTitle": "ਜੀਓਟੈਗ ਕੀਤੀ ਘਟਨਾ ਵਾਲੀ ਥਾਂ",
      "photosCount": "ਫ਼ੋਟੋਆਂ ਨੱਥੀ",
      "photosDrop": "ਫ਼ੋਟੋਆਂ ਇੱਥੇ ਖਿੱਚੋ ਜਾਂ ਬ੍ਰਾਊਜ਼ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ",
      "photosNote": "JPG, PNG, WEBP ਸਮਰਥਿਤ (ਵੱਧ ਤੋਂ ਵੱਧ 5MB)। ਮਲਟੀ-ਫ਼ੋਟੋ ਅੱਪਲੋਡ ਸਮਰਥਿਤ।",
      "photosTitle": "ਖ਼ਰਾਬੀ ਦੀਆਂ ਫ਼ੋਟੋਆਂ (1 ਜਾਂ ਵੱਧ ਅੱਪਲੋਡ ਕਰੋ)",
      "presetsLabel": "ਤੁਰੰਤ ਚੋਣ ਵਿਕਲਪ:",
      "removePhoto": "ਹਟਾਓ",
      "reporterNameLabel": "ਰਿਪੋਰਟਰ ਦਾ ਨਾਮ (ਵਿਕਲਪਿਕ):",
      "reporterNamePlaceholder": "ਉਦਾ. ਮਨਪ੍ਰੀਤ ਸਿੰਘ",
      "reporterTypeLabel": "ਰਿਪੋਰਟਰ ਦੀ ਕਿਸਮ:",
      "sampleLights": "ਸਪਾਰਕਿੰਗ ਸਟ੍ਰੀਟ ਲਾਈਟ ਤਾਰ",
      "samplePhotosLabel": "ਜਾਂ ਤੁਰੰਤ ਡੈਮੋ ਲਈ ਨਮੂਨਾ ਫ਼ੋਟੋ ਚੁਣੋ:",
      "sampleRoads": "ਸੜਕ ਦਾ ਡੂੰਘਾ ਟੋਆ",
      "sampleWater": "ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਲੀਕੇਜ",
      "selectAll": "ਸਾਰੇ ਲਾਗੂ ਵਿਕਲਪ ਚੁਣੋ",
      "stepAi": "ਕਦਮ 2/3: ਏਆਈ ਵਿਜ਼ਨ ਅਤੇ ਸ਼੍ਰੇਣੀ ਵਿਸ਼ਲੇਸ਼ਣ ਚੱਲ ਰਿਹਾ ਹੈ",
      "stepCompress": "ਕਦਮ 1/3: ਫੋਟੋ ਨੂੰ ਸੰਕੁਚਿਤ ਅਤੇ ਅਨੁਕੂਲਿਤ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ (1600px)",
      "stepSpatial": "ਕਦਮ 3/3: ਭੂਗੋਲਿਕ 30 ਮੀਟਰ ਨੇੜਤਾ ਅਤੇ ਵਾਰਡ ਮੈਪਿੰਗ",
      "submitBtn": "ਅਧਿਕਾਰਤ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ",
      "subtitle": "ਖ਼ਰਾਬੀ ਦੀਆਂ ਫ਼ੋਟੋਆਂ ਅੱਪਲੋਡ ਕਰੋ, ਕੋਆਰਡੀਨੇਟਸ ਪ੍ਰਾਪਤ ਕਰੋ, ਅਤੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ ਦੇਖੋ",
      "successTitle": "ਸ਼ਿਕਾਇਤ ਸਫਲਤਾਪੂਰਵਕ ਦਰਜ ਕੀਤੀ ਗਈ!",
      "title": "ਨਾਗਰਿਕ ਅਤੇ ਫੀਲਡ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸ਼ਿਕਾਇਤ ਰਜਿਸਟ੍ਰੇਸ਼ਨ",
      "trackNowBtn": "ਹੁਣੇ ਸਥਿਤੀ ਦੇਖੋ",
      "trackingIdNote": "ਤੁਹਾਡੀ ਸ਼ਿਕਾਇਤ ਅਧਿਕਾਰਤ ਟਰੈਕਿੰਗ ਆਈਡੀ ਨਾਲ ਕਮਾਂਡ ਗਰਿੱਡ ਵਿੱਚ ਦਰਜ ਹੋ ਗਈ ਹੈ:",
      "voiceBtn": "ਆਵਾਜ਼ ਨਾਲ ਲਿਖੋ",
      "voiceListening": "ਸੁਣ ਰਹੇ ਹਾਂ... ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਬੋਲੋ",
      "wardLabel": "ਨਗਰ ਨਿਗਮ ਵਾਰਡ / ਜ਼ੋਨ:"
    },
    "rootCause": {
      "clusterWeight": "150 ਮੀਟਰ ਦੇ ਘੇਰੇ ਵਿੱਚ ਆਪਸ ਵਿੱਚ ਜੁੜੇ ਨੁਕਸ:",
      "diagnosisTitle": "ਬੁਨਿਆਦੀ ਢਾਂਚਾਗਤ ਖਰਾਬੀ ਦਾ ਨਿਦਾਨ:",
      "hotspotsLinked": "3 ਹੌਟਸਪੌਟ ਜੁੜੇ ਹੋਏ ਹਨ",
      "remedyTitle": "ਪ੍ਰਣਾਲੀਗਤ ਇੰਜੀਨੀਅਰਿੰਗ ਹੱਲ (ਦੁਹਰਾਓ ਰੋਕਥਾਮ):",
      "subtitle": "ਨੇੜਲੇ ਨਗਰ ਨਿਗਮ ਨੁਕਸ ਕਲੱਸਟਰਾਂ ਵਿੱਚ ਜ਼ਮੀਨਦੋਜ਼ ਖਰਾਬੀ ਦਾ ਆਪਸੀ ਸਬੰਧ",
      "title": "🔬 ਸਥਾਨਕ ਕਲੱਸਟਰ ਅਤੇ ਮੂਲ-ਕਾਰਨ ਵਿਸ਼ਲੇਸ਼ਣ"
    },
    "sectors": {
      "pendingBadge": "ਬਾਕੀ ਕਾਰਜ ਆਦੇਸ਼",
      "subtitle": "ਜੀਓ-ਰੈਫਰੈਂਸਡ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਦਰਜ ਕਰਨ ਲਈ ਸ਼੍ਰੇਣੀ ਚੁਣੋ",
      "title": "ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸੇਵਾਵਾਂ",
      "tapTip": "ਹੇਠਾਂ ਸ਼ਿਕਾਇਤਾਂ ਫਿਲਟਰ ਕਰਨ ਲਈ ਕਿਸੇ ਵੀ ਸ਼੍ਰੇਣੀ 'ਤੇ ਟੈਪ ਕਰੋ"
    },
    "sensitiveZones": {
      "title": "ਸੰਵੇਦਨਸ਼ੀਲ ਨਾਗਰਿਕ ਖੇਤਰ (200 ਮੀਟਰ ਬਫਰ)",
      "toggleHide": "ਸੰਵੇਦਨਸ਼ੀਲ ਖੇਤਰ ਛੁਪਾਓ",
      "toggleShow": "ਸੰਵੇਦਨਸ਼ੀਲ ਖੇਤਰ ਦਿਖਾਓ (200 ਮੀ)",
      "types": {
        "clinic": "ਪ੍ਰਾਇਮਰੀ ਹੈਲਥ ਸੈਂਟਰ / ਡਿਸਪੈਂਸਰੀ",
        "college": "ਕਾਲਜ / ਯੂਨੀਵਰਸਿਟੀ",
        "hospital": "ਹਸਪਤਾਲ / ਐਮਰਜੈਂਸੀ ਕੇਅਰ",
        "school": "ਸਕੂਲ / ਵਿਦਿਅਕ ਸੰਸਥਾ"
      },
      "warningNear": "⚠️ ਉੱਚ-ਸੰਵੇਦਨਸ਼ੀਲ ਖੇਤਰ ਦਾ ਪਤਾ ਲੱਗਾ: {name} ({type}) ਦੇ 200 ਮੀਟਰ ਦੇ ਅੰਦਰ। ਤਰਜੀਹ ਆਟੋਮੈਟਿਕ ਵਧਾਈ ਗਈ।"
    },
    "severities": {
      "Critical": "ਬਹੁਤ ਗੰਭੀਰ",
      "High": "ਉੱਚ",
      "Low": "ਘੱਟ",
      "Medium": "ਦਰਮਿਆਨਾ"
    },
    "severityTiers": {
      "critical": {
        "color": "#DC2626",
        "name": "ਅਤਿ-ਗੰਭੀਰ (Critical)",
        "nextStep": "24 ਘੰਟੇ ਦੇ ਐਮਰਜੈਂਸੀ ਐਸ.ਐਲ.ਏ. ਅਧੀਨ ਕਾਰਜ ਟੀਮ ਰਵਾਨਾ।",
        "shape": "ਅੱਠਭੁਜ / ਹੀਰਾ (!)",
        "shortAction": "ਐਮਰਜੈਂਸੀ 24 ਘੰਟੇ",
        "sla": "ਤੁਰੰਤ ਟੀਮ ਰਵਾਨਾ ਕਰੋ। ਐਸ.ਐਲ.ਏ. 24 ਘੰਟੇ।"
      },
      "high": {
        "color": "#EA580C",
        "name": "ਉੱਚ (High)",
        "nextStep": "ਉਸੇ ਦਿਨ ਤਰਜੀਹ। 6 ਘੰਟੇ ਬਾਅਦ ਕਤਾਰ ਵਿੱਚ ਆਟੋਮੈਟਿਕ ਉੱਪਰ।",
        "shape": "ਵਰਗ (▲)",
        "shortAction": "ਉਸੇ ਦਿਨ (ਆਟੋ ਵਾਧਾ)",
        "sla": "ਉਸੇ ਦਿਨ ਮੁਰੰਮਤ। ਐਸ.ਐਲ.ਏ. 24 ਘੰਟੇ। 6 ਘੰਟੇ ਬਾਅਦ ਆਟੋ-ਤਰਜੀਹ ਵਾਧਾ।"
      },
      "legendTitle": "ਨਕਸ਼ਾ ਗੰਭੀਰਤਾ ਪੱਧਰ ਅਤੇ ਐਸ.ਐਲ.ਏ.",
      "low": {
        "color": "#0D9488",
        "name": "ਆਮ (Low)",
        "nextStep": "ਰੁਟੀਨ ਨਗਰਪਾਲਿਕਾ ਰੱਖ-ਰਖਾਅ ਚੱਕਰ ਵਿੱਚ ਨਿਰਧਾਰਤ।",
        "shape": "ਛੇਭੁਜ (▼)",
        "shortAction": "ਰੁਟੀਨ 14 ਦਿਨ",
        "sla": "ਰੁਟੀਨ ਸਮਾਂ-ਸਾਰਣੀ। ਐਸ.ਐਲ.ਏ. 14 ਦਿਨ।"
      },
      "medium": {
        "color": "#D97706",
        "name": "ਦਰਮਿਆਨਾ (Medium)",
        "nextStep": "ਮੋਬਾਈਲ ਦਸਤੇ ਦੇ ਖੇਤਰੀ ਗਸ਼ਤ ਪ੍ਰੋਗਰਾਮ ਵਿੱਚ ਸ਼ਾਮਲ (7 ਦਿਨ)।",
        "shape": "ਚੱਕਰ (●)",
        "shortAction": "ਸਮੂਹ ਗਸ਼ਤ 7 ਦਿਨ",
        "sla": "ਜ਼ੋਨ ਅਨੁਸਾਰ ਸਮੂਹ ਮੁਰੰਮਤ। ਐਸ.ਐਲ.ਏ. 7 ਦਿਨ।"
      },
      "title": "ਗੰਭੀਰਤਾ ਅਤੇ ਪ੍ਰਤੀਕਿਰਿਆ ਪੱਧਰ"
    },
    "shareAction": {
      "copiedToast": "ਟਰੈਕਿੰਗ ਲਿੰਕ ਕਲਿੱਪਬੋਰਡ ਵਿੱਚ ਕਾਪੀ ਹੋ ਗਿਆ!",
      "copyLinkBtn": "ਟਰੈਕਿੰਗ ਲਿੰਕ ਕਾਪੀ ਕਰੋ",
      "shareBtn": "📤 ਸ਼ਿਕਾਇਤ ਸਾਂਝੀ ਕਰੋ",
      "whatsappBtn": "ਵਟਸਐਪ 'ਤੇ ਸਾਂਝਾ ਕਰੋ"
    },
    "sortOptions": {
      "label": "ਕ੍ਰਮਬੱਧ ਕਰੋ",
      "mostSupported": "ਨਾਗਰਿਕ ਸਮਰਥਨ (ਵੱਧ ਸਮਰਥਕ)",
      "newest": "ਰਿਪੋਰਟ ਸਮਾਂ (ਨਵਾਂ ਪਹਿਲਾਂ)",
      "oldest": "ਰਿਪੋਰਟ ਸਮਾਂ (ਪੁਰਾਣਾ ਪਹਿਲਾਂ)",
      "priority": "ਏਆਈ ਤਰਜੀਹ ਸਕੋਰ (ਸਭ ਤੋਂ ਉੱਚਾ ਪਹਿਲਾਂ)",
      "slaLeft": "ਬਾਕੀ ਸਮਾਂ-ਸੀਮਾ (ਸਭ ਤੋਂ ਜ਼ਰੂਰੀ)"
    },
    "statuses": {
      "Assigned": "ਕਰਮਚਾਰੀਆਂ ਨੂੰ ਸੌਂਪਿਆ",
      "In Progress": "ਕੰਮ ਜਾਰੀ ਹੈ",
      "Pending": "ਪੜਤਾਲ ਬਾਕੀ",
      "Resolved": "ਹੱਲ ਹੋ ਗਿਆ",
      "Submitted": "ਦਰਜ ਕੀਤਾ ਗਿਆ",
      "Verified": "ਏਆਈ ਪ੍ਰਮਾਣਿਤ"
    },
    "stepper": {
      "stage1": "ਦਰਜ ਹੋਈ",
      "stage2": "ਏਆਈ ਪ੍ਰਮਾਣਿਤ",
      "stage3": "ਟੀਮ ਸੌਂਪੀ ਗਈ",
      "stage4": "ਕੰਮ ਚੱਲ ਰਿਹਾ",
      "stage5": "ਹੱਲ ਹੋਇਆ",
      "stage6": "ਨਾਗਰਿਕ ਸੰਤੁਸ਼ਟ ਬੰਦ"
    },
    "threePanel": {
      "emptyDetail": "ਵੇਰਵੇ ਸਹਿਤ ਵਿਸ਼ਲੇਸ਼ਣ, ਏਆਈ ਸਕੋਰ ਅਤੇ ਆਡਿਟ ਕੰਟਰੋਲ ਦੇਖਣ ਲਈ ਸੂਚੀ ਵਿੱਚੋਂ ਟਿਕਟ ਚੁਣੋ ਜਾਂ ਨਕਸ਼ੇ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।",
      "panelDetail": "ਸ਼ਿਕਾਇਤ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਕਾਰਵਾਈ ਡੈਸਕ",
      "panelMap": "ਜੀਆਈਐਸ ਹੌਟਸਪੌਟ ਅਤੇ ਹੀਟਮੈਪ ਨਕਸ਼ਾ",
      "panelQueue": "ਤਰਜੀਹੀ ਕ੍ਰਮਬੱਧ ਸੂਚੀ",
      "tabDetail": "3. ਕਾਰਵਾਈ ਡੈਸਕ",
      "tabMap": "2. ਜੀਆਈਐਸ ਨਕਸ਼ਾ",
      "tabQueue": "1. ਤਰਜੀਹ ਸੂਚੀ",
      "filterQueuePlaceholder": "ਆਈਡੀ, ਵਾਰਡ, ਸਿਰਲੇਖ ਨਾਲ ਫਿਲਟਰ ਕਰੋ..."
    },
    "ticketModal": {
      "afterPhotoLabel": "2. ਠੇਕੇਦਾਰ ਮੁਰੰਮਤ ਸਬੂਤ (ਬਾਅਦ ਵਿੱਚ)",
      "afterPhotoSub": "ਨਾਗਰਿਕ ਦੁਆਰਾ ਦਿੱਤੀ ਫ਼ੋਟੋ ਅਤੇ ਠੇਕੇਦਾਰ ਦੇ ਕੰਮ ਦੇ ਸਬੂਤ ਦੀ ਤੁਲਨਾ",
      "afterPhotoTitle": "ਮੁਰੰਮਤ ਤੋਂ ਬਾਅਦ ਦੀ ਫ਼ੋਟੋ ਅਤੇ ਏਆਈ ਪੜਤਾਲ",
      "auditPrompt": "ਕੀ ਤੁਸੀਂ ਠੇਕੇਦਾਰ ਦੁਆਰਾ ਜ਼ਮੀਨ 'ਤੇ ਕੀਤੀ ਮੁਰੰਮਤ ਤੋਂ ਸੰਤੁਸ਼ਟ ਹੋ?",
      "auditTitle": "ਨਾਗਰਿਕ ਸਮਾਜਿਕ ਆਡਿਟ ਅਤੇ ਗੁਣਵੱਤਾ ਪੜਤਾਲ",
      "auditVerifiedSub": "ਨਾਗਰਿਕ ਨੇ ਮੁਰੰਮਤ ਨੂੰ ਰੇਟਿੰਗ ਦਿੱਤੀ। ਠੇਕੇਦਾਰ ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ ਦਰਜ ਕੀਤੀ ਗਈ।",
      "auditVerifiedTitle": "ਨਾਗਰਿਕ ਆਡਿਟ ਦੁਆਰਾ ਪ੍ਰਮਾਣਿਤ ਅਤੇ ਮਨਜ਼ੂਰ",
      "awaitingAudit": "ਪੜਤਾਲ ਬਾਕੀ",
      "beforePhotoLabel": "1. ਨਾਗਰਿਕ ਮੁੱਢਲਾ ਸਬੂਤ (ਪਹਿਲਾਂ)",
      "cancelReopenBtn": "ਰੱਦ ਕਰੋ",
      "confirmFixBtn": "ਮੁਰੰਮਤ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ (ਸੰਤੁਸ਼ਟ ਹਾਂ)",
      "contractorProofRequired": "ਮੌਕੇ 'ਤੇ ਠੇਕੇਦਾਰ ਦੁਆਰਾ ਫ਼ੋਟੋ ਸਬੂਤ ਲੋੜੀਂਦਾ",
      "contractorProofSub": "ਫ਼ੋਟੋ ਸਬੂਤ ਤੋਂ ਬਿਨਾਂ ਕਾਰਜ ਆਦੇਸ਼ ਬੰਦ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
      "cvMatchBadge": "✓ 96.8% ਸੀਵੀ ਮੇਲ",
      "cvVerifiedBadge": "✓ ਏਆਈ ਕੰਪਿਊਟਰ ਵਿਜ਼ਨ ਆਡਿਟ ਪ੍ਰਮਾਣਿਤ",
      "emergencySla": "ਐਮਰਜੈਂਸੀ 4-ਘੰਟੇ ਸਮਾਂ ਸੀਮਾ",
      "escalateBtn": "ਸੁਪਰਡੈਂਟ ਇੰਜੀਨੀਅਰ ਨੂੰ ਭੇਜੋ →",
      "impactCardSub": "ਪ੍ਰਮਾਣਿਤ ਨਾਗਰਿਕਾਂ ਨੇ ਇਸ ਖ਼ਤਰੇ ਤੋਂ ਸਿੱਧਾ ਪ੍ਰਭਾਵਿਤ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕੀਤੀ ਹੈ।",
      "impactCardTitle": "ਨਾਗਰਿਕ ਪ੍ਰਭਾਵ ਅਤੇ ਭਾਈਚਾਰਕ ਪੁਸ਼ਟੀ",
      "meTooBtn": "ਮੈਨੂੰ ਵੀ ਸਮੱਸਿਆ ਹੈ (+1)",
      "rateQualityLabel": "ਮੁਰੰਮਤ ਗੁਣਵੱਤਾ ਰੇਟਿੰਗ:",
      "reopenAlertSub": "ਨਾਗਰਿਕ ਆਡਿਟ ਫੀਡਬੈਕ:",
      "reopenAlertTitle": "ਸ਼ਿਕਾਇਤ ਮੁੜ ਖੋਲ੍ਹੀ ਗਈ ਅਤੇ ਉੱਚ ਅਧਿਕਾਰੀਆਂ ਨੂੰ ਭੇਜੀ ਗਈ",
      "reopenBoxTitle": "ਸ਼ਿਕਾਇਤ ਮੁੜ ਖੋਲ੍ਹਣ ਦਾ ਫਾਰਮ:",
      "reopenDeptNote": "ਜ਼ੋਨਲ ਕਾਰਜਕਾਰੀ ਇੰਜੀਨੀਅਰ ਅਤੇ MoHUA ਗੁਣਵੱਤਾ ਜਾਂਚ ਵਿੰਗ ਨੂੰ ਸਿੱਧਾ ਭੇਜਿਆ।",
      "reopenReasonPlaceholder": "ਸਮੱਸਿਆ ਦੁਬਾਰਾ ਹੋਣ ਦਾ ਕਾਰਨ ਦੱਸੋ (ਉਦਾ. ਮੀਂਹ ਤੋਂ ਬਾਅਦ ਬੱਜਰੀ ਵਹਿ ਗਈ, ਸੜਕ ਧਸ ਗਈ)...",
      "reopenTriggerBtn": "⚠️ ਸਮੱਸਿਆ ਮੁੜ ਹੋਈ? ਸ਼ਿਕਾਇਤ ਮੁੜ ਖੋਲ੍ਹੋ →",
      "resolutionNotesPlaceholder": "ਤਕਨੀਸ਼ੀਅਨ ਨੋਟਸ, ਵਰਤੀ ਗਈ ਸਮੱਗਰੀ (ਉਦਾ. 50 ਮਿਲੀਮੀਟਰ ਬਿਟੂਮਿਨਸ ਕੰਕਰੀਟ) ਦਰਜ ਕਰੋ...",
      "resolutionNotesTitle": "ਠੇਕੇਦਾਰ ਹੱਲ ਨੋਟਸ ਅਤੇ ਟਿੱਪਣੀਆਂ:",
      "saveNotesBtn": "ਹੱਲ ਲੌਗ ਅੱਪਡੇਟ ਕਰੋ",
      "scoreLabel": "ਤਰਜੀਹ ਸਕੋਰ",
      "severityLabel": "ਏਆਈ ਗੰਭੀਰਤਾ",
      "showingAfter": "ਠੇਕੇਦਾਰ ਦੁਆਰਾ ਕੰਮ ਮੁਕੰਮਲ ਹੋਣ ਦਾ ਸਬੂਤ",
      "showingBefore": "ਨਾਗਰਿਕ ਦੁਆਰਾ ਦਰਜ ਮੁੱਢਲੀ ਖ਼ਰਾਬੀ",
      "sideBySide": "ਨਾਲ-ਨਾਲ",
      "simulateFixBtn": "⚡ ਠੇਕੇਦਾਰ ਮੁਰੰਮਤ ਅਤੇ ਫ਼ੋਟੋ ਅੱਪਲੋਡ ਸਿਮੂਲੇਟ ਕਰੋ",
      "slaLabel": "ਬਾਕੀ ਸਮਾਂ ਸੀਮਾ",
      "statusLabel": "ਸਥਿਤੀ",
      "title": "ਕਾਰਜ ਆਦੇਸ਼ ਵੇਰਵੇ ਅਤੇ ਪੜਤਾਲ ਨਿਰੀਖਕ",
      "toggleAfterBtn": "ਬਾਅਦ ਦੀ ਫ਼ੋਟੋ ਦੇਖੋ (ਮੁਰੰਮਤ ਸਬੂਤ)",
      "toggleBeforeBtn": "ਪਹਿਲਾਂ ਦੀ ਫ਼ੋਟੋ ਦੇਖੋ (ਮੁੱਢਲਾ ਨੁਕਸਾਨ)",
      "toggleView": "ਪਹਿਲਾਂ ↔ ਬਾਅਦ ਵਿੱਚ ਬਦਲੋ",
      "vouchedBtn": "✓ ਤੁਸੀਂ ਸਮਰਥਨ ਦਿੱਤਾ",
      "whyPriorityTitle": "ਇਹ ਤਰਜੀਹ ਕਿਉਂ? (ਏਆਈ ਘਟਕ ਸਕੋਰ ਵੰਡ)"
    },
    "timeSlider": {
      "activeHotspots": "ਸਰਗਰਮ ਹੌਟਸਪੌਟ",
      "day": "ਦਿਨ",
      "pause": "⏸ ਰੋਕੋ",
      "play": "▶ ਸਮਾਂ-ਰੇਖਾ ਚਲਾਓ",
      "resolvedTotal": "ਕੁੱਲ ਹੱਲ ਹੋਏ",
      "speed": "ਰਫ਼ਤਾਰ",
      "subtitle": "ਹੌਟਸਪੌਟ ਬਣਨ ਅਤੇ ਹੱਲ ਹੋਣ ਦੀ ਰਫ਼ਤਾਰ ਦੇਖਣ ਲਈ ਸਲਾਈਡਰ ਖਿੱਚੋ ਜਾਂ ਪਲੇਅ ਦਬਾਓ।",
      "title": "⏳ ਸਮਾਂ-ਰੇਖਾ ਹੌਟਸਪੌਟ ਸਿਮੂਲੇਸ਼ਨ (ਪਿਛਲੇ 45 ਦਿਨ)"
    },
    "tourGuide": {
      "citizenSteps": [{
        "desc": "ਭਾਰਤ ਭਰ ਵਿੱਚ ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚੇ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਦੀ ਰਿਪੋਰਟਿੰਗ ਅਤੇ ਟਰੈਕਿੰਗ ਦਾ ਰਾਸ਼ਟਰੀ ਪਲੇਟਫਾਰਮ।",
        "title": "1. ਨਗਰ ਦ੍ਰਿਸ਼ਟੀ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ"
      }, {
        "desc": "ਸ਼੍ਰੇਣੀ ਚੁਣੋ, ਫੋਟੋ ਖਿੱਚੋ ਅਤੇ ਏਆਈ ਨੂੰ ਆਪਣੇ ਆਪ ਗੰਭੀਰਤਾ ਦਾ ਪਤਾ ਲਗਾਉਣ ਦਿਓ।",
        "title": "2. 1-ਕਲਿੱਕ ਏਆਈ ਸਮੱਸਿਆ ਰਿਪੋਰਟਿੰਗ"
      }, {
        "desc": "ਆਟੋਮੈਟਿਕ ਜੀਪੀਐਸ ਸਕੂਲਾਂ, ਹਸਪਤਾਲਾਂ ਅਤੇ ਪੈਦਲ ਯਾਤਰੀ ਖੇਤਰਾਂ ਦੀ ਪਛਾਣ ਕਰਕੇ ਤਰਜੀਹ ਵਧਾਉਂਦਾ ਹੈ।",
        "title": "3. ਸਥਾਨ ਅਤੇ ਸੰਵੇਦਨਸ਼ੀਲ ਖੇਤਰ"
      }, {
        "desc": "6 ਪੜਾਵਾਂ ਵਿੱਚ ਅਸਲ-ਸਮੇਂ ਦੀ ਤਰੱਕੀ ਟਰੈਕ ਕਰੋ ਅਤੇ ਡੁਪਲੀਕੇਟ ਰੋਕਣ ਲਈ ਸਮਰਥਨ ਦਿਓ।",
        "title": "4. ਲਾਈਵ ਸਥਿਤੀ ਟਰੈਕਰ ਅਤੇ ਭਾਈਚਾਰਕ ਸਮਰਥਨ"
      }, {
        "desc": "ਫੌਂਟ ਆਕਾਰ (A- / A+), ਉੱਚ ਕੰਟਰਾਸਟ ਮੋਡ ਅਤੇ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਤੁਰੰਤ ਬਦਲੋ।",
        "title": "5. ਪਹੁੰਚਯੋਗਤਾ ਅਤੇ ਬਹੁ-ਭਾਸ਼ਾਈ ਕੰਟਰੋਲ"
      }],
      "citizenTourTitle": "ਨਾਗਰਿਕ ਪੋਰਟਲ ਵਾਕਥਰੂ (5 ਪੜਾਅ)",
      "helpModalTitle": "ਨਗਰ ਦ੍ਰਿਸ਼ਟੀ ਉਪਭੋਗਤਾ ਮਾਰਗਦਰਸ਼ਿਕਾ ਅਤੇ ਸਹਾਇਤਾ ਕੇਂਦਰ",
      "officerSteps": [{
        "desc": "ਬਕਾਇਆ ਸ਼ਿਕਾਇਤਾਂ, ਐਮਰਜੈਂਸੀ ਐਸ.ਐਲ.ਏ. ਉਲੰਘਣਾਵਾਂ ਅਤੇ ਫੀਲਡ ਦਸਤਿਆਂ ਦਾ ਸੰਖੇਪ ਝਲਕ।",
        "title": "1. ਕਮਾਂਡ ਡੈਸਕ ਕੇਪੀਆਈ ਬਾਰ"
      }, {
        "desc": "ਏਆਈ ਨੁਕਸਾਨ, ਅਸਲ ਖ਼ਤਰੇ, ਭਾਈਚਾਰਕ ਸਮਰਥਨ ਅਤੇ ਐਸ.ਐਲ.ਏ. ਮਿਆਦ ਦਾ ਪਾਰਦਰਸ਼ੀ ਸਕੋਰ।",
        "title": "2. ਸੰਦਰਭ-ਅਧਾਰਤ 4-ਬਾਰ ਤਰਜੀਹ"
      }, {
        "desc": "ਸਕੂਲਾਂ ਅਤੇ ਹਸਪਤਾਲਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ 200 ਮੀਟਰ ਸੁਰੱਖਿਆ ਘੇਰੇ ਨਾਲ ਇੰਟਰਐਕਟਿਵ ਨਕਸ਼ਾ।",
        "title": "3. ਜੀਆਈਐਸ ਹੌਟਸਪੌਟ ਮੈਪ ਅਤੇ 200 ਮੀਟਰ ਬਫਰ"
      }, {
        "desc": "Google Maps ਅਤੇ OpenStreetMap ਨੈਵੀਗੇਸ਼ਨ ਨਾਲ 300 ਮੀਟਰ ਕਲੱਸਟਰ ਵਿੱਚ ਗਸ਼ਤ ਰੂਟ।",
        "title": "4. ਖੇਤਰੀ ਗਸ਼ਤ ਮੋਡ ਅਤੇ ਕਾਰਜ ਆਦੇਸ਼"
      }, {
        "desc": "ਡਰੈਗ ਸਲਾਈਡਰ ਅਤੇ ਏਆਈ ਅਸਲੀਅਤ ਜਾਂਚ ਨਾਲ ਠੇਕੇਦਾਰ ਦੇ ਕੰਮ ਦਾ ਨਿਰੀਖਣ ਕਰੋ।",
        "title": "5. ਪਹਿਲਾਂ / ਬਾਅਦ ਵਿੱਚ ਮੁਰੰਮਤ ਪੁਸ਼ਟੀ"
      }],
      "officerTourTitle": "ਅਧਿਕਾਰੀ ਕਮਾਂਡ ਡੈਸਕ ਵਾਕਥਰੂ (5 ਪੜਾਅ)",
      "replayCitizenTour": "ਨਾਗਰਿਕ ਟੂਰ ਮੁੜ ਵੇਖੋ",
      "replayOfficerTour": "ਅਧਿਕਾਰੀ ਟੂਰ ਮੁੜ ਵੇਖੋ",
      "stepFinish": "ਸਮਝ ਗਿਆ, ਟੂਰ ਸਮਾਪਤ ਕਰੋ!",
      "stepNext": "ਅਗਲਾ ਪੜਾਅ →",
      "stepPrev": "← ਪਿਛਲਾ",
      "takeTourBtn": "ਪੋਰਟਲ ਟੂਰ ਲਵੋ"
    },
    "tracker": {
      "btn": "ਸ਼ਿਕਾਇਤ ਲੱਭੋ",
      "lifecycleTitle": "ਕਾਨੂੰਨੀ ਨਿਵਾਰਨ ਜੀਵਨ ਚੱਕਰ ਸਮਾਂਰੇਖਾ",
      "notFound": "ਇਸ ਟਿਕਟ ਆਈਡੀ ਨਾਲ ਕੋਈ ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਮਿਲੀ",
      "placeholder": "ਟਿਕਟ ਆਈਡੀ ਦਰਜ ਕਰੋ (ਉਦਾ. ND-2026-84920)...",
      "stageAssigned": "ਕਾਰਜ ਆਦੇਸ਼ ਜਾਰੀ",
      "stageProgress": "ਫੀਲਡ ਟੀਮ ਮੌਕੇ 'ਤੇ",
      "stageResolved": "ਮੁਰੰਮਤ ਮੁਕੰਮਲ ਅਤੇ ਪ੍ਰਮਾਣਿਤ",
      "stageSubmitted": "ਸ਼ਿਕਾਇਤ ਦਰਜ",
      "stageVerified": "ਏਆਈ ਪੜਤਾਲ",
      "subtitle": "ਅਸਲ ਸਮੇਂ ਵਿੱਚ ਹੱਲ ਦੀ ਪ੍ਰਗਤੀ, ਟੀਮ ਦੀ ਤੈਨਾਤੀ ਅਤੇ ਮੁਰੰਮਤ ਦੇ ਸਬੂਤ ਦੇਖੋ",
      "timelineSub": "(6-ਪੜਾਵੀ MoHUA ਜੀਵਨ-ਚੱਕਰ)",
      "title": "ਟਿਕਟ ਆਈਡੀ ਨਾਲ ਸ਼ਿਕਾਇਤ ਟ੍ਰੈਕ ਕਰੋ",
      "searchBtn": "ਸ਼ਿਕਾਇਤ ਟ੍ਰੈਕ ਕਰੋ",
      "fullDetailsBtn": "ਪੂਰਾ ਵੇਰਵਾ ਦੇਖੋ →",
      "timelineHeading": "ਕਾਨੂੰਨੀ ਨਿਪਟਾਰਾ ਜੀਵਨ-ਚੱਕਰ"
    },
    "voiceInput": {
      "btnStart": "ਆਵਾਜ਼ ਰਾਹੀਂ ਬੋਲੋ",
      "btnStop": "ਰਿਕਾਰਡਿੰਗ ਰੋਕੋ",
      "listening": "ਸੁਣ ਰਹੇ ਹਾਂ... ਕਿਰਪਾ ਕਰਕੇ ਬੋਲੋ",
      "selectLang": "ਭਾਸ਼ਾ ਚੁਣੋ:",
      "unsupported": "ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਪੀਚ ਰਿਕਗਨੀਸ਼ਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਲਿਖ ਕੇ ਵੇਰਵਾ ਦਰਜ ਕਰੋ।"
    },
    "wards": {
      "Ward 02 (Central Mandi)": "ਵਾਰਡ 02 (ਸੈਂਟਰਲ ਮੰਡੀ)",
      "Ward 03 (Civil Lines)": "ਵਾਰਡ 03 (ਸਿਵਿਲ ਲਾਈਨਜ਼)",
      "Ward 04 (Model Town)": "ਵਾਰਡ 04 (ਮਾਡਲ ਟਾਊਨ)",
      "Ward 06 (Civil Lines)": "ਵਾਰਡ 06 (ਸਿਵਿਲ ਲਾਈਨਜ਼)",
      "Ward 08 (Urban Estate)": "ਵਾਰਡ 08 (ਅਰਬਨ ਅਸਟੇਟ)",
      "Ward 09 (Bus Stand Complex)": "ਵਾਰਡ 09 (ਬੱਸ ਸਟੈਂਡ ਕੰਪਲੈਕਸ)",
      "Ward 11 (Industrial Area)": "ਵਾਰਡ 11 (ਉਦਯੋਗਿਕ ਖੇਤਰ)",
      "Ward 12 (North Corridor / LPU)": "ਵਾਰਡ 12 (ਉੱਤਰੀ ਕੋਰੀਡੋਰ / LPU)"
    },
    "workOrder": {
      "collapseBtn": "▲ ਸਮੇਟੋ",
      "contractorLabel": "ਤਾਇਨਾਤ ਠੇਕੇਦਾਰ / ਰੈਪਿਡ ਟੀਮ:",
      "draftBtn": "📝 ਵਰਕ ਆਰਡਰ ਤਿਆਰ ਕਰੋ (Work Order)",
      "estCostLabel": "ਅਨੁਮਾਨਿਤ ਵਿੱਤੀ ਪ੍ਰਵਾਨਗੀ (₹):",
      "estDaysLabel": "ਕਾਨੂੰਨੀ ਕਾਰਜ ਪੂਰਤੀ ਸਮਾਂ-ਸੀਮਾ:",
      "exportBtn": "🖨️ ਪੀਡੀਐਫ ਵਰਕ ਆਰਡਰ ਡਾਊਨਲੋਡ ਕਰੋ",
      "materialsLabel": "ਸਮੱਗਰੀ ਦੀ ਮਾਤਰਾ (BOQ) ਅਤੇ ਪ੍ਰਵਾਨਿਤ ਸਮੱਗਰੀ:",
      "orderNo": "ਵਰਕ ਆਰਡਰ ਹਵਾਲਾ ਨੰਬਰ:",
      "saveBtn": "💾 ਵਰਕ ਆਰਡਰ ਮਨਜ਼ੂਰ ਅਤੇ ਜਾਰੀ ਕਰੋ",
      "savedToast": "ਮਿਊਂਸਪਲ ਵਰਕ ਆਰਡਰ ਮਨਜ਼ੂਰ ਕਰਕੇ ਠੇਕੇਦਾਰ ਨੂੰ ਭੇਜਿਆ ਗਿਆ!",
      "specialInstructions": "ਵਿਸ਼ੇਸ਼ ਇੰਜੀਨੀਅਰਿੰਗ ਹਦਾਇਤਾਂ (ਸਾਈਟ ਸੁਰੱਖਿਆ ਅਤੇ ਮਜ਼ਬੂਤੀ):",
      "statusIssued": "ਫੀਲਡ ਠੇਕੇਦਾਰ ਨੂੰ ਵਰਕ ਆਰਡਰ ਜਾਰੀ",
      "title": "ਸਰਕਾਰੀ ਮਿਊਂਸਪਲ ਵਰਕ ਆਰਡਰ (MoHUA ਫਾਰਮ WO-4)"
    },
    "workload": {
      "activeTasks": "ਸਰਗਰਮ ਕਾਰਜ ਆਦੇਸ਼",
      "balanced": "ਆਮ ਭਾਰ",
      "capacity": "ਸਮਰੱਥਾ ਵਰਤੋਂ",
      "overloaded": "ਵੱਧ ਭਾਰ",
      "title": "📊 ਫੀਲਡ ਟੀਮਾਂ ਦਾ ਕਾਰਜਭਾਰ ਸੰਤੁਲਨ"
    }
  }
};
const CIVIC_CATEGORIES = [{
  "code": "RD",
  "countEn": "48 Pending Orders",
  "countHi": "48 लंबित कार्य आदेश",
  "countPa": "48 ਬਾਕੀ ਕਾਰਜ ਆਦੇਸ਼",
  "icon": "🛣️",
  "id": "Roads",
  "subEn": "Potholes, Cave-ins & Cracks",
  "subHi": "गड्ढे, दरारें एवं धंसी हुई सड़क",
  "subPa": "ਟੋਏ, ਤਰੇੜਾਂ ਅਤੇ ਧਸੀ ਹੋਈ ਸੜਕ"
}, {
  "code": "SL",
  "countEn": "32 Pending Orders",
  "countHi": "32 लंबित कार्य आदेश",
  "countPa": "32 ਬਾਕੀ ਕਾਰਜ ਆਦੇਸ਼",
  "icon": "💡",
  "id": "Streetlights",
  "subEn": "Dark Stretches & Sparking Wires",
  "subHi": "अंधेरे क्षेत्र एवं बिजली के तार",
  "subPa": "ਹਨੇਰੇ ਖੇਤਰ ਅਤੇ ਬਿਜਲੀ ਦੀਆਂ ਤਾਰਾਂ"
}, {
  "code": "DR",
  "countEn": "19 Pending Orders",
  "countHi": "19 लंबित कार्य आदेश",
  "countPa": "19 ਬਾਕੀ ਕਾਰਜ ਆਦੇਸ਼",
  "icon": "🌊",
  "id": "Drainage",
  "subEn": "Sewers, Manholes & Waterlogging",
  "subHi": "सीवर, मैनहोल एवं जलभराव",
  "subPa": "ਸੀਵਰ, ਮੈਨਹੋਲ ਅਤੇ ਪਾਣੀ ਭਰਨਾ"
}, {
  "code": "PT",
  "countEn": "14 Pending Orders",
  "countHi": "14 लंबित कार्य आदेश",
  "countPa": "14 ਬਾਕੀ ਕਾਰਜ ਆਦੇਸ਼",
  "icon": "🚻",
  "id": "Public Toilets",
  "subEn": "Sanitation, Water & Hygiene",
  "subHi": "स्वच्छता, पानी एवं सफाई",
  "subPa": "ਸਵੱਛਤਾ, ਪਾਣੀ ਅਤੇ ਸਫਾਈ"
}, {
  "code": "WF",
  "countEn": "27 Pending Orders",
  "countHi": "27 लंबित कार्य आदेश",
  "countPa": "27 ਬਾਕੀ ਕਾਰਜ ਆਦੇਸ਼",
  "icon": "🚰",
  "id": "Water Facilities",
  "subEn": "Pipeline Bursts & Contamination",
  "subHi": "पाइपलाइन टूटना एवं दूषित जल",
  "subPa": "ਪਾਈਪਲਾਈਨ ਫਟਣਾ ਅਤੇ ਦੂਸ਼ਿਤ ਪਾਣੀ"
}, {
  "code": "WM",
  "countEn": "56 Pending Orders",
  "countHi": "56 लंबित कार्य आदेश",
  "countPa": "56 ਬਾਕੀ ਕਾਰਜ ਆਦੇਸ਼",
  "icon": "🗑️",
  "id": "Waste Management",
  "subEn": "Garbage Dumps & Bio-waste",
  "subHi": "कचरा डंप एवं जैविक कचरा",
  "subPa": "ਕੂੜਾ ਡੰਪ ਅਤੇ ਜੈਵਿਕ ਕੂੜਾ"
}, {
  "code": "PH",
  "countEn": "21 Emergency Alerts",
  "countHi": "21 आपातकालीन अलर्ट",
  "countPa": "21 ਐਮਰਜੈਂਸੀ ਅਲਰਟ",
  "icon": "⚠️",
  "id": "Public Hazards",
  "subEn": "Exposed Wires, Collapse & Gas Leaks",
  "subHi": "खुले तार, ढहने का खतरा एवं गैस रिसाव",
  "subPa": "ਖੁੱਲ੍ਹੀਆਂ ਤਾਰਾਂ, ਡਿੱਗਣ ਦਾ ਖ਼ਤਰਾ ਅਤੇ ਗੈਸ ਲੀਕ"
}];
const INITIAL_ISSUES = [{
  "affectedCount": 38,
  "aiConfidence": 97,
  "aiDamageScore": 92,
  "aiPriorityScore": 96,
  "assignedCrew_en": "Jalandhar Highway Squad 3",
  "assignedCrew_hi": "जालंधर हाईवे स्क्वाड 3",
  "assignedCrew_pa": "ਜਲੰਧਰ ਹਾਈਵੇ ਸਕੁਐਡ 3",
  "assignedDept_en": "Public Works Department (PWD)",
  "assignedDept_hi": "लोक निर्माण विभाग (PWD)",
  "assignedDept_pa": "ਲੋਕ ਨਿਰਮਾਣ ਵਿਭਾਗ (PWD)",
  "auditStatus": null,
  "authenticityScore": 99.2,
  "category": "Roads",
  "contextReason_en": "Critical priority: high-voltage hazard 110m from Civil Hospital and urgent SLA.",
  "contextReason_hi": "अति-गंभीर प्राथमिकता: सिविल अस्पताल से 110 मी दूर उच्च-वोल्टेज खतरा एवं तत्काल एसएलए।",
  "contextReason_pa": "ਅਤਿ-ਗੰਭੀਰ ਤਰਜੀਹ: ਸਿਵਲ ਹਸਪਤਾਲ ਤੋਂ 110 ਮੀਟਰ ਦੂਰ ਹਾਈ-ਵੋਲਟੇਜ ਖ਼ਤਰਾ ਅਤੇ ਤੁਰੰਤ ਐਸ.ਐਲ.ਏ.",
  "coordinates": {
    "lat": 31.2536,
    "lng": 75.7037
  },
  "createdDay": 5,
  "damageSummary_en": "Deep 8-inch road cave-in on high-speed lane causing severe vehicular swerving and collision hazard.",
  "damageSummary_hi": "हाई-स्पीड लेन पर 8 इंच गहरा गड्ढा जिससे वाहनों के फिसलने और गंभीर दुर्घटना का खतरा है।",
  "damageSummary_pa": "ਤੇਜ਼ ਰਫ਼ਤਾਰ ਲੇਨ 'ਤੇ 8 ਇੰਚ ਡੂੰਘਾ ਟੋਆ ਜਿਸ ਕਾਰਨ ਵਾਹਨਾਂ ਦੇ ਫਿਸਲਣ ਅਤੇ ਹਾਦਸੇ ਦਾ ਗੰਭੀਰ ਖ਼ਤਰਾ ਹੈ।",
  "duplicateBoostScore": 84,
  "hazards_en": ["High-speed vehicular tire puncture risk", "Two-wheeler skid & balance loss hazard", "Sub-base soil erosion under asphalt"],
  "hazards_hi": ["वाहनों के टायर फटने एवं पहिया रिम क्षति का जोखिम", "दोपहिया वाहनों के फिसलने एवं असंतुलन का खतरा", "डामर के नीचे सड़क आधार का कटाव"],
  "hazards_pa": ["ਤੇਜ਼ ਰਫ਼ਤਾਰ ਵਾਹਨਾਂ ਦੇ ਟਾਇਰ ਫਟਣ ਦਾ ਖ਼ਤਰਾ", "ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਦੇ ਫਿਸਲਣ ਦਾ ਗੰਭੀਰ ਖ਼ਤਰਾ", "ਅਸਫਾਲਟ ਹੇਠਾਂ ਜ਼ਮੀਨ ਦਾ ਖੁਰਨਾ"],
  "id": "ND-2026-84920",
  "imageUrl": "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "GT Road Express Corridor, opp. LPU Gate 1",
  "location_hi": "जीटी रोड एक्सप्रेस कॉरिडोर, एलपीयू गेट 1 के सामने",
  "location_pa": "ਜੀ.ਟੀ. ਰੋਡ ਐਕਸਪ੍ਰੈਸ ਕਾਰੀਡੋਰ, ਐਲਪੀਯੂ ਗੇਟ 1 ਦੇ ਸਾਹਮਣੇ",
  "nearSensitiveZone": {
    "distance_m": 110,
    "name": "Civil Hospital Phagwara",
    "type": "hospital"
  },
  "realWorldRiskScore": 95,
  "recommendedAction_en": "Immediate high-vis cone deployment followed by hot-mix asphalt leveling within 12 hours.",
  "recommendedAction_hi": "12 घंटे के भीतर हॉट-मिक्स डामर समतलीकरण एवं सुरक्षा बैरिकेडिंग।",
  "recommendedAction_pa": "12 ਘੰਟਿਆਂ ਦੇ ਅੰਦਰ ਹੌਟ-ਮਿਕਸ ਅਸਫਾਲਟ ਨਾਲ ਪੱਧਰਾ ਕਰਨਾ ਅਤੇ ਸੁਰੱਖਿਆ ਕੋਨ ਲਗਾਉਣਾ।",
  "reopenCount": 0,
  "reportedAt_en": "18 mins ago",
  "reportedAt_hi": "18 मिनट पहले",
  "reportedAt_pa": "18 ਮਿੰਟ ਪਹਿਲਾਂ",
  "reporterName_en": "Manpreet Singh",
  "reporterName_hi": "मनप्रीत सिंह",
  "reporterName_pa": "ਮਨਪ੍ਰੀਤ ਸਿੰਘ",
  "reporterType": "Citizen",
  "resolvedImageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Subterranean moisture seepage from 1998 cast-iron stormwater line causing continuous soil cavitation. Repeated surface bitumen patching will fail without pipe sleeve relining.",
  "rootCause_hi": "1998 की जल निकासी लाइन से भूमिगत नमी का रिसाव होने से मिट्टी का कटाव हो रहा है। पाइप री-लाइनिंग के बिना बार-बार डामर पैचिंग विफल हो जाएगी।",
  "rootCause_pa": "1998 ਦੀ ਡਰੇਨੇਜ ਲਾਈਨ ਤੋਂ ਜ਼ਮੀਨਦੋਜ਼ ਨਮੀ ਦੇ ਰਿਸਾਅ ਕਾਰਨ ਮਿੱਟੀ ਦਾ ਖੋਰਾ। ਪਾਈਪ ਰੀ-ਲਾਈਨਿੰਗ ਤੋਂ ਬਿਨਾਂ ਵਾਰ-ਵਾਰ ਲੁੱਕ ਪੈਚਿੰਗ ਅਸਫਲ ਰਹੇਗੀ।",
  "severity": "Critical",
  "severityScore": 9,
  "severityTier": "Critical",
  "slaAgeScore": 88,
  "slaHoursRemaining": 8,
  "status": "Pending",
  "tierColor": "#DC2626",
  "tierIcon": "!",
  "tierShape": "octagon",
  "tierSla": "Dispatch immediately. SLA 24 h.",
  "title_en": "Severe Crater Pothole on Arterial Highway Corridor",
  "title_hi": "धमनी राजमार्ग कॉरिडोर पर गहरा खतरनाक गड्ढा",
  "title_pa": "ਮੁੱਖ ਹਾਈਵੇਅ ਕਾਰੀਡੋਰ 'ਤੇ ਡੂੰਘਾ ਖ਼ਤਰਨਾਕ ਟੋਆ",
  "userUpvoted": false,
  "ward_en": "Ward 12 (North Corridor / LPU)",
  "ward_hi": "वार्ड 12 (उत्तरी कॉरिडोर / LPU)",
  "ward_pa": "ਵਾਰਡ 12 (ਉੱਤਰੀ ਕਾਰੀਡੋਰ / LPU)",
  "workOrderDraft": {
    "contractor": "Jalandhar Highway Squad 3",
    "estCostINR": 36500,
    "estDays": 2,
    "materials": "Bitumen Grade VG-30 (3.5 MT), Aggregate 20mm (8 MT), Heavy Vibratory Roller Compaction",
    "orderNo": "WO-2026-84920"
  }
}, {
  "affectedCount": 42,
  "aiConfidence": 95,
  "aiDamageScore": 92,
  "aiPriorityScore": 94,
  "assignedCrew_en": "Hydraulic Emergency Crew B",
  "assignedCrew_hi": "हाइड्रोलिक इमरजेंसी दल बी",
  "assignedCrew_pa": "ਹਾਈਡ੍ਰੌਲਿਕ ਐਮਰਜੈਂਸੀ ਟੀਮ ਬੀ",
  "assignedDept_en": "Municipal Water Supply & Sewerage Board",
  "assignedDept_hi": "नगर निगम जल आपूर्ति एवं सीवरेज बोर्ड",
  "assignedDept_pa": "ਮਿਊਂਸੀਪਲ ਜਲ ਸਪਲਾਈ ਅਤੇ ਸੀਵਰੇਜ ਬੋਰਡ",
  "auditStatus": null,
  "authenticityScore": 99.2,
  "category": "Water Facilities",
  "contextReason_en": "Critical priority: high-voltage hazard 110m from Civil Hospital and urgent SLA.",
  "contextReason_hi": "अति-गंभीर प्राथमिकता: सिविल अस्पताल से 110 मी दूर उच्च-वोल्टेज खतरा एवं तत्काल एसएलए।",
  "contextReason_pa": "ਅਤਿ-ਗੰਭੀਰ ਤਰਜੀਹ: ਸਿਵਲ ਹਸਪਤਾਲ ਤੋਂ 110 ਮੀਟਰ ਦੂਰ ਹਾਈ-ਵੋਲਟੇਜ ਖ਼ਤਰਾ ਅਤੇ ਤੁਰੰਤ ਐਸ.ਐਲ.ਏ.",
  "coordinates": {
    "lat": 31.3124,
    "lng": 75.5834
  },
  "createdDay": 12,
  "damageSummary_en": "Subterranean rupture on 200mm pipeline flooding road pavement and causing 1500L/min potable loss.",
  "damageSummary_hi": "200 मिमी पाइपलाइन फटने से सड़क पर जलभराव और 1500 लीटर/मिनट शुद्ध पेयजल की बर्बादी।",
  "damageSummary_pa": "200 ਮਿਲੀਮੀਟਰ ਪਾਈਪਲਾਈਨ ਟੁੱਟਣ ਕਾਰਨ ਸੜਕ 'ਤੇ ਪਾਣੀ ਭਰਿਆ ਅਤੇ 1500 ਲੀਟਰ/ਮਿੰਟ ਪਾਣੀ ਦੀ ਬਰਬਾਦੀ।",
  "duplicateBoostScore": 84,
  "hazards_en": ["Potable water cross-contamination risk", "Sub-grade road washaway from hydrostatic pressure", "1500 Liters/min resource depletion"],
  "hazards_hi": ["पीने के पानी में सीवेज संदूषण का गंभीर जोखिम", "हाइड्रोस्टैटिक दबाव से सड़क का धंसाव", "1500 लीटर/मिनट की दर से पेयजल बर्बादी"],
  "hazards_pa": ["ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੇ ਦੂਸ਼ਿਤ ਹੋਣ ਦਾ ਖ਼ਤਰਾ", "ਪਾਣੀ ਦੇ ਦਬਾਅ ਕਾਰਨ ਸੜਕ ਹੇਠੋਂ ਮਿੱਟੀ ਖਿਸਕਣਾ", "1500 ਲੀਟਰ/ਮਿੰਟ ਪਾਣੀ ਦੀ ਭਾਰੀ ਬਰਬਾਦੀ"],
  "id": "ND-2026-84919",
  "imageUrl": "https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "Main Commercial Market, Near Post Office",
  "location_hi": "मुख्य व्यापारिक बाज़ार, डाकघर के समीप",
  "location_pa": "ਮੁੱਖ ਕਮਰਸ਼ੀਅਲ ਮਾਰਕੀਟ, ਡਾਕਘਰ ਨੇੜੇ",
  "nearSensitiveZone": {
    "distance_m": 110,
    "name": "Civil Hospital Phagwara",
    "type": "hospital"
  },
  "realWorldRiskScore": 95,
  "recommendedAction_en": "Isolate upstream sluice valve V-42 and install structural repair coupling sleeve.",
  "recommendedAction_hi": "अपस्ट्रीम स्लूइस वाल्व V-42 बंद करें और स्ट्रक्चरल रिपेयर स्लीव लगाएं।",
  "recommendedAction_pa": "ਅੱਪਸਟ੍ਰੀਮ ਵਾਲਵ V-42 ਬੰਦ ਕਰੋ ਅਤੇ ਰਿਪੇਅਰ ਕਪਲਿੰਗ ਸਲੀਵ ਲਗਾਓ।",
  "reopenCount": 0,
  "reportedAt_en": "45 mins ago",
  "reportedAt_hi": "45 मिनट पहले",
  "reportedAt_pa": "45 ਮਿੰਟ ਪਹਿਲਾਂ",
  "reporterName_en": "Er. Rajesh Kumar (JE, Water Supply)",
  "reporterName_hi": "इंजी. राजेश कुमार (कनिष्ठ अभियंता)",
  "reporterName_pa": "ਇੰਜੀ. ਰਾਜੇਸ਼ ਕੁਮਾਰ (ਜੇ.ਈ. ਜਲ ਸਪਲਾਈ)",
  "reporterType": "Field Inspector",
  "resolvedImageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Underground high-pressure pipe coupling shear caused by heavy vehicular vibration on arterial transit corridor.",
  "rootCause_hi": "भारी वाहनों के कंपन के कारण भूमिगत उच्च दबाव वाले पाइप का कपलिंग टूटना।",
  "rootCause_pa": "ਭਾਰੀ ਵਾਹਨਾਂ ਦੇ ਕੰਬਣ ਕਾਰਨ ਉੱਚ-ਦਬਾਅ ਵਾਲੀ ਪਾਈਪ ਦਾ ਕਪਲਿੰਗ ਟੁੱਟਣਾ।",
  "severity": "Critical",
  "severityScore": 9,
  "severityTier": "Critical",
  "slaAgeScore": 88,
  "slaHoursRemaining": 12,
  "status": "In Progress",
  "tierColor": "#DC2626",
  "tierIcon": "!",
  "tierShape": "octagon",
  "tierSla": "Dispatch immediately. SLA 24 h.",
  "title_en": "High-Volume Potable Water Main Pipeline Breach",
  "title_hi": "मुख्य पेयजल पाइपलाइन में भारी रिसाव एवं टूट-फूट",
  "title_pa": "ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੀ ਮੁੱਖ ਪਾਈਪਲਾਈਨ ਫਟਣ ਕਾਰਨ ਭਾਰੀ ਲੀਕੇਜ",
  "userUpvoted": false,
  "ward_en": "Ward 04 (Model Town)",
  "ward_hi": "वार्ड 04 (मॉडल टाउन)",
  "ward_pa": "ਵਾਰਡ 04 (ਮਾਡਲ ਟਾਊਨ)",
  "workOrderDraft": {
    "contractor": "Hydraulic Emergency Crew B",
    "estCostINR": 42000,
    "estDays": 2,
    "materials": "Ductile Iron Pipe 200mm K9 Grade, Mechanical Joint Clamp, Dewatering Pump",
    "orderNo": "WO-2026-84919"
  }
}, {
  "affectedCount": 26,
  "aiConfidence": 98,
  "aiDamageScore": 92,
  "aiPriorityScore": 91,
  "assignedCrew_en": "Grid Line Maintenance Unit 1",
  "assignedCrew_hi": "ग्रिड लाइन मरम्मत इकाई 1",
  "assignedCrew_pa": "ਗ੍ਰਿਡ ਲਾਈਨ ਮੁਰੰਮਤ ਯੂਨਿਟ 1",
  "assignedDept_en": "Civic Electrical & Lighting Wing",
  "assignedDept_hi": "मार्ग प्रकाश एवं विद्युत शाखा",
  "assignedDept_pa": "ਸਟ੍ਰੀਟ ਲਾਈਟਿੰਗ ਅਤੇ ਬਿਜਲੀ ਵਿੰਗ",
  "auditStatus": null,
  "authenticityScore": 99.2,
  "category": "Streetlights",
  "contextReason_en": "Critical priority: high-voltage hazard 110m from Civil Hospital and urgent SLA.",
  "contextReason_hi": "अति-गंभीर प्राथमिकता: सिविल अस्पताल से 110 मी दूर उच्च-वोल्टेज खतरा एवं तत्काल एसएलए।",
  "contextReason_pa": "ਅਤਿ-ਗੰਭੀਰ ਤਰਜੀਹ: ਸਿਵਲ ਹਸਪਤਾਲ ਤੋਂ 110 ਮੀਟਰ ਦੂਰ ਹਾਈ-ਵੋਲਟੇਜ ਖ਼ਤਰਾ ਅਤੇ ਤੁਰੰਤ ਐਸ.ਐਲ.ਏ.",
  "coordinates": {
    "lat": 31.2987,
    "lng": 75.6125
  },
  "createdDay": 18,
  "damageSummary_en": "Open electrical junction box with dangling live copper wires adjacent to children's play area.",
  "damageSummary_hi": "बच्चों के खेल मैदान के पास खुले जंक्शन बॉक्स से लटकती चालू बिजली की तारें।",
  "damageSummary_pa": "ਬੱਚਿਆਂ ਦੇ ਖੇਡ ਮੈਦਾਨ ਨੇੜੇ ਖੁੱਲ੍ਹੇ ਜੰਕਸ਼ਨ ਬਾਕਸ ਵਿੱਚੋਂ ਲਟਕ ਰਹੀਆਂ ਚਾਲੂ ਬਿਜਲੀ ਦੀਆਂ ਤਾਰਾਂ।",
  "duplicateBoostScore": 84,
  "hazards_en": ["High-voltage 440V electrocution hazard for pedestrians", "Rainwater electrical conductance risk", "Short-circuit electrical fire trigger"],
  "hazards_hi": ["पैदल यात्रियों के लिए 440V हाई-वोल्टेज करंट का खतरा", "बारिश के पानी में करंट फैलने का जोखिम", "शॉर्ट-सर्किट से आग लगने की संभावना"],
  "hazards_pa": ["ਪੈਦਲ ਯਾਤਰੀਆਂ ਲਈ 440V ਕਰੰਟ ਲੱਗਣ ਦਾ ਖ਼ਤਰਾ", "ਮੀਂਹ ਦੇ ਪਾਣੀ ਵਿੱਚ ਕਰੰਟ ਫੈਲਣ ਦਾ ਖ਼ਤਰਾ", "ਸ਼ਾਰਟ-ਸਰਕਟ ਨਾਲ ਅੱਗ ਲੱਗਣ ਦਾ ਖ਼ਤਰਾ"],
  "id": "ND-2026-84918",
  "imageUrl": "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "Phase II Community Park Boundary",
  "location_hi": "फेज II कम्युनिटी पार्क सीमा",
  "location_pa": "ਫੇਜ਼ II ਕਮਿਊਨਿਟੀ ਪਾਰਕ ਦੀ ਹੱਦ",
  "nearSensitiveZone": {
    "distance_m": 110,
    "name": "Civil Hospital Phagwara",
    "type": "hospital"
  },
  "realWorldRiskScore": 95,
  "recommendedAction_en": "Immediate power grid de-energization, dielectric insulating wrap, and tamper-proof lock cover.",
  "recommendedAction_hi": "बिजली आपूर्ति बंद कर इंसुलेटिंग कवर और लॉक लगाएं।",
  "recommendedAction_pa": "ਬਿਜਲੀ ਸਪਲਾਈ ਬੰਦ ਕਰਕੇ ਇੰਸੂਲੇਟਿੰਗ ਕਵਰ ਅਤੇ ਲਾਕ ਲਗਾਓ।",
  "reopenCount": 0,
  "reportedAt_en": "1.5 hrs ago",
  "reportedAt_hi": "1.5 घंटे पहले",
  "reportedAt_pa": "1.5 ਘੰਟੇ ਪਹਿਲਾਂ",
  "reporterName_en": "Ananya Sharma",
  "reporterName_hi": "अनन्या शर्मा",
  "reporterName_pa": "ਅਨੰਨਿਆ ਸ਼ਰਮਾ",
  "reporterType": "Citizen",
  "resolvedImageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Monsoon insulation breakdown at junction pole 14 with recurring voltage surges from unauthorized line tapping.",
  "rootCause_hi": "जंक्शन पोल 14 पर मानसून नमी से इन्सुलेशन विफलता और लाइन टैपिंग से वोल्टेज का उतार-चढ़ाव।",
  "rootCause_pa": "ਜੰਕਸ਼ਨ ਪੋਲ 14 ਤੇ ਨਮੀ ਕਾਰਨ ਇਨਸੂਲੇਸ਼ਨ ਫੇਲ੍ਹ ਹੋਣਾ ਅਤੇ ਵੋਲਟੇਜ ਸਰਜ।",
  "severity": "Critical",
  "severityScore": 9,
  "severityTier": "Critical",
  "slaAgeScore": 88,
  "slaHoursRemaining": 6,
  "status": "In Progress",
  "tierColor": "#DC2626",
  "tierIcon": "!",
  "tierShape": "octagon",
  "tierSla": "Dispatch immediately. SLA 24 h.",
  "title_en": "Exposed High-Voltage Streetlight Junction Cables",
  "title_hi": "स्ट्रीटलाइट जंक्शन पर नंगी हाई-वोल्टेज बिजली की तारें",
  "title_pa": "ਸਟ੍ਰੀਟ ਲਾਈਟ ਜੰਕਸ਼ਨ 'ਤੇ ਨੰਗੀਆਂ ਹਾਈ-ਵੋਲਟੇਜ ਤਾਰਾਂ",
  "userUpvoted": false,
  "ward_en": "Ward 08 (Urban Estate)",
  "ward_hi": "वार्ड 08 (अर्बन एस्टेट)",
  "ward_pa": "ਵਾਰਡ 08 (ਅਰਬਨ ਅਸਟੇਟ)",
  "workOrderDraft": {
    "contractor": "Grid Line Maintenance Unit 1",
    "estCostINR": 18200,
    "estDays": 2,
    "materials": "LED 120W Luminaire (x4), Armored Cu Cable 16 sq mm (45m), Junction Fuse Box",
    "orderNo": "WO-2026-84918"
  }
}, {
  "affectedCount": 31,
  "aiConfidence": 93,
  "aiDamageScore": 82,
  "aiPriorityScore": 88,
  "assignedCrew_en": "Super-Sucker Vac Unit 4",
  "assignedCrew_hi": "सुपर-सकर जेटिंग यूनिट 4",
  "assignedCrew_pa": "ਸੁਪਰ-ਸਕਰ ਵੈਕ ਯੂਨਿਟ 4",
  "assignedDept_en": "Municipal Water Supply & Sewerage Board",
  "assignedDept_hi": "नगर निगम जल आपूर्ति एवं सीवरेज बोर्ड",
  "assignedDept_pa": "ਮਿਊਂਸੀਪਲ ਜਲ ਸਪਲਾਈ ਅਤੇ ਸੀਵਰੇਜ ਬੋਰਡ",
  "auditStatus": null,
  "authenticityScore": 88.5,
  "category": "Drainage",
  "contextReason_en": "Ranked high: school within 150 m and 4 citizen reports.",
  "contextReason_hi": "उच्च प्राथमिकता: 150 मीटर के भीतर स्कूल एवं 4 नागरिक शिकायतें।",
  "contextReason_pa": "ਉੱਚ ਤਰਜੀਹ: 150 ਮੀਟਰ ਦੇ ਅੰਦਰ ਸਕੂਲ ਅਤੇ 4 ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤਾਂ।",
  "coordinates": {
    "lat": 31.3321,
    "lng": 75.5689
  },
  "createdDay": 24,
  "damageSummary_en": "Siltation and plastic blockade causing 2-foot foul sewage backflow onto vehicular underpass during rainfall.",
  "damageSummary_hi": "गाद और प्लास्टिक कचरे के जमाव से अंडरपास में 2 फीट तक गंदे पानी का जलभराव।",
  "damageSummary_pa": "ਗਾਰ ਅਤੇ ਪਲਾਸਟਿਕ ਕਾਰਨ ਅੰਡਰਪਾਸ ਵਿੱਚ 2 ਫੁੱਟ ਗੰਦਾ ਪਾਣੀ ਭਰਿਆ ਜਿਸ ਨਾਲ ਆਵਾਜਾਈ ਠੱਪ।",
  "duplicateBoostScore": 76,
  "hazards_en": ["Monsoon storm drain backflow & residential flooding", "Dengue & malaria vector propagation", "Sewer gas buildup (Hydrogen Sulfide)"],
  "hazards_hi": ["मानसून में गंदे पानी का बैकफ़्लो और आवासीय जलभराव", "डेंगू और मलेरिया के मच्छरों का पनपना", "सीवर में खतरनाक जहरीली गैसों का संचय"],
  "hazards_pa": ["ਮੀਂਹ ਦੇ ਪਾਣੀ ਦਾ ਬੈਕਫਲੋਅ ਅਤੇ ਘਰਾਂ ਵਿੱਚ ਪਾਣੀ ਭਰਨਾ", "ਡੇਂਗੂ ਅਤੇ ਮਲੇਰੀਆ ਫੈਲਣ ਦਾ ਗੰਭੀਰ ਖ਼ਤਰਾ", "ਸੀਵਰੇਜ ਵਿੱਚ ਜ਼ਹਿਰੀਲੀ ਗੈਸ ਬਣਨ ਦਾ ਖ਼ਤਰਾ"],
  "id": "ND-2026-84917",
  "imageUrl": "https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "Old Railway Crossing Underpass",
  "location_hi": "पुरानी रेलवे क्रॉसिंग अंडरपास",
  "location_pa": "ਪੁਰਾਣਾ ਰੇਲਵੇ ਕਰਾਸਿੰਗ ਅੰਡਰਪਾਸ",
  "nearSensitiveZone": {
    "distance_m": 140,
    "name": "Govt Model Senior Secondary School",
    "type": "school"
  },
  "realWorldRiskScore": 86,
  "recommendedAction_en": "Deploy super-sucker vacuum jetting machine to flush 120m underground conduit section.",
  "recommendedAction_hi": "सुपर-सकर जेटिंग मशीन द्वारा 120 मीटर भूमिगत नाले की सफाई करें।",
  "recommendedAction_pa": "ਸੁਪਰ-ਸਕਰ ਜੈਟਿੰਗ ਮਸ਼ੀਨ ਨਾਲ 120 ਮੀਟਰ ਨਾਲੇ ਦੀ ਸਫ਼ਾਈ ਕੀਤੀ ਜਾਵੇ।",
  "reopenCount": 0,
  "reportedAt_en": "3 hrs ago",
  "reportedAt_hi": "3 घंटे पहले",
  "reportedAt_pa": "3 ਘੰਟੇ ਪਹਿਲਾਂ",
  "reporterName_en": "Harjit Gill (Sanitation Supr.)",
  "reporterName_hi": "हरजीत गिल (पर्यवेक्षक)",
  "reporterName_pa": "ਹਰਜੀਤ ਗਿੱਲ (ਸੈਨੀਟੇਸ਼ਨ ਸੁਪਰਵਾਈਜ਼ਰ)",
  "reporterType": "Field Inspector",
  "resolvedImageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Siltation and uncollected single-use plastics from commercial wholesale market choking 450mm primary storm culvert.",
  "rootCause_hi": "थोक बाजार के प्लास्टिक कचरे और गाद से 450 मिमी मुख्य सीवर नाले का अवरोध।",
  "rootCause_pa": "ਥੋਕ ਮੰਡੀ ਦੇ ਪਲਾਸਟਿਕ ਕੂੜੇ ਅਤੇ ਗਾਰ ਨਾਲ 450mm ਸੀਵਰ ਪਾਈਪ ਜਾਮ।",
  "severity": "High",
  "severityScore": 8,
  "severityTier": "High",
  "slaAgeScore": 72,
  "slaHoursRemaining": 18,
  "status": "Pending",
  "tierColor": "#EA580C",
  "tierIcon": "▲",
  "tierShape": "square",
  "tierSla": "Same-day. SLA 24 h. Auto-bumps up queue after 6 h.",
  "title_en": "Stormwater Masonry Culvert Clogged & Sewage Overflow",
  "title_hi": "बरसाती नाला अवरुद्ध एवं सीवर का गंदा पानी ओवरफ्लो",
  "title_pa": "ਬਰਸਾਤੀ ਨਾਲਾ ਜਾਮ ਅਤੇ ਸੀਵਰੇਜ ਦਾ ਗੰਦਾ ਪਾਣੀ ਓਵਰਫਲੋਅ",
  "userUpvoted": false,
  "ward_en": "Ward 06 (Civil Lines)",
  "ward_hi": "वार्ड 06 (सिविल लाइंस)",
  "ward_pa": "ਵਾਰਡ 06 (ਸਿਵਲ ਲਾਈਨਜ਼)",
  "workOrderDraft": {
    "contractor": "Super-Sucker Vac Unit 4",
    "estCostINR": 42000,
    "estDays": 4,
    "materials": "Super Sucker Jetting Machine (1 Shift), HDPE Corrugated Pipe 450mm (12m)",
    "orderNo": "WO-2026-84917"
  }
}, {
  "affectedCount": 19,
  "aiConfidence": 96,
  "aiDamageScore": 82,
  "aiPriorityScore": 85,
  "assignedCrew_en": "Hydraulic Compactor Team 8",
  "assignedCrew_hi": "सॉलिड वेस्ट कंपैक्टर टीम 8",
  "assignedCrew_pa": "ਠੋਸ ਕੂੜਾ ਕੰਪੈਕਟਰ ਟੀਮ 8",
  "assignedDept_en": "Municipal Sanitation Directorate",
  "assignedDept_hi": "नगर निगम स्वच्छता निदेशालय",
  "assignedDept_pa": "ਮਿਊਂਸੀਪਲ ਸਫ਼ਾਈ ਡਾਇਰੈਕਟੋਰੇਟ",
  "auditComment_en": "Debris cleared completely and bleaching powder sprayed. Excellent work by Municipal team!",
  "auditComment_hi": "कचरा पूरी तरह से साफ कर दिया गया और ब्लीचिंग पाउडर का छिड़काव किया गया। बहुत अच्छा कार्य!",
  "auditComment_pa": "ਕੂੜਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਾਫ਼ ਕੀਤਾ ਗਿਆ ਅਤੇ ਬਲੀਚਿੰਗ ਪਾਊਡਰ ਛਿੜਕਿਆ ਗਿਆ। ਬਹੁਤ ਵਧੀਆ ਕੰਮ!",
  "auditRating": 5,
  "auditStatus": "Citizen Verified Satisfied",
  "authenticityScore": 99.2,
  "category": "Waste Management",
  "contextReason_en": "Ranked high: school within 150 m and 4 citizen reports.",
  "contextReason_hi": "उच्च प्राथमिकता: 150 मीटर के भीतर स्कूल एवं 4 नागरिक शिकायतें।",
  "contextReason_pa": "ਉੱਚ ਤਰਜੀਹ: 150 ਮੀਟਰ ਦੇ ਅੰਦਰ ਸਕੂਲ ਅਤੇ 4 ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤਾਂ।",
  "coordinates": {
    "lat": 31.3218,
    "lng": 75.5742
  },
  "createdDay": 28,
  "damageSummary_en": "Uncollected solid municipal waste rotting on road carriage-way attracting stray cattle and blocking pedestrian access.",
  "damageSummary_hi": "सड़क पर फैला सड़ा हुआ ठोस कचरा, बदबू एवं आवारा मवेशियों के कारण पैदल मार्ग पूरी तरह अवरुद्ध।",
  "damageSummary_pa": "ਸੜਕ 'ਤੇ ਖਿੱਲਰਿਆ ਕੂੜਾ, ਬਦਬੂ ਅਤੇ ਅਵਾਰਾ ਪਸ਼ੂਆਂ ਕਾਰਨ ਪੈਦਲ ਰਸਤਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ।",
  "duplicateBoostScore": 76,
  "hazards_en": ["Biohazard pathogenic contamination", "Walkway total blockage by municipal debris", "Stray cattle and dog pack aggression zone"],
  "hazards_hi": ["रोगजनक बायोहाज़र्ड संदूषण एवं दुर्गंध", "म्युनिसिपल मलबे द्वारा पैदल मार्ग पूर्णतः अवरुद्ध", "अवारा पशुओं का जमावड़ा एवं राहगीरों पर हमला जोखिम"],
  "hazards_pa": ["ਬਿਮਾਰੀ ਫੈਲਾਉਣ ਵਾਲੇ ਕੂੜੇ ਦਾ ਸੰਦੂਸ਼ਣ ਅਤੇ ਬਦਬੂ", "ਕੂੜੇ ਦੇ ਢੇਰ ਕਾਰਨ ਪੈਦਲ ਰਸਤਾ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ", "ਅਵਾਰਾ ਪਸ਼ੂਆਂ ਦਾ ਜਮਾਵੜਾ ਅਤੇ ਹਮਲੇ ਦਾ ਖ਼ਤਰਾ"],
  "id": "ND-2026-84916",
  "imageUrl": "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "Vegetable Wholesale Market Gate 3",
  "location_hi": "सब्जी थोक मंडी गेट 3",
  "location_pa": "ਸਬਜ਼ੀ ਥੋਕ ਮੰਡੀ ਗੇਟ 3",
  "nearSensitiveZone": {
    "distance_m": 140,
    "name": "Govt Model Senior Secondary School",
    "type": "school"
  },
  "realWorldRiskScore": 86,
  "recommendedAction_en": "Dispatch hydraulic tipper truck, clear 4.2 tonnes of organic waste, and apply bleaching powder.",
  "recommendedAction_hi": "टिपर ट्रक भेजकर 4.2 टन कचरा हटाएं और ब्लीचिंग पाउडर का छिड़काव करें।",
  "recommendedAction_pa": "ਟਿੱਪਰ ਟਰੱਕ ਨਾਲ 4.2 ਟਨ ਕੂੜਾ ਚੁੱਕਿਆ ਜਾਵੇ ਅਤੇ ਬਲੀਚਿੰਗ ਪਾਊਡਰ ਦਾ ਛਿੜਕਾਅ ਕੀਤਾ ਜਾਵੇ।",
  "reopenCount": 0,
  "reportedAt_en": "4 hrs ago",
  "reportedAt_hi": "4 घंटे पहले",
  "reportedAt_pa": "4 ਘੰਟੇ ਪਹਿਲਾਂ",
  "reporterName_en": "Priya Verma",
  "reporterName_hi": "प्रिया वर्मा",
  "reporterName_pa": "ਪ੍ਰਿਆ ਵਰਮਾ",
  "reporterType": "Citizen",
  "resolvedDay": 31,
  "resolvedImageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Unscheduled commercial garbage dumping and lack of secondary collection bin within 300m radius.",
  "rootCause_hi": "300 मीटर के दायरे में डस्टबिन की कमी और अनधिकृत कचरा डंपिंग।",
  "rootCause_pa": "300 ਮੀਟਰ ਦੇ ਘੇਰੇ ਵਿੱਚ ਕੂੜੇਦਾਨ ਦੀ ਘਾਟ ਅਤੇ ਅਣਅਧਿਕਾਰਤ ਕੂੜਾ ਸੁੱਟਣਾ।",
  "severity": "High",
  "severityScore": 8,
  "severityTier": "High",
  "slaAgeScore": 72,
  "slaHoursRemaining": 14,
  "status": "Resolved",
  "tierColor": "#EA580C",
  "tierIcon": "▲",
  "tierShape": "square",
  "tierSla": "Same-day. SLA 24 h. Auto-bumps up queue after 6 h.",
  "title_en": "Overflowing Secondary Garbage Dump Encroaching Road",
  "title_hi": "कचरे का भारी ढेर सड़क पर फैला, आवागमन बाधित",
  "title_pa": "ਸੜਕ 'ਤੇ ਕੂੜੇ ਦਾ ਭਾਰੀ ਢੇਰ, ਆਵਾਜਾਈ ਵਿੱਚ ਰੁਕਾਵਟ",
  "userUpvoted": false,
  "ward_en": "Ward 02 (Central Mandi)",
  "ward_hi": "वार्ड 02 (सेंट्रल मंडी)",
  "ward_pa": "ਵਾਰਡ 02 (ਸੈਂਟਰਲ ਮੰਡੀ)",
  "workOrderDraft": {
    "contractor": "Hydraulic Compactor Team 8",
    "estCostINR": 42000,
    "estDays": 4,
    "materials": "Ductile Iron Pipe 200mm K9 Grade, Mechanical Joint Clamp, Dewatering Pump",
    "orderNo": "WO-2026-84916"
  }
}, {
  "affectedCount": 15,
  "aiConfidence": 91,
  "aiDamageScore": 64,
  "aiPriorityScore": 66,
  "assignedCrew_en": "Sanitation Maintenance Group C",
  "assignedCrew_hi": "स्वच्छता अनुरक्षण समूह सी",
  "assignedCrew_pa": "ਸਫ਼ਾਈ ਸੰਭਾਲ ਗਰੁੱਪ ਸੀ",
  "assignedDept_en": "Civic Sanitation & Amenities Directorate",
  "assignedDept_hi": "नगर निगम स्वच्छता एवं नागरिक सुविधा निदेशालय",
  "assignedDept_pa": "ਮਿਊਂਸੀਪਲ ਸਫ਼ਾਈ ਅਤੇ ਲੋਕ ਸੁਵਿਧਾ ਡਾਇਰੈਕਟੋਰੇਟ",
  "auditStatus": "Citizen Reopened",
  "authenticityScore": 99.2,
  "category": "Public Toilets",
  "citizenRating": 5,
  "contextReason_en": "Medium priority: sanitation risk near market, batched for weekly zone crew.",
  "contextReason_hi": "मध्यम प्राथमिकता: बाजार के पास स्वच्छता जोखिम, साप्ताहिक क्षेत्रीय दस्ते हेतु समूहीकृत।",
  "contextReason_pa": "ਦਰਮਿਆਨੀ ਤਰਜੀਹ: ਬਾਜ਼ਾਰ ਦੇ ਨੇੜੇ ਸਫ਼ਾਈ ਜੋਖਮ, ਹਫ਼ਤਾਵਾਰੀ ਜ਼ੋਨ ਟੀਮ ਲਈ ਸਮੂਹੀਕ੍ਰਿਤ।",
  "coordinates": {
    "lat": 31.3156,
    "lng": 75.5912
  },
  "createdDay": 33,
  "damageSummary_en": "Overhead PVC header pipe fractured, leaving entire passenger sanitation wing dry with foul odor.",
  "damageSummary_hi": "ओवरहेड पाइपलाइन क्षतिग्रस्त, यात्रियों के प्रसाधन कक्ष में पानी बंद और भारी दुर्गंध।",
  "damageSummary_pa": "ਪਾਈਪਲਾਈਨ ਟੁੱਟਣ ਕਾਰਨ ਯਾਤਰੀ ਪਖਾਨੇ ਵਿੱਚ ਪਾਣੀ ਬੰਦ ਅਤੇ ਭਾਰੀ ਬਦਬੂ।",
  "duplicateBoostScore": 52,
  "hazards_en": ["Potable facility shutoff affecting 600 daily commuters", "Stagnant puddle creation near bus shelter"],
  "hazards_hi": ["प्रतिदिन 600 यात्रियों के लिए पेयजल आपूर्ति बाधित", "बस शेल्टर के पास गंदे पानी का जमावड़ा"],
  "hazards_pa": ["ਰੋਜ਼ਾਨਾ 600 ਯਾਤਰੀਆਂ ਲਈ ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੀ ਸਪਲਾਈ ਬੰਦ", "ਬੱਸ ਸਟੈਂਡ ਨੇੜੇ ਗੰਦੇ ਪਾਣੀ ਦਾ ਇਕੱਠਾ ਹੋਣਾ"],
  "id": "ND-2026-84915",
  "imageUrl": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": true,
  "location_en": "Inter-State Bus Terminal Platform 4",
  "location_hi": "अंतरराज्यीय बस टर्मिनल प्लेटफॉर्म 4",
  "location_pa": "ਅੰਤਰ-ਰਾਜੀ ਬੱਸ ਟਰਮੀਨਲ ਪਲੇਟਫਾਰਮ 4",
  "nearSensitiveZone": {
    "distance_m": 280,
    "name": "Urban Primary Health Centre",
    "type": "clinic"
  },
  "realWorldRiskScore": 58,
  "recommendedAction_en": "Replace PVC pipe with composite GI fittings and restore pressure valve.",
  "recommendedAction_hi": "क्षतिग्रस्त पाइप बदलकर जीआई फिटिंग लगाएं और प्रेशर वाल्व ठीक करें।",
  "recommendedAction_pa": "ਪਾਈਪ ਬਦਲ ਕੇ ਜੀਆਈ ਫਿਟਿੰਗ ਲਗਾਈ ਜਾਵੇ ਅਤੇ ਪ੍ਰੈਸ਼ਰ ਵਾਲਵ ਠੀਕ ਕੀਤਾ ਜਾਵੇ।",
  "reopenCount": 1,
  "reopenReason_en": "Valve still leaking slightly and tap handle loose. Please re-inspect.",
  "reopenReason_hi": "वाल्व से अभी भी थोड़ा पानी टपक रहा है और नल ढीला है। कृपया पुनः जांच करें।",
  "reopenReason_pa": "ਵਾਲਵ ਵਿੱਚੋਂ ਅਜੇ ਵੀ ਪਾਣੀ ਚੋਅ ਰਿਹਾ ਹੈ ਅਤੇ ਟੂਟੀ ਢਿੱਲੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਜਾਂਚ ਕਰੋ।",
  "reportedAt_en": "6 hrs ago",
  "reportedAt_hi": "6 घंटे पहले",
  "reportedAt_pa": "6 ਘੰਟੇ ਪਹਿਲਾਂ",
  "reporterName_en": "Gurpreet Kaur",
  "reporterName_hi": "गुरप्रीत कौर",
  "reporterName_pa": "ਗੁਰਪ੍ਰੀਤ ਕੌਰ",
  "reporterType": "Citizen",
  "resolvedImageUrl": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Severely degraded structural masonry and corroded plumbing infrastructure needing complete civil overhaul.",
  "rootCause_hi": "खराब संरचनात्मक चिनाई और जंग लगे पाइप, जिसे पूर्ण नवीनीकरण की आवश्यकता है।",
  "rootCause_pa": "ਖਰਾਬ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਅਤੇ ਜੰਗਾਲ ਲੱਗੀ ਪਲੰਬਿੰਗ, ਜਿਸ ਨੂੰ ਪੂਰੀ ਮੁਰੰਮਤ ਦੀ ਲੋੜ ਹੈ।",
  "severity": "Medium",
  "severityScore": 6,
  "severityTier": "Medium",
  "slaAgeScore": 45,
  "slaHoursRemaining": 32,
  "status": "In Progress",
  "tierColor": "#D97706",
  "tierIcon": "●",
  "tierShape": "circle",
  "tierSla": "Batch by zone with a crew. SLA 7 days.",
  "title_en": "Public Restroom Water Supply Failure & Blocked Traps",
  "title_hi": "सार्वजनिक शौचालय में जलापूर्ति बंद एवं पाइप चोक",
  "title_pa": "ਜਨਤਕ ਪਖਾਨੇ ਵਿੱਚ ਪਾਣੀ ਦੀ ਸਪਲਾਈ ਬੰਦ ਅਤੇ ਗੰਦਗੀ",
  "userUpvoted": true,
  "ward_en": "Ward 09 (Bus Stand Complex)",
  "ward_hi": "वार्ड 09 (बस स्टैंड परिसर)",
  "ward_pa": "ਵਾਰਡ 09 (ਬੱਸ ਸਟੈਂਡ ਕੰਪਲੈਕਸ)",
  "workOrderDraft": {
    "contractor": "Sanitation Maintenance Group C",
    "estCostINR": 42000,
    "estDays": 4,
    "materials": "Ductile Iron Pipe 200mm K9 Grade, Mechanical Joint Clamp, Dewatering Pump",
    "orderNo": "WO-2026-84915"
  }
}, {
  "affectedCount": 8,
  "aiConfidence": 93,
  "aiDamageScore": 42,
  "aiPriorityScore": 58,
  "assignedCrew_en": "Zonal Footpath Squad",
  "assignedCrew_hi": "ज़ोनल फुटपाथ मरम्मत दस्ता",
  "assignedCrew_pa": "ਜ਼ੋਨਲ ਫੁੱਟਪਾਥ ਮੁਰੰਮਤ ਦਸਤਾ",
  "assignedDept_en": "Public Works Department (PWD)",
  "assignedDept_hi": "लोक निर्माण विभाग (PWD)",
  "assignedDept_pa": "ਲੋਕ ਨਿਰਮਾਣ ਵਿਭਾਗ (PWD)",
  "auditStatus": null,
  "authenticityScore": 99.2,
  "category": "Roads",
  "contextReason_en": "Low priority: non-hazardous defect scheduled for routine municipal cycle.",
  "contextReason_hi": "सामान्य प्राथमिकता: गैर-खतरनाक दोष, नियमित नगरपालिका चक्र में निर्धारित।",
  "contextReason_pa": "ਆਮ ਤਰਜੀਹ: ਗੈਰ-ਖ਼ਤਰਨਾਕ ਨੁਕਸ, ਨਿਯਮਤ ਨਗਰਪਾਲਿਕਾ ਚੱਕਰ ਵਿੱਚ ਨਿਰਧਾਰਤ।",
  "coordinates": {
    "lat": 31.3289,
    "lng": 75.5921
  },
  "createdDay": 38,
  "damageSummary_en": "Curbstone displacement with minor 1.5-inch elevation shift due to tree root growth causing tripping hazard.",
  "damageSummary_hi": "पेड़ की जड़ों से 1.5 इंच तक ब्लॉक उखड़ गए हैं जिससे राहगीरों के ठोकर खाकर गिरने का डर है।",
  "damageSummary_pa": "ਰੁੱਖ ਦੀਆਂ ਜੜ੍ਹਾਂ ਕਾਰਨ ਬਲਾਕ ਉੱਚੇ-ਨੀਵੇਂ ਹੋ ਗਏ ਹਨ, ਜਿਸ ਨਾਲ ਰਾਹਗੀਰਾਂ ਦੇ ਡਿੱਗਣ ਦਾ ਖ਼ਤਰਾ ਹੈ।",
  "duplicateBoostScore": 28,
  "hazards_en": ["Pedestrian tripping and bone fracture risk", "Wheelchair and pram transit inaccessibility"],
  "hazards_hi": ["पैदल यात्रियों के फिसलने और गिरने का जोखिम", "व्हीलचेयर और बुजुर्गों के आवागमन में पूर्ण बाधा"],
  "hazards_pa": ["ਪੈਦਲ ਚੱਲਣ ਵਾਲਿਆਂ ਦੇ ਡਿੱਗਣ ਅਤੇ ਸੱਟ ਲੱਗਣ ਦਾ ਖ਼ਤਰਾ", "ਵ੍ਹੀਲਚੇਅਰ ਅਤੇ ਬਜ਼ੁਰਗਾਂ ਲਈ ਰਸਤੇ ਵਿੱਚ ਰੁਕਾਵਟ"],
  "id": "ND-2026-84914",
  "imageUrl": "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "Court Complex Pedestrian Pathway",
  "location_hi": "कोर्ट परिसर पैदल मार्ग",
  "location_pa": "ਕੋਰਟ ਕੰਪਲੈਕਸ ਪੈਦਲ ਰਸਤਾ",
  "nearSensitiveZone": null,
  "parentIssueId": "ND-2026-84920",
  "parentStatus": "In Progress",
  "parentTitle_en": "Severe Crater Pothole on Arterial Highway Corridor",
  "parentTitle_hi": "धमनी राजमार्ग कॉरिडोर पर गहरा खतरनाक गड्ढा",
  "parentTitle_pa": "ਮੁੱਖ ਹਾਈਵੇਅ ਕਾਰੀਡੋਰ 'ਤੇ ਡੂੰਘਾ ਖ਼ਤਰਨਾਕ ਟੋਆ",
  "realWorldRiskScore": 35,
  "recommendedAction_en": "Excavate displaced interlocking pavers, trim root margin, and re-lay on lean concrete.",
  "recommendedAction_hi": "उखड़े हुए ब्लॉकों को हटाकर समतल कर दोबारा कंक्रीट पर लगाएं।",
  "recommendedAction_pa": "ਉੱਖੜੇ ਹੋਏ ਬਲਾਕਾਂ ਨੂੰ ਕੱਢ ਕੇ ਪੱਧਰਾ ਕਰਕੇ ਦੁਬਾਰਾ ਸੀਮਿੰਟ 'ਤੇ ਲਗਾਇਆ ਜਾਵੇ।",
  "reopenCount": 0,
  "reportedAt_en": "1 day ago",
  "reportedAt_hi": "1 दिन पहले",
  "reportedAt_pa": "1 ਦਿਨ ਪਹਿਲਾਂ",
  "reporterName_en": "Adv. Vikas Sharma",
  "reporterName_hi": "अधिवक्ता विकास शर्मा",
  "reporterName_pa": "ਐਡਵੋਕੇਟ ਵਿਕਾਸ ਸ਼ਰਮਾ",
  "reporterType": "Citizen",
  "resolvedImageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Subterranean moisture seepage from 1998 cast-iron stormwater line causing continuous soil cavitation. Repeated surface bitumen patching will fail without pipe sleeve relining.",
  "rootCause_hi": "1998 की जल निकासी लाइन से भूमिगत नमी का रिसाव होने से मिट्टी का कटाव हो रहा है। पाइप री-लाइनिंग के बिना बार-बार डामर पैचिंग विफल हो जाएगी।",
  "rootCause_pa": "1998 ਦੀ ਡਰੇਨੇਜ ਲਾਈਨ ਤੋਂ ਜ਼ਮੀਨਦੋਜ਼ ਨਮੀ ਦੇ ਰਿਸਾਅ ਕਾਰਨ ਮਿੱਟੀ ਦਾ ਖੋਰਾ। ਪਾਈਪ ਰੀ-ਲਾਈਨਿੰਗ ਤੋਂ ਬਿਨਾਂ ਵਾਰ-ਵਾਰ ਲੁੱਕ ਪੈਚਿੰਗ ਅਸਫਲ ਰਹੇਗੀ।",
  "severity": "Low",
  "severityScore": 3,
  "severityTier": "Low",
  "slaAgeScore": 30,
  "slaHoursRemaining": 68,
  "status": "Pending",
  "tierColor": "#0D9488",
  "tierIcon": "▼",
  "tierShape": "hexagon",
  "tierSla": "Routine schedule. SLA 14 days.",
  "title_en": "Pedestrian Sidewalk Concrete Paver Collapse",
  "title_hi": "फुटपाथ के पेवर ब्लॉक उखड़े, राहगीरों के लिए बाधा",
  "title_pa": "ਫੁੱਟਪਾਥ ਦੇ ਪੇਵਰ ਬਲਾਕ ਉੱਖੜੇ, ਪੈਦਲ ਚੱਲਣ ਵਿੱਚ ਮੁਸ਼ਕਲ",
  "userUpvoted": false,
  "ward_en": "Ward 03 (Civil Lines)",
  "ward_hi": "वार्ड 03 (सिविल लाइंस)",
  "ward_pa": "ਵਾਰਡ 03 (ਸਿਵਲ ਲਾਈਨਜ਼)",
  "workOrderDraft": {
    "contractor": "Zonal Footpath Squad",
    "estCostINR": 36500,
    "estDays": 4,
    "materials": "Bitumen Grade VG-30 (3.5 MT), Aggregate 20mm (8 MT), Heavy Vibratory Roller Compaction",
    "orderNo": "WO-2026-84914"
  }
}, {
  "affectedCount": 4,
  "aiConfidence": 90,
  "aiDamageScore": 42,
  "aiPriorityScore": 42,
  "assignedCrew_en": "Grid Line Maintenance Unit 1",
  "assignedCrew_hi": "ग्रिड लाइन मरम्मत इकाई 1",
  "assignedCrew_pa": "ਗ੍ਰਿਡ ਲਾਈਨ ਮੁਰੰਮਤ ਯੂਨਿਟ 1",
  "assignedDept_en": "Civic Electrical & Lighting Wing",
  "assignedDept_hi": "मार्ग प्रकाश एवं विद्युत शाखा",
  "assignedDept_pa": "ਸਟ੍ਰੀਟ ਲਾਈਟਿੰਗ ਅਤੇ ਬਿਜਲੀ ਵਿੰਗ",
  "auditStatus": "Citizen Verified Satisfied",
  "authenticityScore": 88.5,
  "category": "Streetlights",
  "citizenRating": 4,
  "contextReason_en": "Low priority: non-hazardous defect scheduled for routine municipal cycle.",
  "contextReason_hi": "सामान्य प्राथमिकता: गैर-खतरनाक दोष, नियमित नगरपालिका चक्र में निर्धारित।",
  "contextReason_pa": "ਆਮ ਤਰਜੀਹ: ਗੈਰ-ਖ਼ਤਰਨਾਕ ਨੁਕਸ, ਨਿਯਮਤ ਨਗਰਪਾਲਿਕਾ ਚੱਕਰ ਵਿੱਚ ਨਿਰਧਾਰਤ।",
  "coordinates": {
    "lat": 31.3056,
    "lng": 75.6214
  },
  "createdDay": 42,
  "damageSummary_en": "Light pole remaining constantly ON during daylight hours consuming excess power.",
  "damageSummary_hi": "सेंसर खराबी के कारण दिन में भी लाइट जलती रहती है, जिससे बिजली की बर्बादी हो रही है।",
  "damageSummary_pa": "ਸੈਂਸਰ ਦੀ ਖ਼ਰਾਬੀ ਕਾਰਨ ਦਿਨ ਵੇਲੇ ਵੀ ਲਾਈਟ ਚੱਲਦੀ ਰਹਿੰਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਬਿਜਲੀ ਅਜਾਈਂ ਜਾਂਦੀ ਹੈ।",
  "duplicateBoostScore": 28,
  "hazards_en": ["Dark hotspot corridor attracting anti-social activity", "Nighttime collision risk for cyclists and motorists"],
  "hazards_hi": ["अंधेरा गलियारा जिससे असामाजिक गतिविधियों का खतरा", "साइकिल चालकों और मोटर चालकों के लिए रात्रि दुर्घटना जोखिम"],
  "hazards_pa": ["ਹਨੇਰੇ ਕਾਰਨ ਅਸਮਾਜਿਕ ਗਤੀਵਿਧੀਆਂ ਦਾ ਖ਼ਤਰਾ", "ਸਾਈਕਲ ਅਤੇ ਵਾਹਨ ਚਾਲਕਾਂ ਲਈ ਰਾਤ ਦੇ ਹਾਦਸੇ ਦਾ ਖ਼ਤਰਾ"],
  "id": "ND-2026-84913",
  "imageUrl": "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "Focal Point Road Number 4",
  "location_hi": "फोकल प्वाइंट रोड नंबर 4",
  "location_pa": "ਫੋਕਲ ਪੁਆਇੰਟ ਰੋਡ ਨੰਬਰ 4",
  "nearSensitiveZone": null,
  "realWorldRiskScore": 35,
  "recommendedAction_en": "Calibrate and replace dusk-to-dawn photosensor relay unit R-14.",
  "recommendedAction_hi": "खराब फोटोसेंसर रिले R-14 को बदलकर नया कैलिब्रेट करें।",
  "recommendedAction_pa": "ਖ਼ਰਾਬ ਫੋਟੋਸੈਂਸਰ ਰਿਲੇਅ R-14 ਨੂੰ ਬਦਲ ਕੇ ਨਵਾਂ ਕੈਲੀਬ੍ਰੇਟ ਕੀਤਾ ਜਾਵੇ।",
  "reopenCount": 0,
  "reportedAt_en": "2 days ago",
  "reportedAt_hi": "2 दिन पहले",
  "reportedAt_pa": "2 ਦਿਨ ਪਹਿਲਾਂ",
  "reporterName_en": "Kamaljit Singh (Lineman)",
  "reporterName_hi": "कमलजीत सिंह (लाइनमैन)",
  "reporterName_pa": "ਕਮਲਜੀਤ ਸਿੰਘ (ਲਾਈਨਮੈਨ)",
  "reporterType": "Field Staff",
  "resolvedDay": 45,
  "resolvedImageUrl": "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Monsoon insulation breakdown at junction pole 14 with recurring voltage surges from unauthorized line tapping.",
  "rootCause_hi": "जंक्शन पोल 14 पर मानसून नमी से इन्सुलेशन विफलता और लाइन टैपिंग से वोल्टेज का उतार-चढ़ाव।",
  "rootCause_pa": "ਜੰਕਸ਼ਨ ਪੋਲ 14 ਤੇ ਨਮੀ ਕਾਰਨ ਇਨਸੂਲੇਸ਼ਨ ਫੇਲ੍ਹ ਹੋਣਾ ਅਤੇ ਵੋਲਟੇਜ ਸਰਜ।",
  "severity": "Low",
  "severityScore": 3,
  "severityTier": "Low",
  "slaAgeScore": 30,
  "slaHoursRemaining": 96,
  "status": "Resolved",
  "tierColor": "#0D9488",
  "tierIcon": "▼",
  "tierShape": "hexagon",
  "tierSla": "Routine schedule. SLA 14 days.",
  "title_en": "Defective LED Streetlight Photocell Sensor",
  "title_hi": "स्ट्रीटलाइट फोटोसेल सेंसर खराब, दिन में भी लाइट चालू",
  "title_pa": "ਸਟ੍ਰੀਟ ਲਾਈਟ ਸੈਂਸਰ ਖ਼ਰਾਬ, ਦਿਨ ਵੇਲੇ ਵੀ ਬੱਤੀ ਜਲਦੀ ਹੈ",
  "userUpvoted": false,
  "ward_en": "Ward 11 (Industrial Area)",
  "ward_hi": "वार्ड 11 (औद्योगिक क्षेत्र)",
  "ward_pa": "ਵਾਰਡ 11 (ਉਦਯੋਗਿਕ ਖੇਤਰ)",
  "workOrderDraft": {
    "contractor": "Grid Line Maintenance Unit 1",
    "estCostINR": 18200,
    "estDays": 4,
    "materials": "LED 120W Luminaire (x4), Armored Cu Cable 16 sq mm (45m), Junction Fuse Box",
    "orderNo": "WO-2026-84913"
  }
}, {
  "affectedCount": 19,
  "aiConfidence": 95,
  "aiDamageScore": 82,
  "aiPriorityScore": 82,
  "assignedCrew_en": "Jalandhar Highway Squad 3",
  "assignedCrew_hi": "जालंधर हाईवे स्क्वाड 3",
  "assignedCrew_pa": "ਜਲੰਧਰ ਹਾਈਵੇ ਸਕੁਐਡ 3",
  "assignedDept_en": "Public Works Department (PWD)",
  "assignedDept_hi": "लोक निर्माण विभाग (PWD)",
  "assignedDept_pa": "ਲੋਕ ਨਿਰਮਾਣ ਵਿਭਾਗ (PWD)",
  "auditRating": 5,
  "auditStatus": "Citizen Verified Satisfied",
  "authenticityScore": 99.2,
  "category": "Roads",
  "contextReason_en": "Ranked high: school within 150 m and 4 citizen reports.",
  "contextReason_hi": "उच्च प्राथमिकता: 150 मीटर के भीतर स्कूल एवं 4 नागरिक शिकायतें।",
  "contextReason_pa": "ਉੱਚ ਤਰਜੀਹ: 150 ਮੀਟਰ ਦੇ ਅੰਦਰ ਸਕੂਲ ਅਤੇ 4 ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤਾਂ।",
  "coordinates": {
    "lat": 31.258,
    "lng": 75.701
  },
  "createdDay": 3,
  "damageSummary_en": "Asphalt wear with scattered aggregate causing skidding.",
  "damageSummary_hi": "डामर उखड़ने से गिट्टी बिखरी जिससे फिसलने का खतरा था।",
  "damageSummary_pa": "ਅਸਫਾਲਟ ਉੱਖੜਨ ਕਾਰਨ ਬੱਜਰੀ ਖਿੱਲਰੀ ਹੋਈ ਸੀ।",
  "duplicateBoostScore": 76,
  "hazards_en": ["Tire skid hazard", "Pedestrian stumbling risk"],
  "hazards_hi": ["फिसलने का खतरा", "पैदल यात्रियों के गिरने का जोखिम"],
  "hazards_pa": ["ਫਿਸਲਣ ਦਾ ਖ਼ਤਰਾ", "ਪੈਦਲ ਯਾਤਰੀਆਂ ਦੇ ਡਿੱਗਣ ਦਾ ਖ਼ਤਰਾ"],
  "id": "ND-2026-81001",
  "imageUrl": "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "Model Town Main Market Crossing",
  "location_hi": "मॉडल टाउन मुख्य बाजार चौराहा",
  "location_pa": "ਮਾਡਲ ਟਾਊਨ ਮੁੱਖ ਬਾਜ਼ਾਰ ਚੌਂਕ",
  "nearSensitiveZone": {
    "distance_m": 140,
    "name": "Govt Model Senior Secondary School",
    "type": "school"
  },
  "realWorldRiskScore": 86,
  "recommendedAction_en": "Resurfaced and compacted.",
  "recommendedAction_hi": "पुनः समतलीकरण एवं कम्पैक्शन पूर्ण।",
  "recommendedAction_pa": "ਮੁਰੰਮਤ ਅਤੇ ਸਫ਼ਾਈ ਮੁਕੰਮਲ।",
  "reopenCount": 0,
  "reportedAt_en": "38 days ago",
  "reportedAt_hi": "38 दिन पहले",
  "reportedAt_pa": "38 ਦਿਨ ਪਹਿਲਾਂ",
  "reporterName_en": "Karan Malhotra",
  "reporterName_hi": "करण मल्होत्रा",
  "reporterName_pa": "ਕਰਨ ਮਲਹੋਤਰਾ",
  "reporterType": "Citizen",
  "resolvedDay": 6,
  "resolvedImageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Subterranean moisture seepage from 1998 cast-iron stormwater line causing continuous soil cavitation. Repeated surface bitumen patching will fail without pipe sleeve relining.",
  "rootCause_hi": "1998 की जल निकासी लाइन से भूमिगत नमी का रिसाव होने से मिट्टी का कटाव हो रहा है। पाइप री-लाइनिंग के बिना बार-बार डामर पैचिंग विफल हो जाएगी।",
  "rootCause_pa": "1998 ਦੀ ਡਰੇਨੇਜ ਲਾਈਨ ਤੋਂ ਜ਼ਮੀਨਦੋਜ਼ ਨਮੀ ਦੇ ਰਿਸਾਅ ਕਾਰਨ ਮਿੱਟੀ ਦਾ ਖੋਰਾ। ਪਾਈਪ ਰੀ-ਲਾਈਨਿੰਗ ਤੋਂ ਬਿਨਾਂ ਵਾਰ-ਵਾਰ ਲੁੱਕ ਪੈਚਿੰਗ ਅਸਫਲ ਰਹੇਗੀ।",
  "severity": "High",
  "severityScore": 8,
  "severityTier": "High",
  "slaAgeScore": 72,
  "slaHoursRemaining": 0,
  "status": "Resolved",
  "tierColor": "#EA580C",
  "tierIcon": "▲",
  "tierShape": "square",
  "tierSla": "Same-day. SLA 24 h. Auto-bumps up queue after 6 h.",
  "title_en": "Road Surface Erosion near Model Town Market",
  "title_hi": "मॉडल टाउन मार्केट के पास सड़क कटाव",
  "title_pa": "ਮਾਡਲ ਟਾਊਨ ਮਾਰਕੀਟ ਨੇੜੇ ਸੜਕ ਦਾ ਨੁਕਸਾਨ",
  "userUpvoted": false,
  "ward_en": "Ward 8 (Model Town)",
  "ward_hi": "वार्ड 8 (मॉडल टाउन)",
  "ward_pa": "ਵਾਰਡ 8 (ਮਾਡਲ ਟਾਊਨ)",
  "workOrderDraft": {
    "contractor": "Jalandhar Highway Squad 3",
    "estCostINR": 36500,
    "estDays": 4,
    "materials": "Bitumen Grade VG-30 (3.5 MT), Aggregate 20mm (8 MT), Heavy Vibratory Roller Compaction",
    "orderNo": "WO-2026-81001"
  }
}, {
  "affectedCount": 12,
  "aiConfidence": 96,
  "aiDamageScore": 64,
  "aiPriorityScore": 64,
  "assignedCrew_en": "Smart Lighting Electrical Unit 1",
  "assignedCrew_hi": "स्मार्ट लाइटिंग इलेक्ट्रिकल यूनिट 1",
  "assignedCrew_pa": "ਸਮਾਰਟ ਲਾਈਟਿੰਗ ਇਲੈਕਟ੍ਰੀਕਲ ਯੂਨਿਟ 1",
  "assignedDept_en": "Municipal Corporation Electrical Wing",
  "assignedDept_hi": "नगर निगम विद्युत शाखा",
  "assignedDept_pa": "ਨਗਰ ਨਿਗਮ ਬਿਜਲੀ ਵਿੰਗ",
  "auditRating": 5,
  "auditStatus": "Citizen Verified Satisfied",
  "authenticityScore": 99.2,
  "category": "Streetlights",
  "contextReason_en": "Medium priority: sanitation risk near market, batched for weekly zone crew.",
  "contextReason_hi": "मध्यम प्राथमिकता: बाजार के पास स्वच्छता जोखिम, साप्ताहिक क्षेत्रीय दस्ते हेतु समूहीकृत।",
  "contextReason_pa": "ਦਰਮਿਆਨੀ ਤਰਜੀਹ: ਬਾਜ਼ਾਰ ਦੇ ਨੇੜੇ ਸਫ਼ਾਈ ਜੋਖਮ, ਹਫ਼ਤਾਵਾਰੀ ਜ਼ੋਨ ਟੀਮ ਲਈ ਸਮੂਹੀਕ੍ਰਿਤ।",
  "coordinates": {
    "lat": 31.251,
    "lng": 75.709
  },
  "createdDay": 15,
  "damageSummary_en": "Ballast failure causing continuous flickering.",
  "damageSummary_hi": "ब्लास्ट खराब होने से लगातार टिमटिमाना।",
  "damageSummary_pa": "ਬਲਾਸਟ ਖ਼ਰਾਬ ਹੋਣ ਕਾਰਨ ਲਾਈਟ ਬੰਦ-ਚਾਲੂ ਹੋ ਰਹੀ ਸੀ।",
  "duplicateBoostScore": 52,
  "hazards_en": ["Nighttime low-visibility transit hazard"],
  "hazards_hi": ["रात में कम दृश्यता का जोखिम"],
  "hazards_pa": ["ਰਾਤ ਵੇਲੇ ਘੱਟ ਰੌਸ਼ਨੀ ਦਾ ਖ਼ਤਰਾ"],
  "id": "ND-2026-81002",
  "imageUrl": "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80",
  "isMisuseFlagged": false,
  "location_en": "GT Road bypass cutoff",
  "location_hi": "जीटी रोड बाईपास कटऑफ",
  "location_pa": "ਜੀ.ਟੀ. ਰੋਡ ਬਾਈਪਾਸ ਕੱਟ",
  "nearSensitiveZone": {
    "distance_m": 280,
    "name": "Urban Primary Health Centre",
    "type": "clinic"
  },
  "realWorldRiskScore": 58,
  "recommendedAction_en": "LED retrofit installed.",
  "recommendedAction_hi": "एलईडी लाइट लगाई गई।",
  "recommendedAction_pa": "ਐਲਈਡੀ ਲਾਈਟ ਲਗਾਈ ਗਈ।",
  "reopenCount": 0,
  "reportedAt_en": "28 days ago",
  "reportedAt_hi": "28 दिन पहले",
  "reportedAt_pa": "28 ਦਿਨ ਪਹਿਲਾਂ",
  "reporterName_en": "Inspector Gurmeet",
  "reporterName_hi": "इंस्पेक्टर गुरमीत",
  "reporterName_pa": "ਇੰਸਪੈਕਟਰ ਗੁਰਮੀਤ",
  "reporterType": "Field Staff",
  "resolvedDay": 18,
  "resolvedImageUrl": "https://images.unsplash.com/photo-1542314831-c6a4d27571db?auto=format&fit=crop&w=800&q=80",
  "rootCause_en": "Monsoon insulation breakdown at junction pole 14 with recurring voltage surges from unauthorized line tapping.",
  "rootCause_hi": "जंक्शन पोल 14 पर मानसून नमी से इन्सुलेशन विफलता और लाइन टैपिंग से वोल्टेज का उतार-चढ़ाव।",
  "rootCause_pa": "ਜੰਕਸ਼ਨ ਪੋਲ 14 ਤੇ ਨਮੀ ਕਾਰਨ ਇਨਸੂਲੇਸ਼ਨ ਫੇਲ੍ਹ ਹੋਣਾ ਅਤੇ ਵੋਲਟੇਜ ਸਰਜ।",
  "severity": "Medium",
  "severityScore": 6,
  "severityTier": "Medium",
  "slaAgeScore": 45,
  "slaHoursRemaining": 0,
  "status": "Resolved",
  "tierColor": "#D97706",
  "tierIcon": "●",
  "tierShape": "circle",
  "tierSla": "Batch by zone with a crew. SLA 7 days.",
  "title_en": "Flickering Sodium Vapor Fixture along Highway Cut",
  "title_hi": "हाईवे कट पर टिमटिमाता स्ट्रीटलाइट लैंप",
  "title_pa": "ਹਾਈਵੇਅ ਕੱਟ 'ਤੇ ਖ਼ਰਾਬ ਸਟ੍ਰੀਟ ਲਾਈਟ",
  "userUpvoted": false,
  "ward_en": "Ward 12 (North Corridor / LPU)",
  "ward_hi": "वार्ड 12 (उत्तरी कॉरिडोर / LPU)",
  "ward_pa": "ਵਾਰਡ 12 (ਉੱਤਰੀ ਕਾਰੀਡੋਰ / LPU)",
  "workOrderDraft": {
    "contractor": "Smart Lighting Electrical Unit 1",
    "estCostINR": 18200,
    "estDays": 4,
    "materials": "LED 120W Luminaire (x4), Armored Cu Cable 16 sq mm (45m), Junction Fuse Box",
    "orderNo": "WO-2026-81002"
  }
}];
const TEST_PRESETS = [{
  "ai": {
    "confidence": 97,
    "dept": "Public Works Department (PWD)",
    "score": 9,
    "severity": "Critical",
    "type": "Road Pothole & Surface Cave-in"
  },
  "category": "Roads",
  "coords": {
    "lat": 31.2536,
    "lng": 75.7037
  },
  "desc": "Deep 8-inch road cave-in on high-speed lane causing severe vehicular swerving and collision hazard.",
  "imageUrl": "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80",
  "img": "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80",
  "label": "🔥 Severe Highway Crater Pothole",
  "location": "GT Road Express Corridor, opp. LPU Gate 1",
  "title": "Severe Crater Pothole on Arterial Highway Corridor",
  "ward": "Ward 12 (North Corridor / LPU)"
}, {
  "ai": {
    "confidence": 95,
    "dept": "Municipal Water Supply Board",
    "score": 9,
    "severity": "Critical",
    "type": "Potable Water Pipeline Rupture"
  },
  "category": "Water Facilities",
  "coords": {
    "lat": 31.3124,
    "lng": 75.5834
  },
  "desc": "Subterranean rupture on 200mm pipeline flooding road pavement and causing 1500L/min potable loss.",
  "imageUrl": "https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?auto=format&fit=crop&w=800&q=80",
  "img": "https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?auto=format&fit=crop&w=800&q=80",
  "label": "🚰 Water Main Pipeline Rupture",
  "location": "Main Commercial Market, Near Post Office",
  "title": "High-Volume Potable Water Main Pipeline Breach",
  "ward": "Ward 04 (Model Town)"
}, {
  "ai": {
    "confidence": 98,
    "dept": "Civic Electrical & Lighting Wing",
    "score": 9,
    "severity": "Critical",
    "type": "High-Voltage Exposed Wire Hazard"
  },
  "category": "Streetlights",
  "coords": {
    "lat": 31.2987,
    "lng": 75.6125
  },
  "desc": "Open electrical junction box with dangling live copper wires adjacent to children's play area.",
  "imageUrl": "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80",
  "img": "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80",
  "label": "💡 Exposed Live Electrical Cables",
  "location": "Phase II Community Park Boundary",
  "title": "Exposed High-Voltage Streetlight Junction Cables",
  "ward": "Ward 08 (Urban Estate)"
}];
const SENSITIVE_ZONES_LIST = [{
  "icon": "🏫",
  "id": "ZONE-SCH-01",
  "landmark": "Near GT Road Crossing, Phagwara",
  "lat": 31.253,
  "lng": 75.7035,
  "name": "Govt Model Senior Secondary School",
  "name_hi": "राजकीय मॉडल वरिष्ठ माध्यमिक विद्यालय",
  "name_pa": "ਸਰਕਾਰੀ ਮਾਡਲ ਸੀਨੀਅਰ ਸੈਕੰਡਰੀ ਸਕੂਲ",
  "radius_m": 200,
  "type": "school"
}, {
  "icon": "🏥",
  "id": "ZONE-HOS-02",
  "landmark": "Civil Lines, Emergency Wing",
  "lat": 31.2515,
  "lng": 75.706,
  "name": "Civil Hospital Phagwara",
  "name_hi": "सिविल अस्पताल फगवाड़ा",
  "name_pa": "ਸਿਵਲ ਹਸਪਤਾਲ ਫਗਵਾੜਾ",
  "radius_m": 200,
  "type": "hospital"
}, {
  "icon": "🎓",
  "id": "ZONE-COL-03",
  "landmark": "North University Avenue",
  "lat": 31.258,
  "lng": 75.702,
  "name": "DAV College of Technology & Science",
  "name_hi": "डीएवी प्रौद्योगिकी एवं विज्ञान महाविद्यालय",
  "name_pa": "ਡੀ.ਏ.ਵੀ. ਕਾਲਜ ਆਫ਼ ਤਕਨਾਲੋਜੀ",
  "radius_m": 200,
  "type": "college"
}, {
  "icon": "🩺",
  "id": "ZONE-CLN-04",
  "landmark": "Sector 4 Civic Dispensary",
  "lat": 31.2555,
  "lng": 75.7085,
  "name": "Urban Primary Health Centre (UPHC)",
  "name_hi": "शहरी प्राथमिक स्वास्थ्य केंद्र",
  "name_pa": "ਸ਼ਹਿਰੀ ਪ੍ਰਾਇਮਰੀ ਹੈਲਥ ਸੈਂਟਰ",
  "radius_m": 200,
  "type": "clinic"
}];
const ASSET_TAGS_DATA = [{
  "asset_name": "Solar High-Mast Pole #42",
  "category": "Streetlights",
  "landmark": "Opp. Civil Hospital Gate 2",
  "lat": 31.2548,
  "lng": 75.7042,
  "tag_id": "TAG-SL-402",
  "ward": "Ward 4"
}, {
  "asset_name": "Stormwater Main Sewer Line #8",
  "category": "Drainage",
  "landmark": "Model Town Crossing",
  "lat": 31.2528,
  "lng": 75.7032,
  "tag_id": "TAG-DR-108",
  "ward": "Ward 4"
}, {
  "asset_name": "Smart Compactor Bin Unit #15",
  "category": "Waste Management",
  "landmark": "Sabzi Mandi Market North",
  "lat": 31.2562,
  "lng": 75.7055,
  "tag_id": "TAG-WM-015",
  "ward": "Ward 2"
}, {
  "asset_name": "Expressway Flyover Expansion Joint #4",
  "category": "Roads",
  "landmark": "GT Road Service Lane KM 42",
  "lat": 31.2536,
  "lng": 75.7037,
  "tag_id": "TAG-RD-204",
  "ward": "Ward 3"
}, {
  "asset_name": "Public Sanitation Complex #9",
  "category": "Public Toilets",
  "landmark": "Civil Hospital Bus Stop",
  "lat": 31.2518,
  "lng": 75.7065,
  "tag_id": "TAG-PT-009",
  "ward": "Ward 4"
}, {
  "asset_name": "Municipal Drinking Water ATM #3",
  "category": "Water Facilities",
  "landmark": "DAV College Campus Gate",
  "lat": 31.2575,
  "lng": 75.7025,
  "tag_id": "TAG-WF-301",
  "ward": "Ward 1"
}];

// Inline crisp SVG fallback photo if remote Unsplash images are unreachable offline
const FALLBACK_ISSUE_IMAGE = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' + '<rect width="640" height="360" fill="#0B3B60"/>' + '<rect y="0" width="640" height="8" fill="#FF671F"/>' + '<rect y="352" width="640" height="8" fill="#138808"/>' + '<text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="22" font-weight="bold">NagarDrishti Field Evidence</text>' + '<text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#CBD5E1" font-family="sans-serif" font-size="14">MoHUA Georeferenced Inspection Snapshot</text>' + "</svg>");

// Global React Error Boundary to prevent full blank-screen crash on unexpected edge exceptions
class PortalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      errorMsg: ""
    };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMsg: error ? String(error.message || error) : "Unexpected UI Error"
    };
  }
  componentDidCatch(error, info) {
    console.error("[NagarDrishti ErrorBoundary Caught]:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return /*#__PURE__*/React.createElement("div", {
        className: "min-h-screen bg-[#F4F7FA] flex items-center justify-center p-4"
      }, /*#__PURE__*/React.createElement("div", {
        className: "max-w-md w-full bg-white rounded-3xl border-4 border-[#0B3B60] shadow-2xl p-6 text-center space-y-4"
      }, /*#__PURE__*/React.createElement("div", {
        className: "w-14 h-14 mx-auto rounded-full bg-red-100 text-red-700 flex items-center justify-center text-3xl font-black"
      }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("h2", {
        className: "text-lg font-black text-[#0B3B60]"
      }, "Portal Session Recovery"), /*#__PURE__*/React.createElement("p", {
        className: "text-xs text-slate-600 leading-relaxed"
      }, "A temporary display interruption occurred. Click below to clear local cache and reload cleanly."), /*#__PURE__*/React.createElement("div", {
        className: "bg-slate-100 rounded-xl p-2 text-[11px] font-mono text-red-700 break-words"
      }, this.state.errorMsg), /*#__PURE__*/React.createElement("div", {
        className: "flex gap-2"
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        onClick: () => {
          try {
            localStorage.removeItem("nagardrishti_citizen_draft");
            localStorage.removeItem("nagardrishti_tour_completed");
          } catch (e) {}
          window.location.reload();
        },
        className: "flex-1 bg-[#FF671F] hover:bg-[#E05514] text-white font-bold py-2.5 px-4 rounded-xl text-xs cursor-pointer"
      }, "Reset Cache & Reload"))));
    }
    return this.props.children;
  }
}

// ========================================================
// HELPER: MULTILINGUAL LOCALIZER (getLoc)
// ========================================================
function getLoc(item, field, lang = 'en') {
  if (!item) return '';
  return item[`${field}_${lang}`] || item[`${field}_en`] || item[field] || '';
}

// Safe JSON storage helpers wrapped in try/catch
function safeStorageGet(key, fallbackVal = null) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallbackVal;
  } catch (e) {
    return fallbackVal;
  }
}
function safeStorageSet(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {}
}
function safeStorageRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {}
}

// ========================================================
// COMPONENT: AUTHENTIC STATE EMBLEM OF INDIA (ASHOKA LION CAPITAL)
// ========================================================
function NationalEmblemLogo({
  className = "w-10 h-12",
  showMotto = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center justify-center select-none",
    title: "\u092D\u093E\u0930\u0924 \u0915\u093E \u0930\u093E\u091C\u091A\u093F\u0939\u094D\u0928 | State Emblem of India"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 120",
    className: className,
    fill: "currentColor",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("g", {
    fill: "#D4AF37"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M50 8 C43 8 38 13 38 20 C38 25 41 29 45 31 C43 35 44 41 47 45 C42 47 38 52 38 58 C38 64 42 68 47 70 L53 70 C58 68 62 64 62 58 C62 52 58 47 53 45 C56 41 57 35 55 31 C59 29 62 25 62 20 C62 13 57 8 50 8 Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M36 22 C30 22 25 27 25 34 C25 40 28 45 32 47 C30 51 31 56 34 60 C29 62 25 67 25 73 C25 78 28 82 33 84 L38 84 C41 80 43 75 43 70 L39 68 C36 66 34 62 34 58 C34 54 36 50 38 48 L35 43 C33 41 32 38 32 34 C32 29 34 25 36 22 Z",
    opacity: "0.9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M64 22 C70 22 75 27 75 34 C75 40 72 45 68 47 C70 51 69 56 66 60 C71 62 75 67 75 73 C75 78 72 82 67 84 L62 84 C59 80 57 75 57 70 L61 68 C64 66 66 62 66 58 C66 54 64 50 62 48 L65 43 C67 41 68 38 68 34 C68 29 66 25 64 22 Z",
    opacity: "0.9"
  })), /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "85",
    width: "60",
    height: "7",
    rx: "2",
    fill: "#0B3B60"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "18",
    y: "92",
    width: "64",
    height: "14",
    rx: "2",
    fill: "#D4AF37"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "99",
    r: "6",
    fill: "#0B3B60"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "99",
    r: "4.5",
    fill: "#FFFFFF"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "99",
    r: "1.5",
    fill: "#0B3B60"
  }), [0, 30, 60, 90, 120, 150].map((deg, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: "50",
    y1: "94.5",
    x2: "50",
    y2: "103.5",
    stroke: "#0B3B60",
    strokeWidth: "0.75",
    transform: `rotate(${deg} 50 99)`
  })), /*#__PURE__*/React.createElement("circle", {
    cx: "30",
    cy: "99",
    r: "2.5",
    fill: "#0B3B60",
    opacity: "0.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "70",
    cy: "99",
    r: "2.5",
    fill: "#0B3B60",
    opacity: "0.8"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "106",
    width: "72",
    height: "4",
    rx: "1.5",
    fill: "#0B3B60"
  })), showMotto && /*#__PURE__*/React.createElement("span", {
    className: "text-[7.5px] font-extrabold tracking-widest text-[#0B3B60] uppercase mt-0.5 font-serif",
    style: {
      letterSpacing: '0.12em'
    }
  }, "\u0938\u0924\u094D\u092F\u092E\u0947\u0935 \u091C\u092F\u0924\u0947"));
}

// ========================================================
// EDGE AI HEURISTIC DEFECT INFERENCE & MATHEMATICAL SCORING
// ========================================================
function inferIssueFromInput(text, defaultCategory = 'Roads', lang = 'en') {
  const hazardDefaults = {
    Roads: {
      en: 'Vehicle wheel rim rupture & two-wheeler skid danger',
      hi: 'दोपहिया वाहन फिसलने और टायर फटने का गंभीर खतरा',
      pa: 'ਦੋਪਹੀਆ ਵਾਹਨਾਂ ਦੇ ਫਿਸਲਣ ਅਤੇ ਟਾਇਰ ਫਟਣ ਦਾ ਖ਼ਤਰਾ'
    },
    Streetlights: {
      en: 'High-voltage electrocution risk & dark-corridor danger',
      hi: 'हाई-वोल्टेज करंट और अंधेरे गलियारे का खतरा',
      pa: 'ਹਾਈ-ਵੋਲਟੇਜ ਕਰੰਟ ਅਤੇ ਹਨੇਰੇ ਦਾ ਖ਼ਤਰਾ'
    },
    Drainage: {
      en: 'Monsoon waterlogging & dengue vector propagation',
      hi: 'मानसूनी जलभराव एवं मच्छर जनित रोग का खतरा',
      pa: 'ਮੀਂਹ ਦਾ ਪਾਣੀ ਭਰਨ ਅਤੇ ਬਿਮਾਰੀਆਂ ਫੈਲਣ ਦਾ ਖ਼ਤਰਾ'
    },
    'Public Toilets': {
      en: 'Biohazard sanitation failure & public health danger',
      hi: 'जैव-खतरा स्वच्छता विफलता और स्वास्थ्य संकट',
      pa: 'ਸਿਹਤ ਸੁਰੱਖਿਆ ਅਤੇ ਸਫ਼ਾਈ ਦਾ ਗੰਭੀਰ ਖ਼ਤਰਾ'
    },
    'Water Facilities': {
      en: 'Drinking water cross-contamination & 1500 L/min loss',
      hi: 'पेयजल संदूषण एवं 1500 लीटर/मिनट जल बर्बादी',
      pa: 'ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦੇ ਦੂਸ਼ਿਤ ਹੋਣ ਅਤੇ ਪਾਣੀ ਬਰਬਾਦੀ ਦਾ ਖ਼ਤਰਾ'
    },
    'Waste Management': {
      en: 'Stray animal vector breeding & walkway obstruction',
      hi: 'आवारा पशु जमावड़ा और पैदल मार्ग अवरोध',
      pa: 'ਅਵਾਰਾ ਪਸ਼ੂਆਂ ਦਾ ਜਮਾਵੜਾ ਅਤੇ ਰਸਤਾ ਰੁਕਾਵਟ'
    },
    'Public Hazards': {
      en: 'Immediate life-safety hazard requiring urgent cordon',
      hi: 'तत्काल सुरक्षा घेराबंदी की आवश्यकता वाला सार्वजनिक खतरा',
      pa: 'ਤੁਰੰਤ ਸੁਰੱਖਿਆ ਬੈਰੀਕੇਡਿੰਗ ਦੀ ਲੋੜ ਵਾਲਾ ਜਨਤਕ ਖ਼ਤਰਾ'
    }
  };
  let cat = defaultCategory;
  let sev = 'Medium';
  let conf = 88;
  const lower = (text || '').toLowerCase();
  if (lower.trim()) {
    if (lower.includes('pothole') || lower.includes('crater') || lower.includes('road') || lower.includes('asphalt') || lower.includes('गड्ढा') || lower.includes('सड़क') || lower.includes('ਟੋਆ')) {
      cat = 'Roads';
      sev = lower.includes('deep') || lower.includes('danger') || lower.includes('highway') || lower.includes('गहरा') || lower.includes('खतरा') ? 'Critical' : 'High';
      conf = 97;
    } else if (lower.includes('spark') || lower.includes('shock') || lower.includes('wire') || lower.includes('light') || lower.includes('dark') || lower.includes('बिजली') || lower.includes('ਤਾਰ')) {
      cat = 'Streetlights';
      sev = lower.includes('spark') || lower.includes('hanging') || lower.includes('live') || lower.includes('करंट') ? 'Critical' : 'High';
      conf = 96;
    } else if (lower.includes('drain') || lower.includes('sewer') || lower.includes('waterlog') || lower.includes('manhole') || lower.includes('नाला') || lower.includes('सीवर')) {
      cat = 'Drainage';
      sev = lower.includes('open') || lower.includes('overflow') || lower.includes('खुला') || lower.includes('भराव') ? 'Critical' : 'High';
      conf = 96;
    } else if (lower.includes('toilet') || lower.includes('urinal') || lower.includes('sanitation') || lower.includes('शौचालय')) {
      cat = 'Public Toilets';
      sev = lower.includes('choked') || lower.includes('blocked') ? 'High' : 'Medium';
      conf = 94;
    } else if (lower.includes('pipe') || lower.includes('leak') || lower.includes('burst') || lower.includes('water') || lower.includes('पानी') || lower.includes('ਪਾਣੀ')) {
      cat = 'Water Facilities';
      sev = lower.includes('burst') || lower.includes('flood') || lower.includes('contaminat') ? 'Critical' : 'High';
      conf = 95;
    } else if (lower.includes('garbage') || lower.includes('dump') || lower.includes('waste') || lower.includes('trash') || lower.includes('कचरा') || lower.includes('कूड़ा')) {
      cat = 'Waste Management';
      sev = lower.includes('overflow') || lower.includes('stink') || lower.includes('rotten') ? 'High' : 'Medium';
      conf = 94;
    } else if (lower.includes('collapse') || lower.includes('hazard') || lower.includes('gas') || lower.includes('खतरा')) {
      cat = 'Public Hazards';
      sev = 'Critical';
      conf = 96;
    }
  }
  const hObj = hazardDefaults[cat] || hazardDefaults.Roads;
  return {
    category: cat,
    severity: sev,
    confidence: conf,
    hazardText: hObj[lang] || hObj.en
  };
}

// 5-Factor Mathematical Attribution Breakdown (total / 100)
function calculateScoreBreakdown(issue) {
  if (!issue) {
    return {
      hazardScore: 30,
      safetyScore: 20,
      crowdScore: 10,
      slaScore: 8,
      assetScore: 8,
      totalScore: 76
    };
  }
  const sev = issue.severityTier || issue.severity || 'Medium';
  const hazardScore = sev === 'Critical' ? 38 : sev === 'High' ? 32 : sev === 'Medium' ? 22 : 14;
  const safetyScore = issue.nearSensitiveZone ? 24 : sev === 'Critical' ? 22 : 17;
  const crowdScore = Math.min(15, Math.max(4, Math.round((issue.affectedCount || 1) / 35 * 15)));
  const slaHours = Number(issue.slaHoursRemaining ?? 24);
  const slaScore = slaHours <= 8 ? 10 : slaHours <= 18 ? 8 : slaHours <= 36 ? 6 : 4;
  const assetScore = issue.nearSensitiveZone ? 10 : 8;
  return {
    hazardScore,
    safetyScore,
    crowdScore,
    slaScore,
    assetScore,
    totalScore: Math.min(100, hazardScore + safetyScore + crowdScore + slaScore + assetScore)
  };
}

// Team Workload Aggregation per Crew Unit
function calculateTeamWorkload(issues) {
  const map = {};
  (issues || []).forEach(issue => {
    const crew = issue.assignedCrew_en || 'Zonal Rapid Action Squad';
    if (!map[crew]) {
      map[crew] = {
        crew,
        active: 0,
        critical: 0,
        resolved: 0
      };
    }
    if (issue.status === 'Resolved') {
      map[crew].resolved += 1;
    } else {
      map[crew].active += 1;
      if ((issue.severityTier || issue.severity) === 'Critical') {
        map[crew].critical += 1;
      }
    }
  });
  return Object.values(map).sort((a, b) => b.active + b.critical - (a.active + a.critical));
}

// ========================================================
// REVERSE GEOCODING AREA RESOLVER
// ========================================================
function resolveAreaName(lat, lng, ward, lang = 'en') {
  if (!lat || !lng) return ward || 'Municipal Zone';
  if (Math.abs(lat - 31.253) < 0.008 && Math.abs(lng - 75.704) < 0.01) {
    return lang === 'hi' ? 'जीटी रोड एक्सप्रेस कॉरिडोर (मॉडल टाउन / सिविल अस्पताल)' : lang === 'pa' ? 'ਜੀ.ਟੀ. ਰੋਡ ਐਕਸਪ੍ਰੈਸ ਕੋਰੀਡੋਰ (ਮਾਡਲ ਟਾਊਨ / ਸਿਵਲ ਹਸਪਤਾਲ)' : 'GT Road Corridor (Model Town / Civil Hospital)';
  }
  return ward || `Ward Sector (${Number(lat).toFixed(4)}° N, ${Number(lng).toFixed(4)}° E)`;
}

// ========================================================
// OFFICER AI QUERY COPILOT
// ========================================================
function executeOfficerAiQuery(rawQuery, allIssues, lang = 'en') {
  if (!rawQuery || !rawQuery.trim()) {
    return {
      filteredIssues: allIssues,
      aiSummary: null
    };
  }
  const q = rawQuery.toLowerCase().trim();
  let filtered = allIssues;
  if (q.includes('pothole') || q.includes('crater') || q.includes('road') || q.includes('गड्ढा') || q.includes('सड़क') || q.includes('ਟੋਆ')) {
    filtered = filtered.filter(i => i.category === 'Roads');
  } else if (q.includes('light') || q.includes('wire') || q.includes('dark') || q.includes('बिजली') || q.includes('ਤਾਰ')) {
    filtered = filtered.filter(i => i.category === 'Streetlights');
  } else if (q.includes('drain') || q.includes('sewer') || q.includes('waterlog') || q.includes('नाला') || q.includes('सीवर') || q.includes('ਗੰਦਾ')) {
    filtered = filtered.filter(i => i.category === 'Drainage');
  } else if (q.includes('water') || q.includes('pipe') || q.includes('पानी') || q.includes('ਪਾਣੀ')) {
    filtered = filtered.filter(i => i.category === 'Water Facilities');
  } else if (q.includes('garbage') || q.includes('waste') || q.includes('dump') || q.includes('कचरा') || q.includes('कूड़ा')) {
    filtered = filtered.filter(i => i.category === 'Waste Management');
  } else if (q.includes('hazard') || q.includes('danger') || q.includes('खतरा') || q.includes('ਖ਼ਤਰਾ')) {
    filtered = filtered.filter(i => i.severity === 'Critical' || i.category === 'Public Hazards');
  }
  if (q.includes('critical') || q.includes('urgent') || q.includes('गंभीर') || q.includes('ਗੰਭੀਰ')) {
    filtered = filtered.filter(i => i.severity === 'Critical');
  }
  if (q.includes('ward 12') || q.includes('lpu') || q.includes('12')) {
    filtered = filtered.filter(i => (i.ward_en || '').includes('12'));
  } else if (q.includes('ward 4') || q.includes('model town') || q.includes('04')) {
    filtered = filtered.filter(i => (i.ward_en || '').includes('4') || (i.ward_en || '').includes('04'));
  }
  if (q.includes('sla') || q.includes('breach') || q.includes('expir') || q.includes('समय-सीमा')) {
    filtered = filtered.filter(i => (i.slaHoursRemaining ?? 24) <= 12 && i.status !== 'Resolved');
  }
  if (q.includes('crowd') || q.includes('endorse') || q.includes('support') || q.includes('समर्थन')) {
    filtered = filtered.filter(i => (i.affectedCount || 1) >= 15);
  }
  if (q.includes('misuse') || q.includes('audit') || q.includes('दुरुपयोग')) {
    filtered = filtered.filter(i => i.isMisuseFlagged || i.authenticityScore && i.authenticityScore < 95);
  }
  if (filtered.length === allIssues.length && q.length > 2) {
    filtered = allIssues.filter(i => {
      const matchText = ((i.id || '') + ' ' + (i.title_en || '') + ' ' + (i.title_hi || '') + ' ' + (i.location_en || '') + ' ' + (i.ward_en || '') + ' ' + (i.damageSummary_en || '')).toLowerCase();
      return matchText.includes(q);
    });
  }
  const count = filtered.length;
  const criticalCount = filtered.filter(i => i.severity === 'Critical').length;
  const topWard = filtered[0] ? getLoc(filtered[0], 'ward', lang) : 'Central Zone';
  let aiSummary = '';
  if (lang === 'hi') {
    aiSummary = `MoHUA एआई विश्लेषण: खोजे गए मापदंड के अनुसार ${count} अवसंरचना मुद्दे मिले (${criticalCount} अति-गंभीर)। सर्वाधिक प्रभावित क्षेत्र: ${topWard}। सिफारिश: त्वरित कार्रवाई हेतु क्षेत्रीय दस्ते को प्राथमिकता कार्य आदेश (WO-4) जारी करें।`;
  } else if (lang === 'pa') {
    aiSummary = `MoHUA ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ: ਦਿੱਤੇ ਮਾਪਦੰਡ ਅਨੁਸਾਰ ${count} ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਮਾਮਲੇ ਮਿਲੇ (${criticalCount} ਅਤਿ-ਗੰਭੀਰ)। ਸਭ ਤੋਂ ਵੱਧ ਪ੍ਰਭਾਵਿਤ ਖੇਤਰ: ${topWard}। ਸਿਫਾਰਸ਼: ਤੁਰੰਤ ਕਾਰਵਾਈ ਲਈ ਸੰਬੰਧਿਤ ਟੀਮ ਨੂੰ ਤਰਜੀਹੀ ਵਰਕ ਆਰਡਰ (WO-4) ਜਾਰੀ ਕਰੋ।`;
  } else {
    aiSummary = `MoHUA AI Copilot Synthesis: Identified ${count} matching grievances (${criticalCount} critical) aligned with your semantic query. Primary concentration in ${topWard}. Recommended Action: Issue accelerated civil repair work orders (MoHUA WO-4) and co-dispatch squad leads.`;
  }
  return {
    filteredIssues: filtered,
    aiSummary
  };
}

// ========================================================
// CLIENT-SIDE IMAGE COMPRESSION (CANVAS ~1600PX, JPEG 0.8)
// ========================================================
function compressImage(file, maxWidth = 1600, maxHeight = 1600, quality = 0.8) {
  return new Promise(resolve => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round(height * maxWidth / width);
            width = maxWidth;
          } else {
            width = Math.round(width * maxHeight / height);
            height = maxHeight;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(e.target.result);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

// ========================================================
// HAVERSINE DISTANCE & SENSITIVE ZONE HELPER
// ========================================================
function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}
function checkSensitiveZoneProximity(lat, lng) {
  if (!lat || !lng || !SENSITIVE_ZONES_LIST) return null;
  for (const zone of SENSITIVE_ZONES_LIST) {
    const dist = calculateDistanceMeters(lat, lng, zone.lat, zone.lng);
    if (dist <= 200) {
      return {
        ...zone,
        distance_m: dist
      };
    }
  }
  return null;
}
function formatCurrencyINR(amount) {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(amount));
}
function exportIssuesToCsv(issues, filename = 'NagarDrishti_Grievances.csv') {
  if (!issues || issues.length === 0) return;
  const headers = ['ID', 'Title', 'Category', 'Severity_Tier', 'Ward', 'Status', 'AI_Priority_Score', 'SLA_Hours_Left', 'Affected_Citizens', 'Reported_At'];
  const rows = issues.map(i => [i.id, `"${(i.title_en || '').replace(/"/g, '""')}"`, i.category, i.severityTier || i.severity, `"${(i.ward_en || '').replace(/"/g, '""')}"`, i.status, i.aiPriorityScore || 0, i.slaHoursRemaining ?? 0, i.affectedCount || 1, `"${i.reportedAt_en || ''}"`]);
  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;'
  });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ========================================================
// INTERACTIVE BEFORE / AFTER DRAG SLIDER
// ========================================================
function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeLabel = "Before (Reported)",
  afterLabel = "After (Restored)"
}) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const handleMove = clientX => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width) return;
    const x = clientX - rect.left;
    let percent = x / rect.width * 100;
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;
    setSliderPos(percent);
  };
  const handleTouchMove = e => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };
  const handleImgError = e => {
    e.target.onerror = null;
    e.target.src = FALLBACK_ISSUE_IMAGE;
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: containerRef,
    className: "relative w-full h-56 sm:h-64 rounded-xl overflow-hidden select-none border-2 border-slate-300 shadow-inner cursor-ew-resize touch-none bg-slate-900",
    onMouseDown: e => {
      e.preventDefault();
      isDragging.current = true;
      handleMove(e.clientX);
    },
    onMouseMove: e => {
      if (isDragging.current) {
        e.preventDefault();
        handleMove(e.clientX);
      }
    },
    onMouseUp: () => {
      isDragging.current = false;
    },
    onMouseLeave: () => {
      isDragging.current = false;
    },
    onTouchStart: e => {
      isDragging.current = true;
      handleTouchMove(e);
    },
    onTouchMove: e => {
      if (isDragging.current) {
        handleTouchMove(e);
      }
    },
    onTouchEnd: () => {
      isDragging.current = false;
    },
    title: "Drag handle left or right to compare defect vs restored photo",
    "aria-label": "Before and after repair comparison slider"
  }, /*#__PURE__*/React.createElement("img", {
    src: afterUrl || beforeUrl || FALLBACK_ISSUE_IMAGE,
    onError: handleImgError,
    alt: "After repair",
    className: "absolute inset-0 w-full h-full object-cover pointer-events-none"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-2 right-2 bg-emerald-800/90 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow z-10 pointer-events-none"
  }, afterLabel), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 overflow-hidden pointer-events-none",
    style: {
      width: `${sliderPos}%`
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: beforeUrl || FALLBACK_ISSUE_IMAGE,
    onError: handleImgError,
    alt: "Before defect",
    className: "absolute inset-0 w-full h-full object-cover max-w-none",
    style: {
      width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
      height: '100%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-2 left-2 bg-red-800/90 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow z-10 pointer-events-none"
  }, beforeLabel)), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none",
    style: {
      left: `${sliderPos}%`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white border-2 border-[#0B3B60] rounded-full shadow-lg flex items-center justify-center text-[#0B3B60] text-xs font-black"
  }, "\u21C4")));
}

// ========================================================
// SEVERITY TIER BADGE & STATUS BADGE
// ========================================================
function SeverityTierBadge({
  tier,
  severity,
  t,
  showSla = false,
  className = ""
}) {
  const actualTier = tier || severity || "Medium";
  const tiersConfig = {
    Critical: {
      icon: '!',
      colorBg: 'bg-red-600',
      colorLight: 'bg-red-50 text-red-900 border-red-300',
      defaultLabel: 'Critical',
      slaLabel: 'Dispatch immediately. SLA 24 h.'
    },
    High: {
      icon: '▲',
      colorBg: 'bg-orange-500',
      colorLight: 'bg-orange-50 text-orange-950 border-orange-300',
      defaultLabel: 'High',
      slaLabel: 'Same-day. SLA 24 h. Auto-bumps up after 6 h.'
    },
    Medium: {
      icon: '●',
      colorBg: 'bg-amber-500',
      colorLight: 'bg-amber-50 text-amber-950 border-amber-300',
      defaultLabel: 'Medium',
      slaLabel: 'Zone batch crew. SLA 7 days.'
    },
    Low: {
      icon: '▼',
      colorBg: 'bg-teal-600',
      colorLight: 'bg-teal-50 text-teal-950 border-teal-300',
      defaultLabel: 'Low',
      slaLabel: 'Routine cycle. SLA 14 days.'
    }
  };
  const cfg = tiersConfig[actualTier] || tiersConfig.Medium;
  const key = String(actualTier).toLowerCase();
  const localizedTier = t?.severityTiers?.[key]?.name || cfg.defaultLabel;
  const localizedSla = t?.severityTiers?.[key]?.sla || cfg.slaLabel;
  return /*#__PURE__*/React.createElement("div", {
    className: `inline-flex items-center gap-1.5 ${className}`
  }, /*#__PURE__*/React.createElement("span", {
    className: `inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-extrabold border shadow-sm ${cfg.colorLight}`
  }, /*#__PURE__*/React.createElement("span", {
    className: `inline-block w-4 h-4 rounded text-center text-white text-[10px] leading-4 font-mono font-black mr-1 ${cfg.colorBg}`
  }, cfg.icon), /*#__PURE__*/React.createElement("span", null, localizedTier)), showSla && /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-[#486581] font-semibold hidden sm:inline"
  }, "\u23F1\uFE0F ", localizedSla));
}
const SeverityBadge = SeverityTierBadge;
function StatusBadge({
  status,
  t
}) {
  const label = t?.statuses?.[status] || status || 'Pending';
  const classes = status === 'Resolved' ? 'bg-emerald-100 text-[#138808] border-emerald-300 font-extrabold' : status === 'In Progress' ? 'bg-blue-100 text-blue-800 border-blue-300' : status === 'Verified' ? 'bg-purple-100 text-purple-800 border-purple-300' : status === 'Assigned' ? 'bg-indigo-100 text-indigo-800 border-indigo-300' : 'bg-amber-100 text-amber-800 border-amber-300';
  return /*#__PURE__*/React.createElement("span", {
    className: `inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border ${classes}`
  }, label);
}

// ========================================================
// CONTEXT-AWARE 4-BAR SCORING BREAKDOWN
// ========================================================
function ContextScoringCard({
  issue,
  onOpenExplainModal,
  t,
  lang = 'en'
}) {
  if (!issue) return null;
  const bar1 = issue.aiDamageScore || (issue.severity === 'Critical' ? 92 : issue.severity === 'High' ? 82 : 60);
  const bar2 = issue.realWorldRiskScore || (issue.nearSensitiveZone ? 95 : 75);
  const bar3 = issue.duplicateBoostScore || Math.min(100, (issue.affectedCount || 1) * 25);
  const bar4 = issue.slaAgeScore || Math.max(20, 100 - (issue.slaHoursRemaining || 24) * 3);
  const reason = issue[`contextReason_${lang}`] || issue.contextReason_en || (issue.severity === 'Critical' ? 'Critical priority: emergency hazard near sensitive zone with 24h SLA.' : 'Ranked high: public footfall corridor and community reports.');
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border-2 border-slate-300 rounded-2xl p-3.5 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5 min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base shrink-0"
  }, "\u2696\uFE0F"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-black text-[#0B3B60] truncate"
  }, t?.contextScoring?.title || 'Context-Aware Priority Breakdown')), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 shrink-0"
  }, onOpenExplainModal && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenExplainModal(issue),
    className: "text-[11px] font-bold text-[#FF671F] hover:underline cursor-pointer",
    title: "Open full 5-factor mathematical priority matrix",
    "aria-label": "Open priority formula explanation"
  }, t?.dashboard?.btnWhyPriority || 'Why?', " \u2139\uFE0F"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-mono font-black text-[#D32F2F] bg-red-100 px-2 py-0.5 rounded border border-red-300"
  }, issue.aiPriorityScore || 90, "/100"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 text-xs"
  }, [{
    label: t?.contextScoring?.bar1 || '1. AI Damage Telemetry',
    val: bar1,
    barCls: 'bg-red-600',
    txtCls: 'text-red-700'
  }, {
    label: t?.contextScoring?.bar2 || '2. Real-World Risk (Hazards & Sensitive Zone)',
    val: bar2,
    barCls: 'bg-orange-500',
    txtCls: 'text-orange-700'
  }, {
    label: t?.contextScoring?.bar3 || '3. Duplicate Boost (Community "Me Too")',
    val: bar3,
    barCls: 'bg-amber-500',
    txtCls: 'text-amber-700'
  }, {
    label: t?.contextScoring?.bar4 || '4. SLA Age & Escalation',
    val: bar4,
    barCls: 'bg-blue-600',
    txtCls: 'text-blue-700'
  }].map((item, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-[#102A43] font-bold text-[11px] mb-0.5"
  }, /*#__PURE__*/React.createElement("span", null, item.label), /*#__PURE__*/React.createElement("span", {
    className: `font-mono ${item.txtCls}`
  }, item.val, "/100")), /*#__PURE__*/React.createElement("div", {
    className: "w-full bg-slate-200 h-2 rounded-full overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: `${item.barCls} h-full rounded-full transition-all duration-500`,
    style: {
      width: `${Math.min(100, item.val)}%`
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-2.5 rounded-xl border border-slate-300 text-xs text-[#0B3B60] font-semibold flex items-start space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm shrink-0"
  }, "\uD83D\uDCA1"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#486581] font-bold uppercase tracking-wider block"
  }, t?.contextScoring?.reasonPrefix || 'Priority Justification:'), /*#__PURE__*/React.createElement("p", {
    className: "leading-snug"
  }, reason))));
}

// ========================================================
// MINI REPORT PIN MAP (4-TIER COLOR PIN & CONFIRMED COORDINATES)
// ========================================================
function MiniReportPinMap({
  lat,
  lng,
  tier = 'Critical',
  areaName = '',
  height = '180px'
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const [mapUnavailable, setMapUnavailable] = useState(typeof L === 'undefined');
  const tierColors = {
    Critical: '#DC2626',
    High: '#EA580C',
    Medium: '#D97706',
    Low: '#138808'
  };
  const color = tierColors[tier] || '#DC2626';
  useEffect(() => {
    if (!containerRef.current || !lat || !lng) return;
    if (typeof L === 'undefined') {
      setMapUnavailable(true);
      return;
    }
    setMapUnavailable(false);
    if (mapRef.current) {
      try {
        mapRef.current.remove();
      } catch (e) {}
      mapRef.current = null;
    }
    let timer = null;
    try {
      const map = L.map(containerRef.current, {
        center: [Number(lat), Number(lng)],
        zoom: 15,
        zoomControl: false,
        scrollWheelZoom: false,
        dragging: false,
        touchZoom: false,
        doubleClickZoom: false,
        attributionControl: false
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19
      }).addTo(map);
      const pinIcon = L.divIcon({
        className: 'mini-pin',
        html: `<div style="background:${color}; border:2.5px solid #FFFFFF; border-radius:50% 50% 50% 0; transform:rotate(-45deg); width:28px; height:28px; box-shadow:0 3px 8px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center;">
                 <div style="background:#FFFFFF; border-radius:50%; width:8px; height:8px; transform:rotate(45deg);"></div>
               </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28]
      });
      L.marker([Number(lat), Number(lng)], {
        icon: pinIcon
      }).addTo(map);
      L.circle([Number(lat), Number(lng)], {
        color: color,
        fillColor: color,
        fillOpacity: 0.18,
        weight: 1.5,
        radius: 80
      }).addTo(map);
      mapRef.current = map;
      timer = setTimeout(() => {
        if (mapRef.current) mapRef.current.invalidateSize();
      }, 250);
    } catch (err) {
      console.warn('Mini map error:', err);
    }
    return () => {
      if (timer) clearTimeout(timer);
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (e) {}
        mapRef.current = null;
      }
    };
  }, [lat, lng, tier, areaName]);
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl overflow-hidden border-2 border-slate-300 shadow-sm bg-slate-100 relative group"
  }, mapUnavailable ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: height
    },
    className: "flex flex-col items-center justify-center bg-slate-200 text-[#0B3B60] p-4 text-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl mb-1"
  }, "\uD83D\uDCCD"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold"
  }, areaName || 'Georeferenced Site Pin'), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-mono text-slate-600"
  }, Number(lat).toFixed(4), "\xB0 N, ", Number(lng).toFixed(4), "\xB0 E")) : /*#__PURE__*/React.createElement("div", {
    ref: containerRef,
    style: {
      width: '100%',
      height: height
    },
    className: "z-0"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0B3B60] border border-slate-300 shadow flex items-center justify-between z-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "truncate pr-2 font-mono text-[11px]"
  }, "\uD83D\uDCCD ", areaName || `${Number(lat).toFixed(4)}° N, ${Number(lng).toFixed(4)}° E`), /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 text-[10px] font-black uppercase px-2 py-0.5 rounded text-white shadow-sm",
    style: {
      background: color
    }
  }, tier)));
}

// ========================================================
// INTERACTIVE LOCATION PICKER MAP MODAL (HOOK-SAFE WRAPPER + INNER)
// ========================================================
function LocationPickerMapModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(LocationPickerMapModalInner, props);
}
function LocationPickerMapModalInner({
  onClose,
  initialCoords,
  initialArea,
  onConfirmPin,
  lang
}) {
  const [coords, setCoords] = useState(initialCoords || {
    lat: 31.2536,
    lng: 75.7037
  });
  const [areaName, setAreaName] = useState(initialArea || 'GT Road Express Corridor, Phagwara');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const reverseGeocode = async (lat, lng) => {
    setIsReverseGeocoding(true);
    try {
      const resp = await fetch(`/api/geocode/reverse?lat=${lat}&lng=${lng}`);
      if (resp.ok) {
        const data = await resp.json();
        if (data.area_name) setAreaName(data.area_name);
        return;
      }
      setAreaName(resolveAreaName(lat, lng, `Municipal Sector (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E)`, lang));
    } catch (e) {
      setAreaName(resolveAreaName(lat, lng, `Municipal Sector (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E)`, lang));
    } finally {
      setIsReverseGeocoding(false);
    }
  };
  const handleSearch = async e => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
      const resp = await fetch(`/api/geocode/search?q=${encodeURIComponent(searchQuery.trim())}`);
      if (resp.ok) {
        const data = await resp.json();
        setSearchResults(data.results || []);
        setIsSearching(false);
        return;
      }
    } catch (err) {}
    // Fallback local landmark search if running file:// standalone
    setSearchResults([{
      display_name: `${searchQuery}, Central Corridor, Phagwara`,
      lat: '31.2536',
      lon: '75.7037',
      area_name: `${searchQuery}, Phagwara`
    }]);
    setIsSearching(false);
  };
  const selectSearchResult = item => {
    const newLat = parseFloat(item.lat);
    const newLng = parseFloat(item.lon);
    setCoords({
      lat: newLat,
      lng: newLng
    });
    setAreaName(item.area_name || item.display_name.split(',')[0]);
    setSearchResults([]);
    setSearchQuery('');
    if (mapInstanceRef.current && markerRef.current) {
      mapInstanceRef.current.flyTo([newLat, newLng], 16);
      markerRef.current.setLatLng([newLat, newLng]);
    }
  };
  useEffect(() => {
    if (!mapContainerRef.current || typeof L === 'undefined') return;
    if (mapInstanceRef.current) {
      try {
        mapInstanceRef.current.remove();
      } catch (e) {}
      mapInstanceRef.current = null;
    }
    let timer = null;
    try {
      const map = L.map(mapContainerRef.current, {
        center: [coords.lat, coords.lng],
        zoom: 15,
        zoomControl: true
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap | MoHUA'
      }).addTo(map);
      const pinIcon = L.divIcon({
        className: 'picker-pin',
        html: `<div style="background:#DC2626; border:3px solid #FFFFFF; border-radius:50% 50% 50% 0; transform:rotate(-45deg); width:34px; height:34px; box-shadow:0 3px 10px rgba(0,0,0,0.45); display:flex; align-items:center; justify-content:center; cursor:grab;">
                 <div style="background:#FFFFFF; border-radius:50%; width:10px; height:10px; transform:rotate(45deg);"></div>
               </div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 34]
      });
      const marker = L.marker([coords.lat, coords.lng], {
        draggable: true,
        icon: pinIcon
      }).addTo(map);
      markerRef.current = marker;
      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        setCoords({
          lat: pos.lat,
          lng: pos.lng
        });
        reverseGeocode(pos.lat, pos.lng);
      });
      map.on('click', e => {
        marker.setLatLng(e.latlng);
        setCoords({
          lat: e.latlng.lat,
          lng: e.latlng.lng
        });
        reverseGeocode(e.latlng.lat, e.latlng.lng);
      });
      mapInstanceRef.current = map;
      timer = setTimeout(() => {
        if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
      }, 280);
    } catch (err) {
      console.warn('Location picker map error:', err);
    }
    return () => {
      if (timer) clearTimeout(timer);
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (e) {}
        mapInstanceRef.current = null;
      }
    };
  }, []);
  const handleConfirm = () => {
    onConfirmPin({
      lat: coords.lat,
      lng: coords.lng,
      areaName
    });
    onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-[60] bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[95vh] flex flex-col border-4 border-[#0B3B60] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-4 sm:p-5 border-b-4 border-[#FF671F] flex items-center justify-between shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl"
  }, "\uD83D\uDDFA\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-black leading-tight"
  }, lang === 'hi' ? 'मानचित्र पर सटीक स्थान चुनें' : lang === 'pa' ? 'ਨਕਸ਼ੇ ਤੇ ਸਹੀ ਸਥਾਨ ਚੁਣੋ' : 'Pick Exact Spot on Map'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-300"
  }, lang === 'hi' ? 'पिन को खींचें या नक्शे पर टैप करके सटीक स्थल तय करें' : lang === 'pa' ? 'ਪਿੰਨ ਨੂੰ ਖਿੱਚੋ ਜਾਂ ਨਕਸ਼ੇ ਤੇ ਟੈਪ ਕਰਕੇ ਸਹੀ ਥਾਂ ਚੁਣੋ' : 'Drag pin or tap map to set exact coordinates. Reverse geocoded automatically.'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm transition cursor-pointer",
    title: "Close Map Picker",
    "aria-label": "Close Map Picker"
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-100 border-b border-slate-200 shrink-0"
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSearch,
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    placeholder: lang === 'hi' ? 'पता या लैंडमार्क खोजें (उदा. सिविल अस्पताल, जीटी रोड)...' : lang === 'pa' ? 'ਪਤਾ ਜਾਂ ਲੈਂਡਮਾਰਕ ਖੋਜੋ (ਜਿਵੇਂ ਸਿਵਲ ਹਸਪਤਾਲ, ਜੀ.ਟੀ. ਰੋਡ)...' : 'Search address or landmark (e.g. Civil Hospital, GT Road)...',
    className: "flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: isSearching,
    className: "bg-[#0B3B60] hover:bg-[#082842] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1 cursor-pointer shrink-0",
    title: "Search Address or Landmark via Nominatim",
    "aria-label": "Search location"
  }, /*#__PURE__*/React.createElement("span", null, isSearching ? '⏳' : '🔍'), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'खोजें' : lang === 'pa' ? 'ਖੋਜੋ' : 'Search'))), searchResults.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "mt-2 bg-white rounded-xl border border-slate-300 shadow-md p-2 space-y-1 max-h-36 overflow-y-auto"
  }, searchResults.map((res, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    onClick: () => selectSearchResult(res),
    className: "w-full text-left px-2.5 py-1.5 hover:bg-blue-50 rounded-lg text-xs font-semibold text-[#0B3B60] flex items-center space-x-2 transition cursor-pointer"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCD"), /*#__PURE__*/React.createElement("span", {
    className: "truncate"
  }, res.display_name))))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-h-[280px] sm:min-h-[340px] relative bg-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    ref: mapContainerRef,
    className: "w-full h-full min-h-[280px]"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-2 right-2 z-[400] bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-md text-[11px] font-bold text-[#0B3B60] border border-slate-300 shadow"
  }, "\uD83D\uDCA1 ", lang === 'hi' ? 'पिन खींचें या नक्शे पर टैप करें' : lang === 'pa' ? 'ਪਿੰਨ ਖਿੱਚੋ ਜਾਂ ਨਕਸ਼ੇ ਤੇ ਟੈਪ ਕਰੋ' : 'Drag pin or tap map to place')), /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-left w-full sm:w-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-black text-[#0B3B60] uppercase tracking-wider"
  }, lang === 'hi' ? 'चयनित क्षेत्र:' : lang === 'pa' ? 'ਚੁਣਿਆ ਗਿਆ ਖੇਤਰ:' : 'Selected Area:'), isReverseGeocoding && /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-amber-600 font-bold animate-pulse"
  }, "Detecting area...")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-[#102A43] truncate max-w-sm"
  }, "\uD83D\uDCCD ", areaName), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] font-mono text-[#486581]"
  }, "GPS: ", Number(coords.lat).toFixed(5), "\xB0 N, ", Number(coords.lng).toFixed(5), "\xB0 E")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 w-full sm:w-auto justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer",
    title: "Cancel Pin Selection",
    "aria-label": "Cancel"
  }, lang === 'hi' ? 'रद्द करें' : lang === 'pa' ? 'ਰੱਦ ਕਰੋ' : 'Cancel'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleConfirm,
    className: "bg-[#138808] hover:bg-[#0E6606] text-white font-black px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-1.5 cursor-pointer",
    title: "Confirm chosen pin coordinates for grievance report",
    "aria-label": "Confirm Pin Location"
  }, /*#__PURE__*/React.createElement("span", null, "\u2713"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'पिन पुष्टि करें' : lang === 'pa' ? 'ਪਿੰਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ' : 'Confirm Pin'))))));
}

// ========================================================
// DRISHTI AI ASSISTANT PANEL (HOOK-SAFE WRAPPER + INNER)
// ========================================================
function DrishtiAiPanel(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(DrishtiAiPanelInner, props);
}
function DrishtiAiPanelInner({
  onClose,
  onApplyPolishedDraft,
  issues,
  activeRole,
  lang,
  t
}) {
  const [aiTab, setAiTab] = useState(activeRole === 'officer' ? 'officer' : 'citizen');
  const [roughText, setRoughText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [polishedResult, setPolishedResult] = useState(null);
  const [officerQuery, setOfficerQuery] = useState('');
  const [officerAnswer, setOfficerAnswer] = useState(null);
  const [ticketSearch, setTicketSearch] = useState('');
  const [ticketExplanation, setTicketExplanation] = useState(null);
  const handlePolishNotes = async e => {
    if (e) e.preventDefault();
    if (!roughText.trim()) return;
    setIsProcessing(true);
    setPolishedResult(null);
    try {
      const resp = await fetch('/api/drishti/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: roughText,
          role: 'citizen',
          task: 'polish',
          lang
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        setPolishedResult(data);
        setIsProcessing(false);
        return;
      }
    } catch (err) {}
    // Local fallback synthesis if offline / standalone HTML
    const inferred = inferIssueFromInput(roughText, 'Roads', lang);
    setPolishedResult({
      suggested_category: inferred.category,
      suggested_severity: inferred.severity,
      sla_hours: inferred.severity === 'Critical' ? 24 : 48,
      title: `${inferred.category}: ${roughText.slice(0, 60)}`,
      polished_description: `Formal MoHUA Telemetry Report: ${roughText}. Classified as ${inferred.severity} priority (${inferred.confidence}% confidence). ${inferred.hazardText}.`
    });
    setIsProcessing(false);
  };
  const handleOfficerAsk = async queryText => {
    const q = queryText || officerQuery;
    if (!q.trim()) return;
    setIsProcessing(true);
    setOfficerAnswer(null);
    try {
      const resp = await fetch('/api/drishti/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: q,
          role: 'officer',
          task: 'query',
          lang
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        setOfficerAnswer(data);
        setIsProcessing(false);
        return;
      }
    } catch (err) {}
    const localRes = executeOfficerAiQuery(q, issues, lang);
    setOfficerAnswer({
      answer: localRes.aiSummary,
      data_points: localRes.filteredIssues.slice(0, 4).map(i => ({
        id: i.id,
        title: getLoc(i, 'title', lang),
        severity: i.severity,
        tier: i.severity
      }))
    });
    setIsProcessing(false);
  };
  const handleExplainTicket = id => {
    const targetId = (id || ticketSearch).trim().toUpperCase();
    if (!targetId) return;
    const cleaned = targetId.replace(/[\s#_]/g, '-').replace(/-+/g, '-');
    const core = cleaned.replace(/^(CIV|NGD|INF|ND|TKT)-?/, '').replace(/^-+|-+$/g, '');
    const found = issues.find(i => {
      const iId = i.id.toUpperCase();
      if (iId === cleaned) return true;
      const iCore = iId.replace(/^(CIV|NGD|INF|ND|TKT)-?/, '').replace(/^-+|-+$/g, '');
      return core && (core === iCore || iCore.endsWith(core));
    });
    if (found) {
      setTicketExplanation({
        found: true,
        issue: found
      });
    } else {
      setTicketExplanation({
        found: false,
        message: lang === 'hi' ? 'इस आईडी के लिए कोई शिकायत नहीं मिली।' : lang === 'pa' ? 'ਇਸ ਆਈਡੀ ਲਈ ਕੋਈ ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਮਿਲੀ।' : 'No grievance found for this ID.'
      });
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/75 backdrop-blur-sm flex justify-end animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l-4 border-[#FF671F] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-4 sm:p-5 border-b-2 border-[#FF671F] flex items-center justify-between shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl animate-pulse"
  }, "\u2728"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-black leading-tight"
  }, lang === 'hi' ? 'दृष्टि एआई सहायक' : lang === 'pa' ? 'ਦ੍ਰਿਸ਼ਟੀ ਏਆਈ ਸਹਾਇਕ' : 'Drishti AI Assistant'), /*#__PURE__*/React.createElement("span", {
    className: "bg-[#FF671F] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full"
  }, "MoHUA AI")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-300"
  }, lang === 'hi' ? 'नागरिक शिकायत ड्राफ्टर एवं अधिकारी एनएलपी' : lang === 'pa' ? 'ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤ ਡ੍ਰਾਫਟਰ ਅਤੇ ਅਧਿਕਾਰੀ ਐਨਐਲਪੀ' : 'Citizen Grievance Polisher & Authority NLP'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm transition cursor-pointer",
    title: "Close Drishti AI Assistant",
    "aria-label": "Close Drishti AI Assistant"
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "flex bg-slate-100 p-1.5 border-b border-slate-200 shrink-0",
    role: "tablist"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setAiTab('citizen'),
    className: `flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer ${aiTab === 'citizen' ? 'bg-[#0B3B60] text-white shadow' : 'text-slate-600 hover:text-[#0B3B60]'}`
  }, /*#__PURE__*/React.createElement("span", null, "\u270D\uFE0F"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'नागरिक ड्राफ्टर' : lang === 'pa' ? 'ਨਾਗਰਿਕ ਡ੍ਰਾਫਟਰ' : 'Citizen Drafter')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setAiTab('officer'),
    className: `flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer ${aiTab === 'officer' ? 'bg-[#FF671F] text-white shadow' : 'text-slate-600 hover:text-[#0B3B60]'}`
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCA"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'अधिकारी क्वेरी' : lang === 'pa' ? 'ਅਧਿਕਾਰੀ ਕੁਏਰੀ' : 'Officer Query')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setAiTab('guide'),
    className: `flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer ${aiTab === 'guide' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600 hover:text-[#0B3B60]'}`
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCD6"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'पोर्टल गाइड' : lang === 'pa' ? 'ਗਾਈਡ' : 'Guide'))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
  }, aiTab === 'citizen' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-orange-50 border border-orange-200 rounded-2xl p-3.5 text-xs text-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-bold flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCA1"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'अपनी भाषा में साधारण शब्द लिखें:' : lang === 'pa' ? 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਧਾਰਨ ਸ਼ਬਦ ਲਿਖੋ:' : 'Type rough thoughts in any language:')), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-600 mt-1"
  }, lang === 'hi' ? 'जैसे: "अस्पताल के सामने बड़ा गड्ढा पानी भर गया दोपहिया फिसल रहे हैं"' : lang === 'pa' ? 'ਜਿਵੇਂ: "ਹਸਪਤਾਲ ਸਾਹਮਣੇ ਵੱਡਾ ਟੋਆ ਪਾਣੀ ਭਰਿਆ ਸਕੂਟਰ ਫਿਸਲ ਰਹੇ ਹਨ"' : 'e.g. "big water leak opposite hospital road breaking and bikes slipping"')), /*#__PURE__*/React.createElement("form", {
    onSubmit: handlePolishNotes,
    className: "space-y-2.5"
  }, /*#__PURE__*/React.createElement("textarea", {
    rows: "3",
    value: roughText,
    onChange: e => setRoughText(e.target.value),
    placeholder: lang === 'hi' ? 'यहाँ अपनी समस्या के बारे में लिखें...' : lang === 'pa' ? 'ਇੱਥੇ ਆਪਣੀ ਸਮੱਸਿਆ ਬਾਰੇ ਲਿਖੋ...' : 'Describe what you saw in plain words...',
    className: "w-full bg-[#F4F7FA] border border-slate-300 rounded-xl p-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, [lang === 'hi' ? 'अस्पताल के पास गहरा गड्ढा' : lang === 'pa' ? 'ਹਸਪਤਾਲ ਨੇੜੇ ਡੂੰਘਾ ਟੋਆ' : 'Deep crater near hospital', lang === 'hi' ? 'खुले तार स्ट्रीटलाइट पोल' : lang === 'pa' ? 'ਖੁੱਲ੍ਹੀਆਂ ਤਾਰਾਂ ਸਟ੍ਰੀਟਲਾਈਟ ਪੋਲ' : 'Sparking wires on streetlight', lang === 'hi' ? 'सब्जी मंडी में कचरा डंप' : lang === 'pa' ? 'ਸਬਜ਼ੀ ਮੰਡੀ ਵਿੱਚ ਕੂੜਾ ਡੰਪ' : 'Garbage dump overflowing'].map((preset, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    type: "button",
    onClick: () => setRoughText(preset),
    className: "text-[10px] bg-slate-100 hover:bg-orange-100 text-[#0B3B60] hover:text-[#FF671F] font-bold px-2 py-1 rounded-md border border-slate-300 transition cursor-pointer"
  }, "+ ", preset))), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: isProcessing || !roughText.trim(),
    className: "w-full bg-[#FF671F] hover:bg-[#E05514] disabled:opacity-40 text-white font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition shadow cursor-pointer flex items-center justify-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, isProcessing ? '⏳' : '✨'), /*#__PURE__*/React.createElement("span", null, isProcessing ? lang === 'hi' ? 'एआई विश्लेषण कर रहा है...' : lang === 'pa' ? 'ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰ ਰਿਹਾ ਹੈ...' : 'Drishti AI Polishing...' : lang === 'hi' ? 'शिकायत को औपचारिक रूप दें' : lang === 'pa' ? 'ਸ਼ਿਕਾਇਤ ਨੂੰ ਰਸਮੀ ਰੂਪ ਦਿਓ' : 'Polish Complaint with AI'))), polishedResult && /*#__PURE__*/React.createElement("div", {
    className: "bg-emerald-50/70 border-2 border-emerald-300 rounded-2xl p-4 space-y-3 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-black uppercase text-emerald-800 tracking-wider"
  }, "\u2713 ", lang === 'hi' ? 'एआई संरचित रिपोर्ट ड्राफ्ट' : lang === 'pa' ? 'ਏਆਈ ਤਿਆਰ ਕੀਤੀ ਰਿਪੋਰਟ' : 'AI Structured Grievance Draft'), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-bold bg-[#DC2626] text-white px-2 py-0.5 rounded shadow-sm"
  }, polishedResult.suggested_severity, " (SLA: ", polishedResult.sla_hours, "h)")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-black text-[#0B3B60]"
  }, polishedResult.title), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-700 leading-relaxed bg-white/80 p-2.5 rounded-xl border border-emerald-200"
  }, polishedResult.polished_description)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-[11px] font-bold text-slate-600"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCC1 ", t?.categories?.[polishedResult.suggested_category] || polishedResult.suggested_category), /*#__PURE__*/React.createElement("span", {
    className: "text-emerald-700"
  }, "\u2713 MoHUA Compliant")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      if (onApplyPolishedDraft) {
        onApplyPolishedDraft({
          category: polishedResult.suggested_category,
          severity: polishedResult.suggested_severity,
          title: polishedResult.title,
          description: polishedResult.polished_description
        });
      }
      onClose();
    },
    className: "w-full bg-[#138808] hover:bg-[#0E6606] text-white font-black py-2 rounded-xl text-xs uppercase tracking-wider transition shadow flex items-center justify-center space-x-1 cursor-pointer"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCB"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'इस ड्राफ्ट को रिपोर्ट में लागू करें' : lang === 'pa' ? 'ਇਸ ਡ੍ਰਾਫਟ ਨੂੰ ਰਿਪੋਰਟ ਵਿੱਚ ਵਰਤੋ' : 'Apply to Grievance Report'))), /*#__PURE__*/React.createElement("div", {
    className: "border-t border-slate-200 pt-3 space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] block"
  }, "\uD83D\uDD0D ", lang === 'hi' ? 'शिकायत स्थिति की व्याख्या (टिकट आईडी द्वारा):' : lang === 'pa' ? 'ਸ਼ਿਕਾਇਤ ਸਥਿਤੀ ਦੀ ਵਿਆਖਿਆ (ਟਿਕਟ ਆਈਡੀ ਦੁਆਰਾ):' : 'Explain Ticket Lifecycle (by ID):'), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: ticketSearch,
    onChange: e => setTicketSearch(e.target.value),
    placeholder: "e.g. ND-2026-84920",
    className: "flex-1 bg-[#F4F7FA] border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-mono font-bold uppercase focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleExplainTicket(ticketSearch),
    className: "bg-[#0B3B60] hover:bg-[#082842] text-white px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer"
  }, "Explain")), ticketExplanation && /*#__PURE__*/React.createElement("div", {
    className: `p-3 rounded-xl border text-xs ${ticketExplanation.found ? 'bg-blue-50 border-blue-200 text-[#0B3B60]' : 'bg-red-50 border-red-200 text-red-800'}`
  }, ticketExplanation.found ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-bold"
  }, "\uD83C\uDFAB ", ticketExplanation.issue.id, " \u2014 ", t?.statuses?.[ticketExplanation.issue.status] || ticketExplanation.issue.status), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-700"
  }, "Assigned: ", /*#__PURE__*/React.createElement("strong", null, getLoc(ticketExplanation.issue, 'assignedDept', lang)), " (", getLoc(ticketExplanation.issue, 'assignedCrew', lang), ")"), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-700"
  }, "SLA Remaining: ", /*#__PURE__*/React.createElement("strong", null, ticketExplanation.issue.slaHoursRemaining, "h")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-blue-900 bg-white/70 p-2 rounded border border-blue-200 mt-1"
  }, "\u2139\uFE0F ", getLoc(ticketExplanation.issue, 'contextReason', lang))) : /*#__PURE__*/React.createElement("p", null, "\u26A0\uFE0F ", ticketExplanation.message)))), aiTab === 'officer' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-100 border border-slate-300 rounded-2xl p-3 text-xs text-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-bold flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFDB\uFE0F"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'अधिकारी डेटा क्वेरी सहायक:' : lang === 'pa' ? 'ਅਧਿਕਾਰੀ ਡਾਟਾ ਕੁਏਰੀ ਸਹਾਇਕ:' : 'Authority Triage Intelligence:')), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-600 mt-0.5"
  }, lang === 'hi' ? 'नगर पालिका डेटाबेस पर प्राकृतिक भाषा में प्रश्न पूछें।' : lang === 'pa' ? 'ਨਗਰ ਨਿਗਮ ਡਾਟਾਬੇਸ ਤੇ ਸਵਾਲ ਪੁੱਛੋ।' : 'Ask questions over live grievances, wards, and SLA countdowns.')), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-slate-600 block"
  }, lang === 'hi' ? 'त्वरित क्वेरी विकल्प:' : lang === 'pa' ? 'ਤੁਰੰਤ ਕੁਏਰੀ ਵਿਕਲਪ:' : 'Quick Query Presets:'), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-1.5"
  }, ['Which critical issues are in the triage queue?', 'Show streetlight defect reports', 'Summarize Ward 4 complaints and sensitive zones', 'What is the average SLA turnaround time?'].map((preset, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    type: "button",
    onClick: () => {
      setOfficerQuery(preset);
      handleOfficerAsk(preset);
    },
    className: "text-left text-xs bg-slate-50 hover:bg-orange-50 text-[#0B3B60] hover:text-[#FF671F] font-semibold p-2.5 rounded-xl border border-slate-200 transition cursor-pointer flex items-center justify-between group"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCAC ", preset), /*#__PURE__*/React.createElement("span", {
    className: "opacity-0 group-hover:opacity-100 text-xs"
  }, "\u2192"))))), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      handleOfficerAsk();
    },
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: officerQuery,
    onChange: e => setOfficerQuery(e.target.value),
    placeholder: "Ask any question over municipal issues...",
    className: "flex-1 bg-[#F4F7FA] border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF671F]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: isProcessing || !officerQuery.trim(),
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1 cursor-pointer shrink-0"
  }, /*#__PURE__*/React.createElement("span", null, isProcessing ? '⏳' : '⚡'), /*#__PURE__*/React.createElement("span", null, "Ask"))), officerAnswer && /*#__PURE__*/React.createElement("div", {
    className: "bg-orange-50/70 border-2 border-orange-200 rounded-2xl p-4 space-y-3 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 text-xs font-black text-[#FF671F] uppercase"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83E\uDD16"), /*#__PURE__*/React.createElement("span", null, "Drishti Municipal Synthesis")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#0B3B60] font-bold leading-relaxed"
  }, officerAnswer.answer), officerAnswer.data_points && /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5 pt-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-bold uppercase text-slate-500 tracking-wider"
  }, "Matched Grievance Records:"), officerAnswer.data_points.map((dp, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "bg-white p-2 rounded-lg border border-orange-200 text-xs flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-[#0B3B60] shrink-0"
  }, dp.id || dp.metric), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-600 truncate"
  }, dp.title || dp.value), dp.severity && /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: dp.tier || dp.severity,
    severity: dp.severity,
    t: t
  })))))), aiTab === 'guide' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3 text-xs text-[#102A43]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-blue-50 border border-blue-200 rounded-2xl p-3.5 space-y-1.5"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-black text-[#0B3B60] flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDDFA\uFE0F"), /*#__PURE__*/React.createElement("span", null, "How to Pin Exact Location on Map")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-700 leading-relaxed"
  }, "In the Grievance Report form, tap ", /*#__PURE__*/React.createElement("strong", null, "\"\uD83D\uDDFA\uFE0F Pick on map\""), ". Drag the red pin or tap anywhere on the map, or search landmarks like \"Civil Hospital\". Tap ", /*#__PURE__*/React.createElement("strong", null, "\"\u2713 Confirm Pin\""), ".")), /*#__PURE__*/React.createElement("div", {
    className: "bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 space-y-1.5"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-black text-emerald-950 flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFF7\uFE0F"), /*#__PURE__*/React.createElement("span", null, "Asset QR Tag Scanning")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-700 leading-relaxed"
  }, "Scan or enter official asset tag IDs (e.g. ", /*#__PURE__*/React.createElement("code", null, "TAG-SL-402"), ") via URL ", /*#__PURE__*/React.createElement("code", null, "?tag=TAG-SL-402"), " or inside the Report form to auto-fill asset category and coordinates.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-1.5"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-black text-amber-950 flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFA4"), /*#__PURE__*/React.createElement("span", null, "Multilingual Voice Dictation")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-700 leading-relaxed"
  }, "Use the Voice Input button next to Detailed Description in English (India), Hindi, or Punjabi.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-purple-50 border border-purple-200 rounded-2xl p-3.5 space-y-1.5"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-black text-purple-950 flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC41\uFE0F"), /*#__PURE__*/React.createElement("span", null, "Accessibility Controls")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-700 leading-relaxed"
  }, "Scale text from 14px to 22px in rem units using ", /*#__PURE__*/React.createElement("strong", null, "A- | A | A+"), ", toggle High Contrast (WCAG AA), or switch Light/Dark themes in the utility bar."))))));
}

// ========================================================
// COMPONENT: HEADER & CIVIC ACCESSIBILITY NAV
// ========================================================
function Header({
  lang,
  setLang,
  fontSize = 16,
  onIncreaseFontSize,
  onDecreaseFontSize,
  onResetFontSize,
  highContrast,
  setHighContrast,
  darkMode,
  setDarkMode,
  activeView,
  setActiveView,
  currentUser,
  onOpenLogin,
  onLogout,
  onOpenFeedback,
  onStartTour,
  onOpenQrScan,
  isOffline,
  offlineQueueCount = 0,
  t
}) {
  const themeLabel = darkMode ? lang === 'hi' ? 'डार्क' : lang === 'pa' ? 'ਡਾਰਕ' : 'Dark' : lang === 'hi' ? 'लाइट' : lang === 'pa' ? 'ਲਾਈਟ' : 'Light';
  return /*#__PURE__*/React.createElement("header", {
    className: "sticky top-0 z-40 bg-white border-b border-[#D9E2EC] shadow-sm w-full"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-1.5 w-full flex"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-[#FF671F]"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-white"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-[#138808]"
  })), (isOffline || offlineQueueCount > 0) && /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-500 text-amber-950 px-4 py-1.5 text-xs font-bold text-center flex flex-wrap items-center justify-center gap-2 border-b border-amber-600 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCE1"), /*#__PURE__*/React.createElement("span", null, isOffline ? lang === 'hi' ? 'ऑफ़लाइन मोड: नेटवर्क अनुपलब्ध। आपकी रिपोर्ट स्थानीय रूप से सुरक्षित की जा रही है।' : lang === 'pa' ? 'ਔਫਲਾਈਨ ਮੋਡ: ਨੈੱਟਵਰਕ ਉਪਲਬਧ ਨਹੀਂ। ਤੁਹਾਡੀ ਰਿਪੋਰਟ ਸਥਾਨਕ ਤੌਰ ਤੇ ਸੁਰੱਖਿਅਤ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।' : 'Offline Mode: Network unavailable. Submissions will queue locally and auto-sync when online.' : `${offlineQueueCount} queued offline report(s) synchronizing with server...`)), /*#__PURE__*/React.createElement("div", {
    className: "bg-[#082842] text-white py-1.5 px-4 text-xs font-semibold flex flex-wrap items-center justify-between gap-2 border-b border-white/10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-[#FF671F] animate-pulse shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: "tracking-wider uppercase text-[11px] font-bold truncate"
  }, t?.common?.govOfIndia || 'GOVERNMENT OF INDIA'), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400 hidden sm:inline"
  }, "|"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-300 text-[11px] hidden sm:inline truncate"
  }, t?.common?.ministry || 'Ministry of Housing and Urban Affairs (MoHUA)')), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-0.5 bg-[#0B3B60] px-1 py-0.5 rounded border border-white/20",
    role: "group",
    "aria-label": "Font size controls"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onDecreaseFontSize,
    disabled: fontSize <= 14,
    className: "px-2 py-0.5 text-xs font-bold hover:text-[#FF671F] disabled:opacity-40 transition cursor-pointer rounded focus:outline-none focus:ring-1 focus:ring-[#FF671F]",
    title: "Smaller text",
    "aria-label": "Smaller text"
  }, "A-"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onResetFontSize,
    className: `px-2 py-0.5 text-xs font-bold transition cursor-pointer rounded focus:outline-none focus:ring-1 focus:ring-[#FF671F] ${fontSize === 16 ? 'text-[#FF671F] bg-white/15' : 'text-slate-200 hover:text-[#FF671F]'}`,
    title: "Reset text size",
    "aria-label": "Reset text size"
  }, "A"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onIncreaseFontSize,
    disabled: fontSize >= 22,
    className: "px-2 py-0.5 text-xs font-bold hover:text-[#FF671F] disabled:opacity-40 transition cursor-pointer rounded focus:outline-none focus:ring-1 focus:ring-[#FF671F]",
    title: "Larger text",
    "aria-label": "Larger text"
  }, "A+")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setHighContrast(prev => !prev),
    className: `px-2 py-0.5 rounded text-[11px] font-bold border transition flex items-center space-x-1 cursor-pointer focus:outline-none focus:ring-1 focus:ring-yellow-400 ${highContrast ? 'bg-yellow-400 text-black border-yellow-300' : 'bg-[#0B3B60] text-white border-white/20 hover:border-yellow-400'}`,
    title: "High Contrast: activate WCAG yellow-on-black mode for readability",
    "aria-label": "Toggle High Contrast Mode"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC41\uFE0F"), /*#__PURE__*/React.createElement("span", {
    className: "hidden md:inline"
  }, t?.common?.highContrast || 'Contrast')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setDarkMode(prev => !prev),
    className: `px-2.5 py-0.5 rounded text-[11px] font-bold border transition flex items-center space-x-1 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#FF671F] ${darkMode ? 'bg-[#1A1C22] text-[#FF671F] border-[#FF671F] shadow-[0_0_8px_rgba(255,103,31,0.5)]' : 'bg-[#0B3B60] text-slate-200 border-white/20 hover:border-[#138808]'}`,
    title: "Theme toggle: switch between Dark Charcoal and Light surface",
    "aria-label": "Toggle Dark or Light theme"
  }, /*#__PURE__*/React.createElement("span", null, darkMode ? '🌙' : '☀️'), /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, themeLabel)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400 text-[10px]",
    "aria-hidden": "true"
  }, "\uD83C\uDF10"), /*#__PURE__*/React.createElement("select", {
    value: lang,
    onChange: e => setLang(e.target.value),
    className: "bg-[#0B3B60] text-white text-[11px] font-bold py-0.5 px-2 rounded border border-[#FF671F] focus:outline-none focus:ring-1 focus:ring-[#FF671F] cursor-pointer",
    title: "Language selector: switch between English, Hindi, and Punjabi",
    "aria-label": "Select portal language"
  }, /*#__PURE__*/React.createElement("option", {
    value: "en"
  }, "English (India)"), /*#__PURE__*/React.createElement("option", {
    value: "hi"
  }, "\u0939\u093F\u0902\u0926\u0940 (\u0939\u093F\u0928\u094D\u0926\u0940)"), /*#__PURE__*/React.createElement("option", {
    value: "pa"
  }, "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40 (\u0A17\u0A41\u0A30\u0A2E\u0A41\u0A16\u0A40)"))))), /*#__PURE__*/React.createElement("div", {
    className: "max-w-[1500px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3 sm:gap-4"
  }, /*#__PURE__*/React.createElement("a", {
    href: "/",
    onClick: e => {
      e.preventDefault();
      setActiveView('citizen');
      try {
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
      } catch (err) {}
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    },
    className: "flex items-center space-x-3 cursor-pointer no-underline group min-w-0 max-w-full",
    title: "Return to NagarDrishti homepage without resetting session",
    "aria-label": "NagarDrishti Homepage"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center group-hover:border-[#FF671F] transition shrink-0"
  }, /*#__PURE__*/React.createElement(NationalEmblemLogo, {
    className: "w-9 h-11 sm:w-10 sm:h-12",
    showMotto: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center flex-wrap gap-1.5 sm:gap-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-lg sm:text-2xl font-black text-[#0B3B60] tracking-tight flex items-center flex-wrap gap-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "Nagar Drishti"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs sm:text-base font-extrabold text-[#FF671F] bg-orange-50 px-2 py-0.5 rounded-lg border border-orange-200"
  }, "(\u0928\u0917\u0930 \u0926\u0943\u0937\u094D\u091F\u093F)")), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] sm:text-[11px] bg-[#138808] text-white px-2 py-0.5 rounded-full font-bold font-mono uppercase tracking-wider shrink-0"
  }, "MoHUA Digital India")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] sm:text-xs text-[#486581] font-semibold flex items-center flex-wrap gap-1.5 mt-0.5"
  }, /*#__PURE__*/React.createElement("span", null, t?.common?.portalTagline || 'Smart Public Infrastructure Monitoring & Triage Portal'), /*#__PURE__*/React.createElement("span", {
    className: "text-[#FF671F] font-bold hidden sm:inline"
  }, "\u25CF \u092D\u093E\u0930\u0924 \u0938\u0930\u0915\u093E\u0930"), /*#__PURE__*/React.createElement("span", {
    className: "text-[#138808] font-bold hidden md:inline"
  }, "\u25CF ", t?.common?.digitalIndiaPartner || 'MoHUA Digital India')))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center flex-wrap gap-2 w-full lg:w-auto justify-start lg:justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onStartTour,
    className: "px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0B3B60] bg-blue-50 hover:bg-[#0B3B60] hover:text-white border border-blue-200 transition flex items-center space-x-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B3B60]",
    title: "Take the Tour: open step-by-step interactive guide for citizens and officers",
    "aria-label": "Take the Tour"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83E\uDDED"), /*#__PURE__*/React.createElement("span", null, t?.tourGuide?.takeTourBtn || 'Tour')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenQrScan,
    className: "px-2.5 py-1.5 rounded-lg text-xs font-bold text-emerald-900 bg-emerald-50 hover:bg-emerald-700 hover:text-white border border-emerald-200 transition flex items-center space-x-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600",
    title: "Asset QR: report defect directly from a scanned municipal asset QR tag",
    "aria-label": "Asset QR Report"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFF7\uFE0F"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'QR स्कैन' : lang === 'pa' ? 'QR ਸਕੈਨ' : 'Asset QR')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenFeedback,
    className: "px-2.5 py-1.5 rounded-lg text-xs font-bold text-amber-900 bg-amber-50 hover:bg-amber-600 hover:text-white border border-amber-300 transition flex items-center space-x-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500",
    title: "Feedback: send bug report, suggestion, or complaint about a grievance to MoHUA",
    "aria-label": "Portal Feedback"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCAC"), /*#__PURE__*/React.createElement("span", null, t?.feedback?.navTab || 'Feedback')), currentUser ? /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 bg-slate-100 border border-[#D9E2EC] px-2.5 py-1 rounded-lg text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2 h-2 rounded-full bg-emerald-500 animate-ping"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-left"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-bold text-[#0B3B60] leading-tight"
  }, currentUser.name), /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] text-[#486581] font-medium"
  }, currentUser.role === 'citizen' ? lang === 'hi' ? 'सत्यापित नागरिक' : lang === 'pa' ? 'ਪ੍ਰਮਾਣਿਤ ਨਾਗਰਿਕ' : 'Verified Citizen' : lang === 'hi' ? 'अधिशासी अभियंता (PWD)' : lang === 'pa' ? 'ਕਾਰਜਕਾਰੀ ਇੰਜੀਨੀਅਰ (PWD)' : 'Executive Engineer (PWD)')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onLogout,
    className: "ml-1 text-[11px] text-red-600 hover:text-red-800 font-bold px-1.5 py-0.5 rounded hover:bg-red-50 transition cursor-pointer",
    title: "Logout of your active session",
    "aria-label": "Logout"
  }, "\u2715")) : /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenLogin('citizen'),
    className: "px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0B3B60] bg-slate-100 hover:bg-[#0B3B60] hover:text-white border border-[#D9E2EC] transition flex items-center space-x-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B3B60]",
    title: "Citizen Login: verify via +91 Mobile OTP",
    "aria-label": "Citizen Login"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC64"), /*#__PURE__*/React.createElement("span", null, t?.common?.citizenLogin || 'Citizen Login')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenLogin('officer'),
    className: "px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#FF671F] bg-orange-50 hover:bg-[#FF671F] hover:text-white border border-orange-200 transition flex items-center space-x-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF671F]",
    title: "Officer Login: municipal engineer & field command sign-in",
    "aria-label": "Officer Login"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFDB\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.common?.officerLogin || 'Officer Login'))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center bg-[#F4F7FA] p-1 rounded-xl border border-[#D9E2EC]",
    role: "tablist",
    "aria-label": "Portal View Switcher"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActiveView('citizen'),
    className: `px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer ${activeView === 'citizen' ? 'bg-[#0B3B60] text-white shadow' : 'text-[#486581] hover:text-[#0B3B60]'}`,
    title: "Citizen Portal: report infrastructure defects and track ticket progress",
    "aria-label": "Switch to Citizen Portal"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC65"), /*#__PURE__*/React.createElement("span", null, t?.common?.citizenDesk || 'Citizen Portal')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActiveView('officer'),
    className: `px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer ${activeView === 'officer' ? 'bg-[#FF671F] text-white shadow' : 'text-[#486581] hover:text-[#0B3B60]'}`,
    title: "Officer Desk: open municipal AI triage queue, GIS map & work orders",
    "aria-label": "Switch to Officer Command Desk"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCA"), /*#__PURE__*/React.createElement("span", null, t?.common?.officerDesk || 'Officer Desk')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActiveView('patrol'),
    className: `px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer ${activeView === 'patrol' ? 'bg-[#138808] text-white shadow' : 'text-[#486581] hover:text-[#0B3B60]'}`,
    title: "Field Patrol: view mobile crew ~300m clustered route stops & repair check-off",
    "aria-label": "Switch to Field Patrol View"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDE9C"), /*#__PURE__*/React.createElement("span", null, t?.patrolMode?.navTab || (lang === 'hi' ? 'फील्ड पेट्रोल' : lang === 'pa' ? 'ਫੀਲਡ ਪੈਟਰੋਲ' : 'Field Patrol')))))));
}

// ========================================================
// COMPONENT: CITIZEN HOME VIEW & ISSUE TRACKER
// ========================================================
function CitizenHomeView({
  issues,
  onOpenReportModal,
  onSelectIssue,
  onToggleUpvote,
  onRateFix,
  trackedTicketId,
  t,
  lang
}) {
  const [trackInput, setTrackInput] = useState('ND-2026-84920');
  const [trackedIssue, setTrackedIssue] = useState(() => issues && issues[0] || null);
  const [trackError, setTrackError] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive Rating State for Tracked Ticket
  const [userStars, setUserStars] = useState(5);
  const [hoverStars, setHoverStars] = useState(0);
  const [userComment, setUserComment] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);

  // Robust tracking lookup: trims, normalizes spaces/#/_ to hyphens, interchangeable prefixes
  const handleTrackLookup = async inputVal => {
    setTrackError('');
    const raw = (inputVal !== undefined ? inputVal : trackInput).trim();
    if (!raw) {
      setTrackError(lang === 'hi' ? 'कृपया ट्रैक करने के लिए टिकट आईडी दर्ज करें।' : lang === 'pa' ? 'ਕਿਰਪਾ ਕਰਕੇ ਟਿਕਟ ਆਈਡੀ ਦਰਜ ਕਰੋ।' : 'Please enter a ticket ID to track.');
      return;
    }
    const cleaned = raw.replace(/[\s#_]/g, '-').replace(/-+/g, '-').toUpperCase();
    const core = cleaned.replace(/^(CIV|NGD|INF|ND|TKT)-?/, '').replace(/^-+|-+$/g, '');

    // 1. Search live client issues state (catches local & offline/synced reports too)
    const local = issues.find(i => {
      const iId = i.id.toUpperCase();
      if (iId === cleaned) return true;
      const iCore = iId.replace(/^(CIV|NGD|INF|ND|TKT)-?/, '').replace(/^-+|-+$/g, '');
      return core && (core === iCore || iCore.endsWith(core) || core.endsWith(iCore));
    });
    if (local) {
      setTrackedIssue(local);
      return;
    }

    // 2. Fallback to backend /api/issues/{id}
    setIsTracking(true);
    try {
      const resp = await fetch(`/api/issues/${encodeURIComponent(cleaned)}`);
      if (resp.status === 404) {
        setTrackedIssue(null);
        setTrackError('No grievance found for this ID. Check the ID and try again.');
        setIsTracking(false);
        return;
      }
      if (!resp.ok) {
        setTrackedIssue(null);
        setTrackError('Could not reach the server. Try again.');
        setIsTracking(false);
        return;
      }
      const data = await resp.json();
      if (data.issue) {
        setTrackedIssue(data.issue);
      } else {
        setTrackedIssue(null);
        setTrackError('No grievance found for this ID. Check the ID and try again.');
      }
    } catch (err) {
      setTrackedIssue(null);
      setTrackError('No grievance found for this ID. Check the ID and try again.');
    } finally {
      setIsTracking(false);
    }
  };

  // Sync trackedIssue live whenever issues array updates (e.g. "Me Too", rating, status change)
  useEffect(() => {
    if (trackedIssue) {
      const refreshed = issues.find(i => i.id === trackedIssue.id);
      if (refreshed) {
        setTrackedIssue(refreshed);
      }
    } else if (trackInput && !trackError) {
      handleTrackLookup(trackInput);
    }
  }, [issues]);

  // Auto-populate when URL ?track=ID or Success Modal clicks "Track This Grievance"
  useEffect(() => {
    if (trackedTicketId) {
      setTrackInput(trackedTicketId);
      handleTrackLookup(trackedTicketId);
    }
  }, [trackedTicketId]);
  const filteredIssues = useMemo(() => {
    return issues.filter(issue => {
      if (categoryFilter !== 'ALL' && issue.category !== categoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const title = getLoc(issue, 'title', lang).toLowerCase();
        const loc = getLoc(issue, 'location', lang).toLowerCase();
        const ward = getLoc(issue, 'ward', lang).toLowerCase();
        const id = issue.id.toLowerCase();
        if (!title.includes(q) && !loc.includes(q) && !ward.includes(q) && !id.includes(q)) return false;
      }
      return true;
    });
  }, [issues, categoryFilter, searchQuery, lang]);
  const handleCopyShareLink = issue => {
    const url = `${window.location.origin}${window.location.pathname}?track=${issue.id}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };
  const handleWhatsAppShare = issue => {
    const title = getLoc(issue, 'title', lang);
    const loc = getLoc(issue, 'location', lang);
    const text = encodeURIComponent(`🏛️ [NagarDrishti / नगर दृष्टि]\nTracking Grievance ID: ${issue.id}\nIssue: ${title}\nLocation: ${loc}\nStatus: ${issue.status}\nTrack live status: ${window.location.origin}${window.location.pathname}?track=${issue.id}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener,noreferrer');
  };
  const handleSubmitRating = e => {
    e.preventDefault();
    if (onRateFix && trackedIssue) {
      onRateFix(trackedIssue.id, userStars, userComment);
    }
  };
  const totalUserReported = 3 + issues.filter(i => i.reportedAt_en === 'Just now').length;
  const totalUserResolved = issues.filter(i => i.status === 'Resolved').length;
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-8 animate-fadeIn pb-12"
  }, /*#__PURE__*/React.createElement("section", {
    id: "hero",
    className: "relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#082842] via-[#0B3B60] to-[#0D4B7A] text-white p-5 sm:p-10 shadow-xl border-t-4 border-[#FF671F]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative z-10 max-w-3xl space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#FF671F] border border-white/15"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDEE1\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.hero?.officialBadge || t?.hero?.badge || 'Active National Civic Mission • Smart Cities 2.0')), /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight"
  }, t?.hero?.title || 'AI-Powered Civic Infrastructure Detection & Triage'), /*#__PURE__*/React.createElement("p", {
    className: "text-sm sm:text-base text-slate-200 leading-relaxed font-normal"
  }, t?.hero?.subtitle), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 flex flex-wrap items-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenReportModal,
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white font-black px-5 sm:px-6 py-3 rounded-xl shadow-lg hover:shadow-orange-500/30 transition transform hover:-translate-y-0.5 text-sm flex items-center space-x-2 border border-orange-400/40 cursor-pointer",
    title: "Open grievance registration form with photo compression and map pin picker",
    "aria-label": "Report Infrastructure Defect"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg"
  }, "\uD83D\uDCF8"), /*#__PURE__*/React.createElement("span", null, t?.hero?.reportBtn || 'Report Infrastructure Defect')), /*#__PURE__*/React.createElement("a", {
    href: "#tracker-section",
    className: "bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl backdrop-blur-md transition text-sm flex items-center space-x-2 border border-white/25",
    title: "Jump directly to Grievance ID Tracker below",
    "aria-label": "Track by Ticket ID"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDD0D"), /*#__PURE__*/React.createElement("span", null, t?.hero?.trackBtn || 'Track by Ticket ID')))), /*#__PURE__*/React.createElement("div", {
    className: "mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block font-semibold"
  }, t?.hero?.statsActive || 'Active Work Orders'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl sm:text-3xl font-black text-[#FF671F] mt-0.5 block"
  }, issues.filter(i => i.status !== 'Resolved').length), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-400"
  }, t?.hero?.statsActiveSub || '14 Municipal Wards')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block font-semibold"
  }, t?.hero?.statsResolved || 'Resolved This Week'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl sm:text-3xl font-black text-emerald-400 mt-0.5 block"
  }, totalUserResolved + 142), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-emerald-300"
  }, t?.hero?.statsResolvedSub || '✓ 100% Verified')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block font-semibold"
  }, t?.hero?.statsSla || 'Avg. SLA Turnaround'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl sm:text-3xl font-black text-blue-300 mt-0.5 block"
  }, "18.4h"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-blue-200"
  }, t?.hero?.statsSlaSub || '⚡ MoHUA SLA Standard')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block font-semibold"
  }, t?.hero?.statsQuality || 'Citizen Satisfaction'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl sm:text-3xl font-black text-amber-300 mt-0.5 block"
  }, "94.8%"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-amber-200"
  }, t?.hero?.statsQualitySub || '⭐ 4.8 / 5.0 Rating')))), /*#__PURE__*/React.createElement("section", {
    className: "bg-gradient-to-r from-orange-50 via-white to-amber-50 rounded-2xl p-5 sm:p-6 border-2 border-orange-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-4 w-full md:w-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-[#FF671F] to-amber-400 text-white flex items-center justify-center text-3xl shadow-lg border-2 border-white shrink-0"
  }, "\uD83C\uDFC5"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "inline-block bg-[#FF671F] text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-1"
  }, t?.civicImpact?.badgeName || 'Level 3 Civic Champion'), /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-black text-[#0B3B60]"
  }, t?.civicImpact?.title || 'Your Citizen Civic Impact'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581]"
  }, t?.civicImpact?.subtitle || 'Active contributions to municipal infrastructure health in your ward.'))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3 rounded-xl border border-orange-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-black text-[#FF671F] block"
  }, totalUserReported), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#486581]"
  }, t?.civicImpact?.reported || 'Reported')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3 rounded-xl border border-emerald-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-black text-emerald-600 block"
  }, totalUserResolved), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#486581]"
  }, t?.civicImpact?.resolved || 'Resolved')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3 rounded-xl border border-blue-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-black text-[#0B3B60] block"
  }, "186"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#486581]"
  }, t?.civicImpact?.citizensBenefited || 'Benefited')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3 rounded-xl border border-amber-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-black text-amber-600 block"
  }, "18.4h"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#486581]"
  }, t?.civicImpact?.avgTurnaround || 'Avg. Fix Time')))), /*#__PURE__*/React.createElement("section", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#D9E2EC] pb-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-black text-[#0B3B60]"
  }, t?.sectors?.title || 'Public Infrastructure Service Sectors'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581]"
  }, t?.sectors?.subtitle || 'Select a civic category to filter live reports')), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#FF671F] font-bold"
  }, t?.sectors?.tapTip || 'Tap a sector card to filter below')), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
  }, CIVIC_CATEGORIES.map(cat => {
    const isSelected = categoryFilter === cat.id;
    const countText = lang === 'hi' ? cat.countHi : lang === 'pa' ? cat.countPa : cat.countEn;
    const catName = t?.categories?.[cat.id] || cat.id;
    return /*#__PURE__*/React.createElement("button", {
      key: cat.id,
      type: "button",
      onClick: () => setCategoryFilter(isSelected ? 'ALL' : cat.id),
      className: `p-3.5 rounded-xl text-center border-2 transition transform hover:-translate-y-0.5 flex flex-col items-center justify-between min-h-[136px] cursor-pointer ${isSelected ? 'bg-orange-50/80 border-[#FF671F] shadow-md ring-2 ring-[#FF671F]/30' : 'bg-white border-[#D9E2EC] hover:border-[#0B3B60] hover:shadow'}`,
      title: `Filter grievances by sector: ${catName}`,
      "aria-label": `Filter by ${catName}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-11 h-11 rounded-full bg-[#F4F7FA] flex items-center justify-center text-2xl mb-2 border border-slate-200"
    }, cat.icon), /*#__PURE__*/React.createElement("div", {
      className: "space-y-1 w-full"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xs font-bold text-[#102A43] block leading-snug line-clamp-2"
    }, catName), /*#__PURE__*/React.createElement("span", {
      className: "text-[9.5px] text-slate-500 block truncate"
    }, lang === 'hi' ? cat.subHi : lang === 'pa' ? cat.subPa : cat.subEn), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-bold text-[#FF671F] block mt-0.5"
    }, countText)));
  }))), /*#__PURE__*/React.createElement("section", {
    id: "tracker-section",
    className: "bg-white rounded-2xl p-5 sm:p-8 border border-[#D9E2EC] shadow-sm space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D9E2EC] pb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-black text-[#0B3B60] flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCD"), /*#__PURE__*/React.createElement("span", null, t?.tracker?.title || 'Track Grievance by Ticket ID')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581]"
  }, t?.tracker?.subtitle)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 max-w-sm w-full"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: trackInput,
    onChange: e => {
      setTrackInput(e.target.value);
      setTrackError('');
    },
    onKeyDown: e => {
      if (e.key === 'Enter') handleTrackLookup(trackInput);
    },
    placeholder: t?.tracker?.placeholder || 'e.g. ND-2026-84920, CIV-2026-84920',
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-lg px-3 py-2 text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#0B3B60] uppercase",
    title: "Enter ticket ID (case-insensitive, supports CIV-, NGD-, INF-, ND- prefixes)",
    "aria-label": "Grievance Ticket ID"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: isTracking,
    onClick: () => handleTrackLookup(trackInput),
    className: "bg-[#0B3B60] hover:bg-[#082842] disabled:opacity-50 text-white px-4 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer shadow-sm",
    title: "Track grievance by ID: lookup status, map pin, and 6-stage lifecycle",
    "aria-label": "Track grievance"
  }, isTracking ? '...' : t?.tracker?.searchBtn || t?.tracker?.btn || 'Track'))), trackError && /*#__PURE__*/React.createElement("div", {
    className: "bg-red-50 border-2 border-red-300 rounded-xl p-4 text-xs font-bold text-red-900 flex items-center space-x-2 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base shrink-0"
  }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("span", null, trackError)), trackedIssue ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3 bg-[#F4F7FA] p-4 rounded-xl border border-[#D9E2EC]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-sm text-[#0B3B60]"
  }, trackedIssue.id), /*#__PURE__*/React.createElement(StatusBadge, {
    status: trackedIssue.status,
    t: t
  }), /*#__PURE__*/React.createElement(SeverityBadge, {
    severity: trackedIssue.severity,
    t: t
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-[#102A43]"
  }, getLoc(trackedIssue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581]"
  }, "\uD83D\uDCCD ", getLoc(trackedIssue, 'location', lang), " \u2022 ", getLoc(trackedIssue, 'ward', lang))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleWhatsAppShare(trackedIssue),
    className: "bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1 shadow-sm cursor-pointer",
    title: "Share ticket summary and tracking link on WhatsApp",
    "aria-label": "Share via WhatsApp"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCAC"), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, t?.shareAction?.whatsappBtn || 'WhatsApp')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleCopyShareLink(trackedIssue),
    className: "bg-white hover:bg-slate-100 text-[#0B3B60] border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1 shadow-sm cursor-pointer",
    title: "Copy direct tracker URL to clipboard",
    "aria-label": "Copy Tracking Link"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDD17"), /*#__PURE__*/React.createElement("span", null, copiedShare ? t?.shareAction?.copiedToast || 'Copied!' : t?.shareAction?.copyLinkBtn || 'Copy Link')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onToggleUpvote(trackedIssue.id),
    className: `px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 border shadow-sm cursor-pointer ${trackedIssue.userUpvoted ? 'bg-[#FF671F] text-white border-[#FF671F]' : 'bg-white text-[#0B3B60] border-slate-300 hover:border-[#FF671F]'}`,
    title: "Endorse this report with Me Too (+1 community priority)",
    "aria-label": "Me Too endorsement"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC4D"), /*#__PURE__*/React.createElement("span", null, (t?.consolidation?.meTooBtn || 'Me Too').split('(')[0].trim(), " (", trackedIssue.affectedCount || 1, ")")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onSelectIssue(trackedIssue),
    className: "bg-[#0B3B60] hover:bg-[#082842] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer",
    title: "Inspect full triage inspection details and 4-bar breakdown",
    "aria-label": "Inspect full grievance details"
  }, t?.tracker?.fullDetailsBtn || 'Inspect Full Details →'))), trackedIssue.coordinates && /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5 bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between flex-wrap gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDDFA\uFE0F"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'पुष्टीकृत शिकायत स्थल मानचित्र पिन' : lang === 'pa' ? 'ਪ੍ਰਮਾਣਿਤ ਸ਼ਿਕਾਇਤ ਸਥਾਨ ਨਕਸ਼ਾ ਪਿੰਨ' : 'Confirmed Grievance Location Pin')), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-mono text-slate-500 font-bold"
  }, Number(trackedIssue.coordinates.lat).toFixed(4), "\xB0 N, ", Number(trackedIssue.coordinates.lng).toFixed(4), "\xB0 E")), /*#__PURE__*/React.createElement(MiniReportPinMap, {
    lat: trackedIssue.coordinates.lat,
    lng: trackedIssue.coordinates.lng,
    tier: trackedIssue.severity,
    areaName: getLoc(trackedIssue, 'location', lang),
    height: "180px"
  })), trackedIssue.parentIssueId && /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 border-2 border-amber-300 rounded-xl p-4 flex items-start space-x-3 text-xs text-amber-950"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xl"
  }, "\uD83D\uDD17"), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-bold text-amber-900 uppercase tracking-wide"
  }, t?.consolidation?.mergedNotice, " \u2022 ", t?.consolidation?.mergedInto, ":", ' ', /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setTrackInput(trackedIssue.parentIssueId);
      handleTrackLookup(trackedIssue.parentIssueId);
    },
    className: "font-mono underline cursor-pointer text-[#0B3B60]"
  }, trackedIssue.parentIssueId)), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-amber-800"
  }, t?.consolidation?.parentStatus, ": ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0B3B60]"
  }, trackedIssue.parentStatus || 'In Progress')))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3 bg-[#F8FAFC] p-4 sm:p-6 rounded-2xl border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] uppercase tracking-wider block"
  }, t?.tracker?.timelineHeading || t?.tracker?.lifecycleTitle, ' ', t?.tracker?.timelineSub || (lang === 'hi' ? '(6-चरणीय MoHUA जीवनचक्र)' : lang === 'pa' ? '(6-ਪੜਾਵੀ MoHUA ਜੀਵਨ-ਚੱਕਰ)' : '(6-Stage MoHUA Lifecycle)')), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-mono font-bold text-[#FF671F]"
  }, "Status: ", t?.statuses?.[trackedIssue.status] || trackedIssue.status)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-center pt-2"
  }, [{
    key: 'Submitted',
    icon: '📝',
    label: t?.stepper?.stage1 || '1. Submitted',
    sub: getLoc(trackedIssue, 'reportedAt', lang) || 'Logged'
  }, {
    key: 'Verified',
    icon: '🔍',
    label: t?.stepper?.stage2 || '2. AI Verified',
    sub: `AI ${trackedIssue.aiConfidence || 96}%`
  }, {
    key: 'Assigned',
    icon: '👷',
    label: t?.stepper?.stage3 || '3. Crew Assigned',
    sub: (getLoc(trackedIssue, 'assignedDept', lang) || 'MoHUA').split(' ')[0]
  }, {
    key: 'In Progress',
    icon: '🛠️',
    label: t?.stepper?.stage4 || '4. In Progress',
    sub: trackedIssue.slaHoursRemaining ? `${trackedIssue.slaHoursRemaining}h ${t?.common?.hours || 'Hours'}` : 'Active'
  }, {
    key: 'Resolved',
    icon: '✅',
    label: t?.stepper?.stage5 || '5. Resolved',
    sub: trackedIssue.status === 'Resolved' ? 'Repaired' : 'Pending'
  }, {
    key: 'Closed',
    icon: '🔒',
    label: t?.stepper?.stage6 || '6. Citizen Closed',
    sub: trackedIssue.auditStatus === 'Citizen Verified Satisfied' ? 'Audited ✓' : 'Awaiting'
  }].map((step, idx) => {
    const currentStageIdx = trackedIssue.auditStatus === 'Citizen Verified Satisfied' ? 5 : trackedIssue.status === 'Resolved' ? 4 : trackedIssue.status === 'In Progress' ? 3 : trackedIssue.status === 'Assigned' ? 2 : trackedIssue.status === 'Verified' ? 1 : 0;
    const isCompleted = idx <= currentStageIdx;
    const isCurrent = idx === currentStageIdx;
    return /*#__PURE__*/React.createElement("div", {
      key: step.key,
      className: "flex flex-col items-center bg-white p-3 rounded-xl border border-slate-200 shadow-sm relative"
    }, /*#__PURE__*/React.createElement("div", {
      className: `w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition border-2 ${isCompleted ? 'bg-[#138808] text-white border-[#138808] shadow' : 'bg-slate-100 text-slate-400 border-slate-300'} ${isCurrent ? 'ring-4 ring-orange-400/40 animate-pulse' : ''}`
    }, step.icon), /*#__PURE__*/React.createElement("span", {
      className: `text-[11px] font-bold mt-2 leading-tight ${isCompleted ? 'text-[#0B3B60]' : 'text-slate-400'}`
    }, step.label), /*#__PURE__*/React.createElement("span", {
      className: "text-[9px] text-[#486581] font-semibold mt-0.5 truncate max-w-full"
    }, step.sub));
  }))), (trackedIssue.status === 'Resolved' || trackedIssue.resolvedImageUrl) && /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-r from-emerald-50 via-white to-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 shadow-sm space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200 pb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl"
  }, "\u2B50"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    className: "text-sm font-black text-emerald-950"
  }, t?.rateFix?.title || 'Rate the Repair & Service Quality'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-emerald-800"
  }, t?.rateFix?.starsPrompt || 'How satisfied are you with this physical repair on site?'))), trackedIssue.citizenRating && /*#__PURE__*/React.createElement("span", {
    className: "bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "\u2713"), /*#__PURE__*/React.createElement("span", null, t?.rateFix?.alreadyRated || 'Citizen Rating Recorded', ": ", trackedIssue.citizenRating, "/5"))), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmitRating,
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, [1, 2, 3, 4, 5].map(starVal => {
    const isFilled = (hoverStars || userStars) >= starVal;
    const starLabels = ['', t?.rateFix?.star1 || 'Very Poor', t?.rateFix?.star2 || 'Poor', t?.rateFix?.star3 || 'Average', t?.rateFix?.star4 || 'Good', t?.rateFix?.star5 || 'Excellent'];
    return /*#__PURE__*/React.createElement("button", {
      key: starVal,
      type: "button",
      onMouseEnter: () => setHoverStars(starVal),
      onMouseLeave: () => setHoverStars(0),
      onClick: () => setUserStars(starVal),
      className: "text-2xl sm:text-3xl transition transform hover:scale-125 focus:outline-none cursor-pointer",
      title: `Rate ${starVal} star(s): ${starLabels[starVal]}`,
      "aria-label": `Rate ${starVal} stars`
    }, /*#__PURE__*/React.createElement("span", {
      className: isFilled ? 'text-amber-400' : 'text-slate-300'
    }, "\u2605"));
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] ml-2"
  }, ['', t?.rateFix?.star1 || 'Very Poor', t?.rateFix?.star2 || 'Poor', t?.rateFix?.star3 || 'Average', t?.rateFix?.star4 || 'Good', t?.rateFix?.star5 || 'Excellent'][hoverStars || userStars])), /*#__PURE__*/React.createElement("textarea", {
    rows: "2",
    value: userComment,
    onChange: e => setUserComment(e.target.value),
    placeholder: t?.rateFix?.feedbackPlaceholder || 'Share feedback on repair quality (optional)...',
    className: "w-full bg-white border border-slate-300 rounded-xl p-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-emerald-800 font-semibold"
  }, "\uD83D\uDEE1\uFE0F ", t?.fixVerification?.acceptedDesc || 'Citizen audit verifies contractor workmanship quality.'), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl text-xs shadow transition flex items-center space-x-1.5 cursor-pointer",
    title: "Submit your star rating and social audit confirmation",
    "aria-label": "Submit Citizen Rating"
  }, /*#__PURE__*/React.createElement("span", null, "\u2713"), /*#__PURE__*/React.createElement("span", null, t?.rateFix?.submitRatingBtn || 'Submit Citizen Rating')))))) : /*#__PURE__*/React.createElement("div", {
    className: "py-8 text-center text-[#486581] text-xs"
  }, t?.tracker?.notFound || 'No grievance found for this ID. Check the ID and try again.')), /*#__PURE__*/React.createElement("section", {
    className: "bg-white rounded-2xl p-5 sm:p-6 border border-[#D9E2EC] shadow-sm space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D9E2EC] pb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-black text-[#0B3B60] flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCB"), /*#__PURE__*/React.createElement("span", null, t?.citizenTable?.title || 'Recent Citizen & Field Infrastructure Grievances')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581]"
  }, t?.citizenTable?.subtitle)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    placeholder: t?.citizenTable?.searchPlaceholder || 'Search Ticket ID, area, keyword...',
    className: "bg-[#F4F7FA] border border-[#D9E2EC] rounded-lg px-3 py-1.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#0B3B60]"
  }), categoryFilter !== 'ALL' && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setCategoryFilter('ALL'),
    className: "text-xs text-[#FF671F] font-bold hover:underline cursor-pointer"
  }, lang === 'hi' ? 'फ़िल्टर हटाएं' : lang === 'pa' ? 'ਫਿਲਟਰ ਹਟਾਓ' : 'Clear Filter'))), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto custom-scrollbar"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-left border-collapse text-xs"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "bg-[#0B3B60] text-white font-black text-[11px] uppercase tracking-wider"
  }, /*#__PURE__*/React.createElement("th", {
    className: "py-2.5 px-3"
  }, t?.citizenTable?.colTicket || t?.citizenTable?.colId || 'TICKET ID'), /*#__PURE__*/React.createElement("th", {
    className: "py-2.5 px-3"
  }, t?.citizenTable?.colCategory || 'SECTOR'), /*#__PURE__*/React.createElement("th", {
    className: "py-2.5 px-3"
  }, t?.citizenTable?.colLocation || 'WARD & LOCATION'), /*#__PURE__*/React.createElement("th", {
    className: "py-2.5 px-3"
  }, t?.citizenTable?.colSeverity || 'SEVERITY'), /*#__PURE__*/React.createElement("th", {
    className: "py-2.5 px-3"
  }, t?.citizenTable?.colSupport || t?.citizenTable?.colImpact || 'COMMUNITY IMPACT'), /*#__PURE__*/React.createElement("th", {
    className: "py-2.5 px-3"
  }, t?.citizenTable?.colStatus || 'STATUS'), /*#__PURE__*/React.createElement("th", {
    className: "py-2.5 px-3 text-right"
  }, t?.citizenTable?.colAction || 'ACTION'))), /*#__PURE__*/React.createElement("tbody", {
    className: "divide-y divide-[#D9E2EC]"
  }, filteredIssues.length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: "7",
    className: "py-8 text-center text-[#486581] font-semibold text-xs"
  }, t?.citizenTable?.noResults || 'No grievances found matching your filters.')) : filteredIssues.map(issue => /*#__PURE__*/React.createElement("tr", {
    key: issue.id,
    className: "hover:bg-slate-50 transition cursor-pointer",
    onClick: () => onSelectIssue(issue)
  }, /*#__PURE__*/React.createElement("td", {
    className: "py-3 px-3 font-mono font-bold text-[#0B3B60] whitespace-nowrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, issue.id), issue.parentIssueId && /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-amber-100 text-amber-800 px-1 rounded font-bold",
    title: "Consolidated into master ticket"
  }, "\uD83D\uDD17"))), /*#__PURE__*/React.createElement("td", {
    className: "py-3 px-3 whitespace-nowrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-[#102A43]"
  }, t?.categories?.[issue.category] || issue.category)), /*#__PURE__*/React.createElement("td", {
    className: "py-3 px-3 max-w-xs"
  }, /*#__PURE__*/React.createElement("p", {
    className: "font-bold text-[#102A43] truncate"
  }, getLoc(issue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-[#486581] truncate"
  }, getLoc(issue, 'location', lang))), /*#__PURE__*/React.createElement("td", {
    className: "py-3 px-3"
  }, /*#__PURE__*/React.createElement(SeverityBadge, {
    severity: issue.severity,
    t: t
  })), /*#__PURE__*/React.createElement("td", {
    className: "py-3 px-3",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onToggleUpvote(issue.id),
    className: `px-2 py-1 rounded text-xs font-bold transition flex items-center space-x-1 border cursor-pointer ${issue.userUpvoted ? 'bg-[#FF671F] text-white border-[#FF671F]' : 'bg-white text-[#486581] border-slate-300 hover:border-[#FF671F]'}`,
    title: "Endorse this grievance (Me Too +1)",
    "aria-label": `Endorse ${issue.id}`
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC4D"), /*#__PURE__*/React.createElement("span", null, issue.affectedCount || 1))), /*#__PURE__*/React.createElement("td", {
    className: "py-3 px-3 whitespace-nowrap"
  }, /*#__PURE__*/React.createElement(StatusBadge, {
    status: issue.status,
    t: t
  })), /*#__PURE__*/React.createElement("td", {
    className: "py-3 px-3 text-right whitespace-nowrap"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: e => {
      e.stopPropagation();
      onSelectIssue(issue);
    },
    className: "bg-[#0B3B60] text-white px-2.5 py-1 rounded text-xs font-bold hover:bg-[#082842] transition cursor-pointer",
    title: "Open ticket telemetry in command view",
    "aria-label": `Inspect ${issue.id}`
  }, t?.citizenTable?.inspectBtn || t?.citizenTable?.inspect || 'Inspect →')))))))));
}

// ========================================================
// COMPONENT: OFFICER COMMAND DASHBOARD (FULL AI TRIAGE WORKBENCH)
// ========================================================
function OfficerCommandDashboard({
  issues,
  selectedIssue,
  onSelectIssue,
  onAssignCrew,
  onUpdateStatus,
  onSimulateFix,
  onConfirmFix,
  onReopenIssue,
  onToggleUpvote,
  onOpenExplainModal,
  onUpdateIssue,
  onOpenPrintQr,
  onStartPatrol,
  t,
  lang
}) {
  const [activePanelTab, setActivePanelTab] = useState('queue'); // 'queue' | 'map' | 'detail'
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('priority'); // 'priority' | 'slaLeft' | 'mostSupported' | 'newest' | 'oldest'
  const [activeChip, setActiveChip] = useState('all'); // 'all' | 'critical' | 'slaBreach' | 'highSupport' | 'consolidated' | 'resolved' | 'misuse'
  const [searchQuery, setSearchQuery] = useState('');

  // AI Copilot Search Bar state
  const [aiQuery, setAiQuery] = useState('');
  const [aiActiveQuery, setAiActiveQuery] = useState('');
  const [isAiSearching, setIsAiSearching] = useState(false);

  // Executive AI Insights & Team Workload drawers + Bulk actions + 45-day heatmap slider
  const [showInsightsDrawer, setShowInsightsDrawer] = useState(true);
  const [showWorkloadDrawer, setShowWorkloadDrawer] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [simulatedDay, setSimulatedDay] = useState(45);
  const [isPlayingTimeline, setIsPlayingTimeline] = useState(false);
  const [panTarget, setPanTarget] = useState(null);
  const timelineTimerRef = useRef(null);

  // Work order editable form state
  const [showWorkOrderCard, setShowWorkOrderCard] = useState(false);
  const [woContractor, setWoContractor] = useState('Jalandhar Highway Squad 3');
  const [woCost, setWoCost] = useState('36500');
  const [woDays, setWoDays] = useState('2');
  const [woMaterials, setWoMaterials] = useState('Bitumen Grade VG-30 (3.5 MT), Aggregate 20mm (8 MT), Heavy Vibratory Roller');
  const [woInstructions, setWoInstructions] = useState('IRC:SP:72-2015 standard edge milling and sealant application required.');
  const currentIssue = selectedIssue || issues[0];
  useEffect(() => {
    if (currentIssue && currentIssue.workOrderDraft) {
      const wo = currentIssue.workOrderDraft;
      setWoContractor(wo.contractor || currentIssue.assignedCrew_en || 'Jalandhar Highway Squad 3');
      setWoCost(String(wo.estCostINR ?? wo.estimatedCost ?? 36500));
      setWoDays(String(wo.estDays ?? wo.completionDays ?? 2));
      setWoMaterials(wo.materials || 'Standard IRC Civil Repair Pack');
      setWoInstructions(wo.specialInstructions || wo.instructions || 'Adhere strictly to MoHUA IRC safety cordon standards.');
    }
  }, [currentIssue?.id]);

  // 45-day heatmap timeline player
  useEffect(() => {
    if (isPlayingTimeline) {
      timelineTimerRef.current = setInterval(() => {
        setSimulatedDay(prev => {
          if (prev >= 45) {
            setIsPlayingTimeline(false);
            return 45;
          }
          return prev + 1;
        });
      }, 300);
    } else if (timelineTimerRef.current) {
      clearInterval(timelineTimerRef.current);
    }
    return () => {
      if (timelineTimerRef.current) clearInterval(timelineTimerRef.current);
    };
  }, [isPlayingTimeline]);

  // Officer AI Semantic Query Engine
  const aiSearchResult = useMemo(() => {
    if (!aiActiveQuery.trim()) return null;
    return executeOfficerAiQuery(aiActiveQuery, issues, lang);
  }, [aiActiveQuery, issues, lang]);
  const handleAiSearch = presetQuery => {
    const targetQ = presetQuery !== undefined ? presetQuery : aiQuery;
    if (!targetQ.trim()) {
      setAiActiveQuery('');
      return;
    }
    setIsAiSearching(true);
    setTimeout(() => {
      setAiActiveQuery(targetQ);
      setIsAiSearching(false);
    }, 180);
  };
  const handleClearAiSearch = () => {
    setAiQuery('');
    setAiActiveQuery('');
  };

  // Toggle Misuse / Authenticity Flag
  const handleToggleMisuseFlag = () => {
    if (!currentIssue || !onUpdateIssue) return;
    const newFlag = !currentIssue.isMisuseFlagged;
    onUpdateIssue(currentIssue.id, {
      isMisuseFlagged: newFlag,
      authenticityScore: newFlag ? 68.4 : 99.2
    });
  };

  // Approve and save work order
  const handleApproveWorkOrder = () => {
    if (!currentIssue || !onUpdateIssue) return;
    const updatedDraft = {
      orderNo: currentIssue.workOrderDraft?.orderNo || `WO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      contractor: woContractor,
      estCostINR: Number(woCost) || 36500,
      estDays: Number(woDays) || 2,
      materials: woMaterials,
      specialInstructions: woInstructions,
      issuedAt: new Date().toISOString(),
      status: 'Issued to Field Crew'
    };
    onUpdateIssue(currentIssue.id, {
      workOrderDraft: updatedDraft,
      status: 'Assigned',
      assignedCrew_en: woContractor,
      assignedCrew_hi: woContractor,
      assignedCrew_pa: woContractor
    });
    setShowWorkOrderCard(false);
  };
  const workloads = useMemo(() => calculateTeamWorkload(issues), [issues]);

  // Filter & Sort Issues
  const baseIssuesList = aiSearchResult ? aiSearchResult.filteredIssues : issues;
  const filteredIssues = useMemo(() => {
    let result = baseIssuesList.filter(issue => {
      if (simulatedDay < 45 && issue.createdDay && issue.createdDay > simulatedDay) return false;
      if (filterCategory !== 'ALL' && issue.category !== filterCategory) return false;
      if (activeChip === 'critical' && issue.severity !== 'Critical') return false;
      if (activeChip === 'slaBreach' && ((issue.slaHoursRemaining ?? 24) > 12 || issue.status === 'Resolved')) return false;
      if (activeChip === 'highSupport' && (issue.affectedCount || 1) < 15) return false;
      if (activeChip === 'consolidated' && !issue.parentIssueId && !issue.isParentTicket) return false;
      if (activeChip === 'resolved' && issue.status !== 'Resolved') return false;
      if (activeChip === 'misuse' && !issue.isMisuseFlagged && (issue.authenticityScore || 99) >= 95) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const title = getLoc(issue, 'title', lang).toLowerCase();
        const loc = getLoc(issue, 'location', lang).toLowerCase();
        const id = (issue.id || '').toLowerCase();
        const ward = (issue.ward_en || '').toLowerCase();
        if (!title.includes(q) && !loc.includes(q) && !id.includes(q) && !ward.includes(q)) return false;
      }
      return true;
    });
    result = [...result].sort((a, b) => {
      if (sortBy === 'priority') return (b.aiPriorityScore || 0) - (a.aiPriorityScore || 0);
      if (sortBy === 'slaLeft') return (a.slaHoursRemaining ?? 99) - (b.slaHoursRemaining ?? 99);
      if (sortBy === 'mostSupported') return (b.affectedCount || 1) - (a.affectedCount || 1);
      if (sortBy === 'newest') return (b.createdDay || 1) - (a.createdDay || 1);
      if (sortBy === 'oldest') return (a.createdDay || 1) - (b.createdDay || 1);
      return 0;
    });
    return result;
  }, [baseIssuesList, simulatedDay, filterCategory, activeChip, searchQuery, sortBy, lang]);
  const toggleSelectRow = id => {
    setSelectedRows(prev => prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]);
  };
  const toggleSelectAll = () => {
    if (selectedRows.length === filteredIssues.length && filteredIssues.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredIssues.map(i => i.id));
    }
  };

  // Executive KPI summary stats
  const totalOpen = issues.filter(i => i.status !== 'Resolved').length;
  const criticalCount = issues.filter(i => i.severity === 'Critical' && i.status !== 'Resolved').length;
  const resolvedCount = issues.filter(i => i.status === 'Resolved').length;
  const slaBreachedCount = issues.filter(i => (i.slaHoursRemaining ?? 24) <= 12 && i.status !== 'Resolved').length;
  const panInsightToMap = (lat, lng, label) => {
    setPanTarget({
      lat,
      lng,
      label,
      ts: Date.now()
    });
    setActivePanelTab('map');
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4 animate-fadeIn pb-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3.5 rounded-2xl border border-[#D9E2EC] shadow-sm flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-xl bg-blue-50 text-[#0B3B60] flex items-center justify-center text-lg font-black shrink-0"
  }, "\uD83D\uDCCB"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#486581] font-bold uppercase tracking-wider block"
  }, t?.dashboard?.kpiOpen || t?.dashboard?.kpiActive || 'Open Grievances'), /*#__PURE__*/React.createElement("span", {
    className: "text-xl font-black text-[#0B3B60] font-mono"
  }, totalOpen))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3.5 rounded-2xl border border-red-200 shadow-sm flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-lg font-black shrink-0"
  }, "\uD83D\uDED1"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-red-800 font-bold uppercase tracking-wider block"
  }, t?.dashboard?.kpiCritical || 'Critical Emergencies'), /*#__PURE__*/React.createElement("span", {
    className: "text-xl font-black text-red-600 font-mono"
  }, criticalCount))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3.5 rounded-2xl border border-emerald-200 shadow-sm flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-xl bg-emerald-50 text-[#138808] flex items-center justify-center text-lg font-black shrink-0"
  }, "\u2705"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#138808] font-bold uppercase tracking-wider block"
  }, t?.dashboard?.kpiResolved || 'Resolved Assets'), /*#__PURE__*/React.createElement("span", {
    className: "text-xl font-black text-[#138808] font-mono"
  }, resolvedCount))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3.5 rounded-2xl border border-amber-200 shadow-sm flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center text-lg font-black shrink-0"
  }, "\u23F3"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-amber-800 font-bold uppercase tracking-wider block"
  }, t?.dashboard?.kpiSlaAlert || 'SLA Alerts (<12h)'), /*#__PURE__*/React.createElement("span", {
    className: "text-xl font-black text-amber-700 font-mono"
  }, slaBreachedCount)))), /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-r from-[#0B3B60] via-[#082842] to-[#0A2540] rounded-2xl p-4 sm:p-5 text-white shadow-md border-b-4 border-[#FF671F] space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xl"
  }, "\uD83E\uDDE0"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm sm:text-base font-black tracking-tight"
  }, t?.officerAiSearch?.title || 'MoHUA Municipal AI Copilot & Query Grid'), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-[#FF671F] text-white px-2 py-0.5 rounded-full font-bold uppercase"
  }, t?.officerAiSearch?.badge || 'AI Assist')), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-300"
  }, t?.officerAiSearch?.subtitle || 'Natural language semantic search across grievances, hot-spots, and SLA timelines'))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenPrintQr,
    className: "px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition flex items-center space-x-1 cursor-pointer",
    title: "Print Asset QR Tags (A4 Printable Sheet)",
    "aria-label": "Print QR Tags A4"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDDA8\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.qrTags?.printBtn || 'Print QR Tags (A4)')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onStartPatrol,
    className: "px-3 py-1.5 bg-[#138808] hover:bg-[#0E6606] text-white rounded-xl text-xs font-bold transition flex items-center space-x-1 cursor-pointer shadow",
    title: "Open Field Patrol Routing Mode (~300m clustered stops)",
    "aria-label": "Open Field Patrol View"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC77"), /*#__PURE__*/React.createElement("span", null, t?.patrolMode?.navTab || 'Field Patrol')))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative flex-1"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: aiQuery,
    onChange: e => setAiQuery(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') handleAiSearch();
    },
    placeholder: t?.officerAiSearch?.placeholder || 'e.g. "critical potholes in Ward 12", "sla breach", "misuse"',
    className: "w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[#FF671F]",
    title: "Ask AI Copilot in plain language to filter and synthesize municipal queue",
    "aria-label": "Officer AI search bar"
  }), (aiQuery || aiActiveQuery) && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleClearAiSearch,
    className: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white text-xs font-bold cursor-pointer",
    title: "Clear AI search query",
    "aria-label": "Clear search"
  }, "\u2715")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleAiSearch(),
    className: "px-4 py-2 bg-[#FF671F] hover:bg-[#E05514] text-white rounded-xl text-xs font-black shadow transition flex items-center space-x-1.5 cursor-pointer shrink-0",
    title: "Run semantic AI query across active grievances",
    "aria-label": "Ask AI Copilot"
  }, /*#__PURE__*/React.createElement("span", null, isAiSearching ? '⏳' : '✨'), /*#__PURE__*/React.createElement("span", null, t?.officerAiSearch?.btnSearch || t?.officerAiSearch?.askAiBtn || 'Ask AI'))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-300 font-bold text-[11px] mr-1"
  }, "\u26A1 ", t?.officerAiSearch?.quickQueries || 'Quick Queries:'), [{
    label: t?.officerAiSearch?.queryTag1 || '🔥 Critical Potholes (Ward 12)',
    query: 'critical potholes ward 12'
  }, {
    label: t?.officerAiSearch?.queryTag2 || '⏳ SLA Breach < 12h',
    query: 'sla breach'
  }, {
    label: t?.officerAiSearch?.queryTag3 || '👥 High Crowd Endorsements',
    query: 'crowd support'
  }, {
    label: t?.officerAiSearch?.queryTag4 || '🌊 Drainage & Sewers',
    query: 'drainage sewer'
  }, {
    label: t?.officerAiSearch?.queryTag5 || '🗑️ Garbage Hotspots',
    query: 'garbage dump'
  }, {
    label: t?.misuse?.filterMisuse || '⚠️ Misuse Audit Queue',
    query: 'misuse'
  }].map((chip, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    type: "button",
    onClick: () => {
      setAiQuery(chip.query);
      handleAiSearch(chip.query);
    },
    className: `px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition cursor-pointer ${aiActiveQuery === chip.query ? 'bg-[#FF671F] text-white border-[#FF671F] shadow' : 'bg-white/10 hover:bg-white/20 text-slate-200 border-white/15'}`,
    title: `Run preset AI query: ${chip.query}`
  }, chip.label))), aiSearchResult && /*#__PURE__*/React.createElement("div", {
    className: "bg-white/10 border border-amber-400/50 p-3 rounded-xl text-xs space-y-1 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-amber-300 font-bold text-[11px]"
  }, /*#__PURE__*/React.createElement("span", null, "\u2728 ", t?.officerAiSearch?.resultBadge || 'AI Synthesis & Filter Applied'), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-200 font-mono"
  }, aiSearchResult.filteredIssues.length, " matching records")), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-100 font-medium leading-relaxed"
  }, aiSearchResult.aiSummary))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl border border-[#D9E2EC] p-4 shadow-sm space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between border-b border-[#D9E2EC] pb-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg"
  }, "\u26A1"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xs sm:text-sm font-black text-[#0B3B60]"
  }, t?.insights?.barTitle || t?.insights?.title || 'Executive AI Insights & Corridor Telemetry')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowInsightsDrawer(prev => !prev),
    className: "text-xs text-[#0B3B60] font-bold hover:underline cursor-pointer",
    title: "Expand or collapse Executive AI Insights strip"
  }, showInsightsDrawer ? lang === 'hi' ? '▲ छुपाएं' : lang === 'pa' ? '▲ ਛੁਪਾਓ' : '▲ Hide Insights' : lang === 'hi' ? '▼ देखें' : lang === 'pa' ? '▼ ਦੇਖੋ' : '▼ View Insights')), showInsightsDrawer && /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => panInsightToMap(31.2536, 75.7037, 'GT Road Corridor Cluster'),
    className: "text-left bg-red-50 hover:bg-red-100/70 cursor-pointer border border-red-200 rounded-xl p-3 space-y-1 transition group",
    title: "Click to center GIS Map on GT Road Corridor Cluster"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold text-red-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.insights?.alert1Title)), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-red-600 font-bold group-hover:underline"
  }, "\uD83D\uDDFA\uFE0F Map \u2192")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-red-800 leading-snug font-medium"
  }, t?.insights?.alert1Sub)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => panInsightToMap(31.3321, 75.5689, 'Ward 06 Stormwater Forecast'),
    className: "text-left bg-amber-50 hover:bg-amber-100/70 cursor-pointer border border-amber-200 rounded-xl p-3 space-y-1 transition group",
    title: "Click to center GIS Map on Ward 06 Stormwater Culvert"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold text-amber-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDF27\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.insights?.alert2Title)), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-amber-700 font-bold group-hover:underline"
  }, "\uD83D\uDDFA\uFE0F Map \u2192")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-amber-800 leading-snug font-medium"
  }, t?.insights?.alert2Sub)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => panInsightToMap(31.2987, 75.6125, 'Ward 08 Co-Dispatch Route'),
    className: "text-left bg-blue-50 hover:bg-blue-100/70 cursor-pointer border border-blue-200 rounded-xl p-3 space-y-1 transition group",
    title: "Click to center GIS Map on Ward 08 Electrical Grid Route"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold text-blue-900"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDE9A"), /*#__PURE__*/React.createElement("span", null, t?.insights?.alert3Title)), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-blue-700 font-bold group-hover:underline"
  }, "\uD83D\uDDFA\uFE0F Map \u2192")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-blue-800 leading-snug font-medium"
  }, t?.insights?.alert3Sub)))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl border border-[#D9E2EC] p-3 shadow-sm flex flex-wrap items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5 text-xs"
  }, [{
    key: 'all',
    label: t?.filterChips?.all || 'All Issues'
  }, {
    key: 'critical',
    label: t?.filterChips?.critical || '🚨 Critical Priority'
  }, {
    key: 'slaBreach',
    label: t?.filterChips?.slaBreach || '⏳ SLA Breach < 12h'
  }, {
    key: 'highSupport',
    label: t?.filterChips?.highSupport || '👥 High Support'
  }, {
    key: 'consolidated',
    label: t?.filterChips?.consolidated || '🔗 Consolidated'
  }, {
    key: 'resolved',
    label: t?.filterChips?.resolved || '✅ Resolved'
  }, {
    key: 'misuse',
    label: t?.misuse?.filterMisuse || '⚠️ Misuse Audit'
  }].map(chip => /*#__PURE__*/React.createElement("button", {
    key: chip.key,
    type: "button",
    onClick: () => setActiveChip(chip.key),
    className: `px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${activeChip === chip.key ? 'bg-[#0B3B60] text-white shadow' : 'bg-[#F4F7FA] text-[#486581] hover:bg-slate-200'}`
  }, chip.label))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowWorkloadDrawer(prev => !prev),
    className: "bg-slate-100 hover:bg-slate-200 text-[#0B3B60] px-3 py-1 rounded-lg font-bold border border-slate-300 transition cursor-pointer",
    title: "Show crew workload breakdown across field squads"
  }, "\uD83D\uDC65 ", t?.workload?.title || 'Crew Workload'), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-[#486581]"
  }, t?.sortOptions?.label || 'Sort', ":"), /*#__PURE__*/React.createElement("select", {
    value: sortBy,
    onChange: e => setSortBy(e.target.value),
    className: "bg-[#F4F7FA] border border-[#D9E2EC] rounded-lg px-2.5 py-1 text-xs font-bold text-[#0B3B60] focus:outline-none cursor-pointer",
    "aria-label": "Sort triage queue"
  }, /*#__PURE__*/React.createElement("option", {
    value: "priority"
  }, t?.sortOptions?.priority || 'Priority Score ↓'), /*#__PURE__*/React.createElement("option", {
    value: "slaLeft"
  }, t?.sortOptions?.slaLeft || 'SLA Urgency ↑'), /*#__PURE__*/React.createElement("option", {
    value: "mostSupported"
  }, t?.sortOptions?.mostSupported || 'Most Supported ↓'), /*#__PURE__*/React.createElement("option", {
    value: "newest"
  }, t?.sortOptions?.newest || 'Newest First'), /*#__PURE__*/React.createElement("option", {
    value: "oldest"
  }, t?.sortOptions?.oldest || 'Oldest First'))))), showWorkloadDrawer && /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl border border-[#D9E2EC] p-4 shadow-sm space-y-2 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-black text-[#0B3B60] uppercase"
  }, "\uD83D\uDC77 Municipal Squad Load Distribution"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowWorkloadDrawer(false),
    className: "text-xs text-slate-500 font-bold cursor-pointer"
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs"
  }, workloads.map(w => /*#__PURE__*/React.createElement("div", {
    key: w.crew,
    className: "bg-[#F4F7FA] p-2.5 rounded-xl border border-slate-200 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-[#0B3B60] truncate"
  }, w.crew), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-[11px] font-mono"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-orange-700 font-bold"
  }, "Active: ", w.active), /*#__PURE__*/React.createElement("span", {
    className: "text-red-700 font-bold"
  }, "Crit: ", w.critical), /*#__PURE__*/React.createElement("span", {
    className: "text-emerald-700 font-bold"
  }, "Done: ", w.resolved)))))), selectedRows.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-3 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-3 text-xs animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bg-[#FF671F] font-mono font-bold px-2 py-0.5 rounded text-white"
  }, selectedRows.length), /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, t?.bulkActions?.selected || 'issues selected')), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      selectedRows.forEach(id => onAssignCrew(id, 'Jalandhar Highway Squad 3'));
      setSelectedRows([]);
    },
    className: "bg-[#138808] hover:bg-[#0E6606] text-white font-bold px-3 py-1.5 rounded-lg transition cursor-pointer"
  }, t?.bulkActions?.assignCrew || 'Assign Crew'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => exportIssuesToCsv(issues.filter(i => selectedRows.includes(i.id))),
    className: "bg-white/10 hover:bg-white/20 text-white font-bold px-3 py-1.5 rounded-lg transition cursor-pointer"
  }, "\uD83D\uDCE5 ", t?.bulkActions?.exportCsv || 'Export CSV'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setSelectedRows([]),
    className: "bg-white/10 hover:bg-white/20 text-white font-bold px-3 py-1.5 rounded-lg transition cursor-pointer"
  }, t?.bulkActions?.clearSelection || 'Clear'))), /*#__PURE__*/React.createElement("div", {
    className: "md:hidden flex items-center bg-white p-1 rounded-xl border border-[#D9E2EC] shadow-sm"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActivePanelTab('queue'),
    className: `flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${activePanelTab === 'queue' ? 'bg-[#0B3B60] text-white shadow' : 'text-[#486581]'}`
  }, "\uD83D\uDCCB Queue (", filteredIssues.length, ")"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActivePanelTab('map'),
    className: `flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${activePanelTab === 'map' ? 'bg-[#0B3B60] text-white shadow' : 'text-[#486581]'}`
  }, "\uD83D\uDDFA\uFE0F GIS Map"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActivePanelTab('detail'),
    className: `flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${activePanelTab === 'detail' ? 'bg-[#0B3B60] text-white shadow' : 'text-[#486581]'}`
  }, "\uD83D\uDD0D Action Desk")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-12 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: `md:col-span-4 bg-white rounded-2xl border border-[#D9E2EC] shadow-sm overflow-hidden flex flex-col h-[780px] ${activePanelTab !== 'queue' ? 'hidden md:flex' : 'flex'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-3.5 flex items-center justify-between border-b-2 border-[#FF671F]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCB"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xs font-black uppercase tracking-wider"
  }, t?.threePanel?.panelQueue || 'Priority Triage Queue', " (", filteredIssues.length, ")")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: toggleSelectAll,
    className: "text-[10px] text-slate-300 hover:text-white underline font-semibold cursor-pointer"
  }, selectedRows.length === filteredIssues.length && filteredIssues.length > 0 ? 'None' : 'All'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => exportIssuesToCsv(filteredIssues),
    className: "text-[10px] bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 rounded font-bold cursor-pointer",
    title: "Export filtered triage queue to CSV"
  }, "\uD83D\uDCE5 CSV"))), /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-[#F4F7FA] border-b border-[#D9E2EC] space-y-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    placeholder: t?.threePanel?.filterQueuePlaceholder || 'Filter by ID, Ward, Title...',
    className: "w-full bg-white border border-[#D9E2EC] rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1 overflow-x-auto custom-scrollbar pb-1 text-[11px]"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setFilterCategory('ALL'),
    className: `px-2 py-0.5 rounded-full font-bold shrink-0 transition cursor-pointer ${filterCategory === 'ALL' ? 'bg-[#0B3B60] text-white' : 'bg-white text-[#486581] border border-[#D9E2EC]'}`
  }, "All"), CIVIC_CATEGORIES.map(cat => /*#__PURE__*/React.createElement("button", {
    key: cat.id,
    type: "button",
    onClick: () => setFilterCategory(cat.id),
    className: `px-2 py-0.5 rounded-full font-bold shrink-0 transition flex items-center space-x-1 cursor-pointer ${filterCategory === cat.id ? 'bg-[#FF671F] text-white' : 'bg-white text-[#486581] border border-[#D9E2EC]'}`
  }, /*#__PURE__*/React.createElement("span", null, cat.icon), /*#__PURE__*/React.createElement("span", null, (t?.categories?.[cat.id] || cat.id).split('&')[0]))))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar"
  }, filteredIssues.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "p-8 text-center text-[#486581] space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-3xl block"
  }, "\uD83D\uDD0D"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold"
  }, "No grievances match your criteria")) : filteredIssues.map((issue, idx) => {
    const isSelected = currentIssue && currentIssue.id === issue.id;
    const isChecked = selectedRows.includes(issue.id);
    const slaLeft = Number(issue.slaHoursRemaining ?? 24);
    const slaLabel = issue.status === 'Resolved' ? '✓ Resolved' : slaLeft <= 0 ? `Overdue (${Math.abs(slaLeft)}h)` : `${slaLeft}h left`;
    return /*#__PURE__*/React.createElement("div", {
      key: issue.id,
      onClick: () => {
        onSelectIssue(issue);
        setActivePanelTab('detail');
      },
      className: `p-3 rounded-xl border transition-all cursor-pointer flex items-start space-x-2 ${isSelected ? 'bg-blue-50/90 border-[#0B3B60] shadow-md ring-2 ring-[#0B3B60]/20' : 'bg-white border-[#D9E2EC] hover:border-slate-400 hover:shadow-sm'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "pt-0.5 shrink-0",
      onClick: e => e.stopPropagation()
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: isChecked,
      onChange: () => toggleSelectRow(issue.id),
      className: "rounded text-[#0B3B60] focus:ring-[#0B3B60] cursor-pointer",
      "aria-label": `Select ${issue.id}`
    })), /*#__PURE__*/React.createElement("div", {
      className: "flex-1 min-w-0 space-y-1.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-1.5 min-w-0"
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-mono text-xs font-black text-[#0B3B60] truncate"
    }, "#", idx + 1, " ", issue.id), issue.nearSensitiveZone && /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] bg-red-100 text-red-800 px-1.5 rounded font-black border border-red-200 shrink-0"
    }, "200m Zone"), issue.isMisuseFlagged && /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] bg-amber-100 text-amber-900 px-1 rounded font-bold shrink-0",
      title: "Flagged for misuse audit"
    }, "\u26A0\uFE0F")), /*#__PURE__*/React.createElement("span", {
      className: "font-mono text-xs font-black text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-200 shrink-0"
    }, issue.aiPriorityScore, "/100")), /*#__PURE__*/React.createElement("h4", {
      className: "text-xs font-bold text-[#102A43] line-clamp-1"
    }, getLoc(issue, 'title', lang)), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between text-[11px] text-[#486581]"
    }, /*#__PURE__*/React.createElement("span", {
      className: "truncate pr-1"
    }, "\uD83D\uDCCD ", getLoc(issue, 'ward', lang).split('(')[0]), /*#__PURE__*/React.createElement("span", {
      className: `font-bold shrink-0 ${issue.status === 'Resolved' ? 'text-emerald-700' : slaLeft <= 10 ? 'text-red-600' : 'text-orange-600'}`
    }, "\u23F3 ", slaLabel)), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between pt-0.5 gap-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-1"
    }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
      tier: issue.severityTier || issue.severity,
      t: t
    }), /*#__PURE__*/React.createElement(StatusBadge, {
      status: issue.status,
      t: t
    })), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-bold text-[#0B3B60] flex items-center space-x-0.5 shrink-0"
    }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC65"), /*#__PURE__*/React.createElement("span", null, issue.affectedCount || 1)))));
  }))), /*#__PURE__*/React.createElement("div", {
    className: `md:col-span-4 bg-white rounded-2xl border border-[#D9E2EC] shadow-sm overflow-hidden flex flex-col h-[780px] ${activePanelTab !== 'map' ? 'hidden md:flex' : 'flex'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-3.5 flex items-center justify-between border-b-2 border-[#FF671F]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDDFA\uFE0F"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xs font-black uppercase tracking-wider"
  }, t?.threePanel?.panelMap || 'GIS Map & Sensitive Zones')), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-emerald-700 text-white px-2 py-0.5 rounded font-mono font-bold"
  }, "GIS Live")), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-900 text-white p-3 border-b border-slate-700 space-y-1.5 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-slate-200 flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\u23F1\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.timeSlider?.title || '45-Day Heatmap Timeline')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      if (!isPlayingTimeline && simulatedDay >= 45) setSimulatedDay(1);
      setIsPlayingTimeline(prev => !prev);
    },
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white font-bold px-2.5 py-0.5 rounded text-xs cursor-pointer"
  }, isPlayingTimeline ? '⏸ Pause' : '▶ Play')), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-[10px] font-mono text-amber-300"
  }, /*#__PURE__*/React.createElement("span", null, "Day ", simulatedDay, " / 45"), /*#__PURE__*/React.createElement("span", null, filteredIssues.length, " active pins visible")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "1",
    max: "45",
    value: simulatedDay,
    onChange: e => setSimulatedDay(Number(e.target.value)),
    className: "w-full accent-[#FF671F] cursor-pointer h-1.5 bg-slate-700 rounded-lg",
    "aria-label": "45-day heatmap timeline slider"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 relative min-h-[380px]"
  }, /*#__PURE__*/React.createElement(LeafletGovMap, {
    issues: filteredIssues,
    selectedIssue: currentIssue,
    panTarget: panTarget,
    onSelectIssue: issue => {
      onSelectIssue(issue);
      setActivePanelTab('detail');
    },
    t: t,
    lang: lang
  }))), /*#__PURE__*/React.createElement("div", {
    className: `md:col-span-4 bg-white rounded-2xl border border-[#D9E2EC] shadow-sm overflow-hidden flex flex-col h-[780px] ${activePanelTab !== 'detail' ? 'hidden md:flex' : 'flex'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-3.5 flex items-center justify-between border-b-2 border-[#FF671F]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDD0D"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xs font-black uppercase tracking-wider"
  }, t?.threePanel?.panelDetail || 'Issue Telemetry & Action Desk')), currentIssue && /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-xs bg-[#FF671F] px-2 py-0.5 rounded text-white"
  }, currentIssue.id)), currentIssue ? /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1 border-b border-[#D9E2EC] pb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between flex-wrap gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#486581]"
  }, t?.categories?.[currentIssue.category] || currentIssue.category), /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: currentIssue.severityTier || currentIssue.severity,
    t: t,
    showSla: true
  })), /*#__PURE__*/React.createElement("h4", {
    className: "text-sm font-extrabold text-[#102A43]"
  }, getLoc(currentIssue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581]"
  }, "\uD83D\uDCCD ", getLoc(currentIssue, 'location', lang), " \u2022 ", getLoc(currentIssue, 'ward', lang))), /*#__PURE__*/React.createElement(ContextScoringCard, {
    issue: currentIssue,
    onOpenExplainModal: onOpenExplainModal,
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] block"
  }, t?.beforeAfterSlider?.title || 'Interactive Before vs. After Drag Slider', ":"), /*#__PURE__*/React.createElement(BeforeAfterSlider, {
    beforeUrl: currentIssue.imageUrl,
    afterUrl: currentIssue.resolvedImageUrl,
    beforeLabel: t?.beforeAfterSlider?.before || 'Reported Defect (Before)',
    afterLabel: t?.beforeAfterSlider?.after || 'Restored Asset (After)'
  })), /*#__PURE__*/React.createElement("div", {
    className: "bg-[#F4F7FA] p-3 rounded-xl border border-[#D9E2EC] space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83E\uDDE0"), /*#__PURE__*/React.createElement("span", null, t?.aiUnderstanding?.title || 'AI Damage Telemetry')), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-mono font-bold bg-blue-100 text-blue-900 px-1.5 py-0.5 rounded"
  }, currentIssue.aiConfidence || 96, "% Confidence")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-800 font-medium leading-relaxed bg-white p-2 rounded border border-slate-200"
  }, getLoc(currentIssue, 'damageSummary', lang)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1"
  }, (currentIssue[`hazards_${lang}`] || currentIssue.hazards_en || []).map((hazard, hIdx) => /*#__PURE__*/React.createElement("span", {
    key: hIdx,
    className: "text-[10px] font-semibold bg-red-100 text-red-900 px-2 py-0.5 rounded-full border border-red-200 flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("span", null, hazard))))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-300 rounded-xl p-3 space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base"
  }, "\uD83D\uDEE1\uFE0F"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-black text-[#0B3B60]"
  }, t?.misuse?.badgeTitle || 'Integrity & Misuse Guard')), /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-mono font-bold px-2 py-0.5 rounded ${currentIssue.isMisuseFlagged ? 'bg-red-100 text-red-800 border border-red-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300'}`
  }, currentIssue.authenticityScore || 99.2, "% ", t?.misuse?.scoreSuffix || 'Authenticity')), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-700 font-medium"
  }, currentIssue.isMisuseFlagged ? t?.misuse?.flaggedText || '⚠️ Flagged for Misuse & Audit Review' : t?.misuse?.verifiedText || '✅ Verified Genuine Citizen Telemetry'), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-end pt-1 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleToggleMisuseFlag,
    className: `px-2.5 py-1 rounded text-[11px] font-bold transition cursor-pointer ${currentIssue.isMisuseFlagged ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-slate-200 text-red-700 hover:bg-red-50 hover:border-red-300 border border-transparent'}`
  }, currentIssue.isMisuseFlagged ? t?.misuse?.confirmBtn || '✓ Confirm Authenticity' : t?.misuse?.flagBtn || '⚠️ Flag for Audit'))), /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 border-2 border-indigo-200 rounded-2xl p-3.5 space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5 text-xs font-extrabold text-indigo-950"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDD2C"), /*#__PURE__*/React.createElement("span", null, t?.rootCause?.title || 'Spatial Cluster & Root-Cause Analysis')), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-bold text-indigo-900 uppercase tracking-wide block"
  }, t?.rootCause?.diagnosisTitle || 'Underlying Structural Failure Diagnosis:'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-800 bg-white/90 p-2.5 rounded-lg border border-indigo-100 leading-relaxed font-medium"
  }, currentIssue[`rootCause_${lang}`] || currentIssue.rootCause_en || 'Subterranean moisture seepage causing soil cavitation.')), /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] text-indigo-900 font-bold flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCCD"), /*#__PURE__*/React.createElement("span", null, t?.rootCause?.clusterWeight || 'Correlated Defects within 150m:'), /*#__PURE__*/React.createElement("strong", {
    className: "text-[#FF671F] font-mono"
  }, t?.rootCause?.hotspotsLinked || '3 Hotspots Linked'))), /*#__PURE__*/React.createElement("div", {
    className: "border-2 border-orange-200 bg-orange-50/50 rounded-2xl p-3.5 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5 min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg shrink-0"
  }, "\uD83D\uDCDD"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-extrabold text-[#0B3B60] truncate"
  }, t?.workOrder?.title || 'Official Municipal Work Order (MoHUA WO-4)')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowWorkOrderCard(prev => !prev),
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white px-3 py-1 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer shrink-0"
  }, showWorkOrderCard ? t?.workOrder?.collapseBtn || '▲ Collapse' : t?.workOrder?.draftBtn || '📝 Edit Work Order')), !showWorkOrderCard ? /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-2.5 rounded-xl border border-orange-200 text-xs flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#486581] font-semibold block"
  }, t?.workOrder?.orderNo || 'Ref No:'), /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-[#0B3B60]"
  }, currentIssue.workOrderDraft?.orderNo || 'WO-2026-9481')), /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#486581] font-semibold block"
  }, t?.workOrder?.estCostLabel || 'Est. Sanction:'), /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-emerald-700"
  }, formatCurrencyINR(woCost)))) : /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3.5 rounded-xl border border-orange-300 space-y-3 text-xs animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[10px] font-bold text-[#486581] block mb-0.5"
  }, t?.workOrder?.contractorLabel || 'Assigned Contractor / Rapid Squad:'), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: woContractor,
    onChange: e => setWoContractor(e.target.value),
    className: "w-full bg-[#F4F7FA] border border-slate-300 rounded px-2.5 py-1.5 text-xs font-semibold text-[#102A43]"
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[10px] font-bold text-[#486581] block mb-0.5"
  }, t?.workOrder?.estCostLabel || 'Estimated Cost (INR):'), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: woCost,
    onChange: e => setWoCost(e.target.value),
    className: "w-full bg-[#F4F7FA] border border-slate-300 rounded px-2.5 py-1.5 text-xs font-mono font-bold text-emerald-800"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[10px] font-bold text-[#486581] block mb-0.5"
  }, t?.workOrder?.estDaysLabel || 'SLA Days:'), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: woDays,
    onChange: e => setWoDays(e.target.value),
    className: "w-full bg-[#F4F7FA] border border-slate-300 rounded px-2.5 py-1.5 text-xs font-mono font-bold text-[#0B3B60]"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[10px] font-bold text-[#486581] block mb-0.5"
  }, t?.workOrder?.materialsLabel || 'Bill of Quantities (BOQ):'), /*#__PURE__*/React.createElement("textarea", {
    rows: "2",
    value: woMaterials,
    onChange: e => setWoMaterials(e.target.value),
    className: "w-full bg-[#F4F7FA] border border-slate-300 rounded p-2 text-xs font-medium"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between pt-1"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      const csv = `OrderID,Contractor,CostINR,SLADays\n${currentIssue.id},"${woContractor}",${woCost},${woDays}\n`;
      const blob = new Blob([csv], {
        type: 'text/csv'
      });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `WorkOrder_${currentIssue.id}.csv`;
      link.click();
    },
    className: "text-[11px] text-[#0B3B60] font-bold hover:underline cursor-pointer"
  }, "\uD83D\uDDA8\uFE0F Export Work Order CSV"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleApproveWorkOrder,
    className: "bg-[#138808] hover:bg-[#0E6606] text-white font-bold px-4 py-2 rounded-xl text-xs shadow transition cursor-pointer"
  }, t?.workOrder?.saveBtn || 'Approve & Issue')))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3 rounded-xl border border-[#D9E2EC] space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[10px] font-semibold text-[#486581] block mb-0.5"
  }, "Assigned Squad"), /*#__PURE__*/React.createElement("select", {
    value: currentIssue.assignedCrew_en || 'Jalandhar Highway Squad 3',
    onChange: e => onAssignCrew(currentIssue.id, e.target.value),
    className: "w-full bg-[#F4F7FA] border border-slate-300 rounded px-2 py-1 text-xs font-medium cursor-pointer"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Jalandhar Highway Squad 3"
  }, "Jalandhar Highway Squad 3"), /*#__PURE__*/React.createElement("option", {
    value: "Hydraulic Emergency Crew B"
  }, "Hydraulic Emergency Crew B"), /*#__PURE__*/React.createElement("option", {
    value: "Grid Line Maintenance Unit 1"
  }, "Grid Line Maintenance Unit 1"), /*#__PURE__*/React.createElement("option", {
    value: "Super-Sucker Vac Unit 4"
  }, "Super-Sucker Vac Unit 4"), /*#__PURE__*/React.createElement("option", {
    value: "Sanitation Maintenance Group C"
  }, "Sanitation Maintenance Group C"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[10px] font-semibold text-[#486581] block mb-0.5"
  }, "Workflow Status"), /*#__PURE__*/React.createElement("select", {
    value: currentIssue.status,
    onChange: e => onUpdateStatus(currentIssue.id, e.target.value),
    className: "w-full bg-[#F4F7FA] border border-slate-300 rounded px-2 py-1 text-xs font-medium cursor-pointer"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Pending"
  }, "Pending"), /*#__PURE__*/React.createElement("option", {
    value: "Submitted"
  }, "Submitted"), /*#__PURE__*/React.createElement("option", {
    value: "Verified"
  }, "AI Verified"), /*#__PURE__*/React.createElement("option", {
    value: "Assigned"
  }, "Assigned"), /*#__PURE__*/React.createElement("option", {
    value: "In Progress"
  }, "In Progress"), /*#__PURE__*/React.createElement("option", {
    value: "Resolved"
  }, "Resolved"))))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-300 rounded-xl p-3 space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] block"
  }, "Municipal Action & Inspection:"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onSimulateFix(currentIssue.id),
    className: "bg-[#138808] hover:bg-[#0E6606] text-white text-xs font-bold py-2 px-2 rounded-lg transition shadow-sm cursor-pointer"
  }, "\uD83D\uDCF8 Verify & Close Fix"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onReopenIssue(currentIssue.id),
    className: "bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold py-2 px-2 rounded-lg transition cursor-pointer"
  }, "\uD83D\uDD04 Reopen / Escalate")))) : /*#__PURE__*/React.createElement("div", {
    className: "p-8 text-center text-[#486581]"
  }, "Select a record to view telemetry"))));
}

// ========================================================
// NAGARDRISHTI MODALS, GIS MAP, FIELD PATROL & ROOT CONTAINER
// Note: Every conditional modal uses a thin hook-safe wrapper
//       so React Hooks rules are NEVER violated (#300/#310).
// ========================================================

// ========================================================
// 1. INTRO & OTP LOGIN MODAL (E.164, RESEND TIMER, DEV_OTP)
// ========================================================
function IntroLoginModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(IntroLoginModalInner, props);
}
function IntroLoginModalInner({
  onClose,
  onLogin,
  lang,
  setLang,
  t
}) {
  const [loginTab, setLoginTab] = useState('citizen');
  const [mobileInput, setMobileInput] = useState('');
  const [officerIdInput, setOfficerIdInput] = useState('');
  const [step, setStep] = useState(1);
  const [otpInput, setOtpInput] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [resendCount, setResendCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [formattedPhone, setFormattedPhone] = useState('');
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);
  const normalizePhone = input => {
    const cleaned = input.replace(/[\s\-\(\)]/g, '');
    let digits = cleaned;
    if (cleaned.startsWith('+91')) digits = cleaned.slice(3);else if (cleaned.startsWith('91') && cleaned.length === 12) digits = cleaned.slice(2);else if (cleaned.startsWith('0') && cleaned.length === 11) digits = cleaned.slice(1);
    if (!/^[6-9]\d{9}$/.test(digits)) return null;
    return `+91${digits}`;
  };
  const handleSendOtp = async (e, overridePhone) => {
    if (e) e.preventDefault();
    setErrorMsg('');
    const phoneToUse = (overridePhone || mobileInput).trim() || '9876543210';
    console.log(`[NagarDrishti Auth] Mobile number entered: '${phoneToUse}'`);
    const e164 = normalizePhone(phoneToUse);
    if (!e164) {
      const err = lang === 'hi' ? 'कृपया 10 अंकों का वैध भारतीय मोबाइल नंबर दर्ज करें (उदा. 9876543210)' : lang === 'pa' ? 'ਕਿਰਪਾ ਕਰਕੇ 10 ਅੰਕਾਂ ਦਾ ਪ੍ਰਮਾਣਿਤ ਭਾਰਤੀ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ (ਜਿਵੇਂ 9876543210)' : 'Please enter a valid 10-digit Indian mobile number (e.g., 9876543210)';
      setErrorMsg(err);
      return;
    }
    setFormattedPhone(e164);
    setLoading(true);
    try {
      const resp = await fetch('/api/otp/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phone: e164
        })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.detail || data.message || 'Failed to dispatch OTP');
      setStep(2);
      setCountdown(data.cooldown_seconds || 30);
      setResendCount(prev => prev + 1);
      if (data.dev_otp) setDevOtp(data.dev_otp);
    } catch (err) {
      if (String(err.message).includes('Failed to fetch')) {
        // Standalone file:// graceful demo OTP
        setStep(2);
        setCountdown(30);
        setResendCount(prev => prev + 1);
        setDevOtp('654321');
      } else {
        setErrorMsg(err.message || 'SMS Gateway Error. Please retry.');
      }
    } finally {
      setLoading(false);
    }
  };
  const handleVerifyOtp = async e => {
    if (e) e.preventDefault();
    setErrorMsg('');
    const code = otpInput.trim();
    if (!code || code.length < 4) {
      setErrorMsg(lang === 'hi' ? 'कृपया 6 अंकों का ओटीपी कोड दर्ज करें।' : lang === 'pa' ? 'ਕਿਰਪਾ ਕਰਕੇ 6 ਅੰਕਾਂ ਦਾ ਓ.ਟੀ.ਪੀ. ਕੋਡ ਦਰਜ ਕਰੋ।' : 'Please enter the 6-digit OTP code.');
      return;
    }
    setLoading(true);
    try {
      const resp = await fetch('/api/otp/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phone: formattedPhone,
          otp: code
        })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.detail || data.message || 'Invalid OTP code.');
      onLogin(data.user);
      onClose();
    } catch (err) {
      if (String(err.message).includes('Failed to fetch') && code === '654321') {
        onLogin({
          phone: formattedPhone,
          name: `Citizen (${formattedPhone.slice(-4)})`,
          role: 'citizen',
          roleTitle: 'Verified Citizen Reporter'
        });
        onClose();
      } else {
        setErrorMsg(err.message || 'Invalid verification code. Please check and try again.');
      }
    } finally {
      setLoading(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[95vh] overflow-y-auto custom-scrollbar border-4 border-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-r from-[#082842] via-[#0B3B60] to-[#0D4B7A] text-white p-5 sm:p-6 border-b-4 border-[#FF671F] relative"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "absolute top-4 right-4 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm transition cursor-pointer",
    title: "Close login modal",
    "aria-label": "Close"
  }, "\u2715"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-3 mb-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-1 rounded-xl shadow-lg border-2 border-[#FF671F] flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(NationalEmblemLogo, {
    className: "w-10 h-12",
    showMotto: true
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "inline-block bg-[#138808] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wider"
  }, "MoHUA Digital India"), /*#__PURE__*/React.createElement("h2", {
    className: "text-xl sm:text-2xl font-black text-white leading-tight mt-0.5"
  }, t?.introModal?.welcomeTitle || 'Welcome to NagarDrishti (नगर दृष्टि)'))), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-200 font-medium"
  }, t?.introModal?.govHeading || 'Government of India', " \u2022 ", t?.introModal?.portalSubtitle), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-white/15 flex items-center justify-between flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-slate-300"
  }, t?.introModal?.selectLangTitle || 'Select Language:'), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, [{
    code: 'en',
    label: 'English'
  }, {
    code: 'hi',
    label: 'हिंदी'
  }, {
    code: 'pa',
    label: 'ਪੰਜਾਬੀ'
  }].map(l => /*#__PURE__*/React.createElement("button", {
    key: l.code,
    type: "button",
    onClick: () => setLang(l.code),
    className: `px-2.5 py-1 rounded text-xs font-bold transition cursor-pointer ${lang === l.code ? 'bg-[#FF671F] text-white shadow' : 'bg-white/10 text-slate-200 hover:bg-white/20'}`
  }, l.label))))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 sm:p-6 space-y-4"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#102A43] font-medium leading-relaxed bg-[#F4F7FA] p-3 rounded-xl border border-[#D9E2EC]"
  }, t?.introModal?.portalMission), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center bg-[#F4F7FA] p-1 rounded-xl border border-[#D9E2EC]"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setLoginTab('citizen');
      setStep(1);
      setErrorMsg('');
    },
    className: `flex-1 py-2 text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1.5 cursor-pointer ${loginTab === 'citizen' ? 'bg-[#0B3B60] text-white shadow' : 'text-[#486581]'}`
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC64"), /*#__PURE__*/React.createElement("span", null, t?.introModal?.tabCitizen || 'Citizen Login (OTP)')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setLoginTab('officer');
      setStep(1);
      setErrorMsg('');
    },
    className: `flex-1 py-2 text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1.5 cursor-pointer ${loginTab === 'officer' ? 'bg-[#FF671F] text-white shadow' : 'text-[#486581]'}`
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFDB\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.introModal?.tabOfficer || 'Municipal Officer / Engineer'))), errorMsg && /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-red-50 border-2 border-red-300 rounded-xl text-xs text-red-900 font-bold flex items-center space-x-2 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base shrink-0"
  }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("span", null, errorMsg)), devOtp && step === 2 && /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-emerald-50 border-2 border-emerald-400 rounded-xl text-xs text-emerald-950 font-bold flex flex-wrap items-center justify-between gap-2 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base"
  }, "\uD83D\uDD27"), /*#__PURE__*/React.createElement("span", null, "Demo OTP Mode (DEV_OTP=1): ", /*#__PURE__*/React.createElement("strong", {
    className: "font-mono text-emerald-700 text-sm tracking-wider"
  }, devOtp))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOtpInput(devOtp),
    className: "bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer shrink-0"
  }, "Auto-fill")), loginTab === 'citizen' ? step === 1 ? /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSendOtp,
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43] block mb-1"
  }, t?.introModal?.loginMobileLabel || 'Indian Mobile Number (E.164 +91):'), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bg-slate-200 text-[#0B3B60] font-mono font-bold px-3 py-2 text-xs rounded-l-xl border border-r-0 border-[#D9E2EC]"
  }, "+91"), /*#__PURE__*/React.createElement("input", {
    type: "tel",
    value: mobileInput,
    onChange: e => setMobileInput(e.target.value),
    placeholder: "98765 43210",
    maxLength: 10,
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-r-xl px-3 py-2 text-xs font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }))), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: loading,
    className: "w-full bg-[#0B3B60] hover:bg-[#082842] text-white font-bold py-2.5 rounded-xl text-xs transition shadow cursor-pointer disabled:opacity-50"
  }, loading ? 'Dispatching OTP...' : t?.introModal?.otpBtn || 'Generate Secure OTP & Enter'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setMobileInput('9876543210');
      handleSendOtp(null, '9876543210');
    },
    className: "w-full bg-slate-100 hover:bg-slate-200 text-[#0B3B60] font-bold py-2 rounded-xl text-xs transition border border-slate-300 cursor-pointer"
  }, "\u26A1 Quick Demo OTP Login (+91 98765 43210)")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleVerifyOtp,
    className: "space-y-3 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-blue-50 p-2.5 rounded-xl border border-blue-200 text-xs text-[#0B3B60] flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", null, "OTP sent to: ", /*#__PURE__*/React.createElement("strong", {
    className: "font-mono"
  }, formattedPhone)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setStep(1);
      setErrorMsg('');
    },
    className: "text-[#FF671F] font-bold underline cursor-pointer"
  }, "Change Number")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: otpInput,
    onChange: e => setOtpInput(e.target.value),
    placeholder: "Enter 6-digit OTP",
    maxLength: 6,
    autoFocus: true,
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-center text-sm font-mono font-black tracking-widest focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: loading,
    className: "w-full bg-[#138808] hover:bg-[#0E6606] text-white font-bold py-2.5 rounded-xl text-xs transition shadow cursor-pointer disabled:opacity-50"
  }, loading ? 'Verifying...' : 'Verify OTP & Enter Portal'), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs text-[#486581] pt-1"
  }, /*#__PURE__*/React.createElement("span", null, "Resend attempt: ", resendCount, "/3 (10m window)"), countdown > 0 ? /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-orange-600 font-bold"
  }, "Resend in ", countdown, "s") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: e => handleSendOtp(e, formattedPhone),
    disabled: resendCount >= 3,
    className: "font-bold text-[#0B3B60] hover:text-[#FF671F] underline cursor-pointer disabled:opacity-40"
  }, "Resend New OTP"))) : /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43] block mb-1"
  }, t?.introModal?.loginOfficerLabel || 'Gov Employee ID / Parichay SSO:'), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: officerIdInput,
    onChange: e => setOfficerIdInput(e.target.value),
    placeholder: "NIC-MOHUA-84920",
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF671F]"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onLogin({
        name: officerIdInput || 'Er. Rajesh Verma',
        role: 'officer',
        roleTitle: 'Executive Engineer (PWD)',
        phone: '+919876549999'
      });
      onClose();
    },
    className: "w-full bg-[#FF671F] hover:bg-[#E05514] text-white font-bold py-2.5 rounded-xl text-xs transition shadow cursor-pointer"
  }, "Sign in to Officer Command Desk"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onLogin({
        name: 'Er. Rajesh Verma',
        role: 'officer',
        roleTitle: 'Executive Engineer (PWD)',
        phone: '+919876549999'
      });
      onClose();
    },
    className: "bg-orange-50 hover:bg-orange-100 text-[#FF671F] font-bold py-2 px-2 rounded-xl text-[11px] transition border border-orange-200 cursor-pointer"
  }, "\u26A1 Er. Rajesh Verma (PWD)"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onLogin({
        name: 'Suresh Kumar',
        role: 'officer',
        roleTitle: 'Rapid Squad 3 Crew Lead',
        phone: '+919876541111'
      });
      onClose();
    },
    className: "bg-slate-100 hover:bg-slate-200 text-[#0B3B60] font-bold py-2 px-2 rounded-xl text-[11px] transition border border-slate-300 cursor-pointer"
  }, "\u26A1 Suresh Kumar (Rapid Squad)"))), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 text-center border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-xs font-bold text-[#486581] hover:text-[#0B3B60] underline transition cursor-pointer"
  }, t?.introModal?.continueGuest || 'Continue as Guest Citizen →')))));
}

// ========================================================
// 2. CITIZEN ISSUE SUBMISSION MODAL (HOOK-SAFE WRAPPER + INNER)
// ========================================================
function IssueSubmissionModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(IssueSubmissionModalInner, props);
}
function IssueSubmissionModalInner({
  onClose,
  onSubmit,
  issues,
  onToggleUpvote,
  initialTag,
  draftReport,
  isOffline,
  t,
  lang
}) {
  const DRAFT_KEY = 'nagardrishti_citizen_draft';
  const [photos, setPhotos] = useState(['https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80']);
  const [category, setCategory] = useState(initialTag?.category || draftReport?.category || 'Roads');
  const [severity, setSeverity] = useState(draftReport?.severity || 'Critical');
  const [title, setTitle] = useState(initialTag?.asset_name ? `Defect reported on ${initialTag.asset_name}` : draftReport?.title || '');
  const [description, setDescription] = useState(draftReport?.description || '');
  const [ward, setWard] = useState(initialTag?.ward || 'Ward 12 (North Corridor / LPU)');
  const [locationText, setLocationText] = useState(initialTag?.landmark || 'GT Road Express Corridor, opp. LPU Gate 1');
  const [coords, setCoords] = useState({
    lat: initialTag?.lat || 31.2536,
    lng: initialTag?.lng || 75.7037
  });
  const [uploadStep, setUploadStep] = useState(null); // 1: compress | 2: AI vision | 3: spatial check
  const [selectedHazards, setSelectedHazards] = useState(['Physical transit hazard']);
  const [draftRestored, setDraftRestored] = useState(false);

  // Pick on map state
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [isPinConfirmed, setIsPinConfirmed] = useState(Boolean(initialTag));
  const [pinWarning, setPinWarning] = useState(false);

  // Asset QR quick input & scanner
  const [qrInput, setQrInput] = useState(initialTag?.tag_id || '');
  const [activeTagMeta, setActiveTagMeta] = useState(initialTag || null);
  const [showQrScanner, setShowQrScanner] = useState(false);
  const [qrScanError, setQrScanError] = useState('');
  const [qrCameraBlocked, setQrCameraBlocked] = useState(false);
  const qrInstanceRef = useRef(null);

  // Nearby <30m issues from API + local fallback
  const [nearbyApiIssues, setNearbyApiIssues] = useState([]);

  // Web Speech API State
  const [voiceLang, setVoiceLang] = useState(lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-IN');
  const [isRecording, setIsRecording] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const recognitionRef = useRef(null);

  // Restore saved draft if no explicit initialTag/draftReport
  useEffect(() => {
    if (initialTag || draftReport) return;
    try {
      const saved = safeStorageGet(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.title || parsed.description) {
          if (parsed.title) setTitle(parsed.title);
          if (parsed.description) setDescription(parsed.description);
          if (parsed.category) setCategory(parsed.category);
          if (parsed.severity) setSeverity(parsed.severity);
          if (parsed.ward) setWard(parsed.ward);
          if (parsed.locationText) setLocationText(parsed.locationText);
          if (parsed.coords) setCoords(parsed.coords);
          if (Array.isArray(parsed.photos) && parsed.photos.length) setPhotos(parsed.photos);
          setDraftRestored(true);
        }
      }
    } catch (e) {}
  }, []);

  // Sync from initialTag or draftReport updates
  useEffect(() => {
    if (initialTag) {
      setActiveTagMeta(initialTag);
      if (initialTag.category) setCategory(initialTag.category);
      if (initialTag.asset_name) setTitle(`Defect reported on ${initialTag.asset_name}`);
      if (initialTag.lat && initialTag.lng) setCoords({
        lat: initialTag.lat,
        lng: initialTag.lng
      });
      if (initialTag.ward) setWard(initialTag.ward);
      if (initialTag.landmark) setLocationText(initialTag.landmark);
      setIsPinConfirmed(true);
    } else if (draftReport) {
      if (draftReport.category) setCategory(draftReport.category);
      if (draftReport.severity) setSeverity(draftReport.severity);
      if (draftReport.title) setTitle(draftReport.title);
      if (draftReport.description) setDescription(draftReport.description);
    }
  }, [initialTag, draftReport]);

  // Autosave draft to localStorage
  useEffect(() => {
    if (!title && !description) return;
    try {
      safeStorageSet(DRAFT_KEY, JSON.stringify({
        title,
        description,
        category,
        severity,
        ward,
        locationText,
        coords
      }));
    } catch (e) {}
  }, [title, description, category, severity, ward, locationText, coords]);

  // Check nearby open issues (<30m via backend + local Haversine check)
  useEffect(() => {
    let active = true;
    fetch(`/api/nearby?lat=${coords.lat}&lng=${coords.lng}&radius_m=30&fallback_radius_m=250`).then(r => r.ok ? r.json() : null).then(d => {
      if (active && d && Array.isArray(d.issues)) setNearbyApiIssues(d.issues);
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, [coords.lat, coords.lng]);

  // Cleanup Web Speech API if closed
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    };
  }, []);
  const nearZone = useMemo(() => checkSensitiveZoneProximity(coords.lat, coords.lng), [coords]);
  const aiInference = useMemo(() => inferIssueFromInput(`${title} ${description}`, category, lang), [title, description, category, lang]);

  // Combine nearby backend matches + local ward/distance matches
  const nearbyIssue = useMemo(() => {
    if (nearbyApiIssues.length > 0) return nearbyApiIssues[0];
    return issues.find(i => {
      if (i.status === 'Resolved') return false;
      if (i.coordinates) {
        const d = calculateDistanceMeters(coords.lat, coords.lng, i.coordinates.lat, i.coordinates.lng);
        if (d <= 200) return true;
      }
      return i.ward_en === ward && i.category === category;
    });
  }, [nearbyApiIssues, issues, coords, ward, category]);
  const handleLookupAssetQr = async explicitTag => {
    const raw = typeof explicitTag === 'string' ? explicitTag : qrInput;
    let cleanTag = String(raw || '').trim();
    try {
      if (cleanTag.includes('tag=')) {
        const match = cleanTag.match(/[?&]tag=([^&#]+)/i);
        if (match && match[1]) cleanTag = decodeURIComponent(match[1]);
      } else if (cleanTag.startsWith('http')) {
        const u = new URL(cleanTag);
        cleanTag = u.searchParams.get('tag') || cleanTag;
      }
    } catch (e) {}
    cleanTag = cleanTag.trim().toUpperCase();
    if (!cleanTag) return;
    setQrInput(cleanTag);
    try {
      const r = await fetch(`/api/tags/${encodeURIComponent(cleanTag)}`);
      if (r.ok) {
        const d = await r.json();
        if (d.tag) {
          setActiveTagMeta(d.tag);
          setCategory(d.tag.category);
          setTitle(`Defect reported on ${d.tag.asset_name}`);
          setCoords({
            lat: d.tag.lat,
            lng: d.tag.lng
          });
          setWard(d.tag.ward);
          setLocationText(d.tag.landmark || d.tag.asset_name);
          setIsPinConfirmed(true);
          setShowQrScanner(false);
          return;
        }
      }
    } catch (e) {}
    const localTag = ASSET_TAGS_DATA.find(tItem => tItem.tag_id.toUpperCase() === cleanTag);
    if (localTag) {
      setActiveTagMeta(localTag);
      setCategory(localTag.category);
      setTitle(`Defect reported on ${localTag.asset_name}`);
      setCoords({
        lat: localTag.lat,
        lng: localTag.lng
      });
      setWard(localTag.ward);
      setLocationText(localTag.landmark);
      setIsPinConfirmed(true);
      setShowQrScanner(false);
    } else {
      setQrScanError(`Unknown Asset Tag "${cleanTag}". Try TAG-SL-402 or TAG-RD-204.`);
    }
  };
  useEffect(() => {
    if (!showQrScanner) {
      if (qrInstanceRef.current) {
        try {
          qrInstanceRef.current.stop().catch(() => {});
        } catch (e) {}
        qrInstanceRef.current = null;
      }
      return;
    }
    setQrScanError('');
    setQrCameraBlocked(false);
    const timer = setTimeout(() => {
      if (typeof window.Html5Qrcode === 'undefined') {
        setQrCameraBlocked(true);
        setQrScanError('Camera QR scanner unavailable offline; upload a QR photo below or enter the tag ID.');
        return;
      }
      try {
        const scanner = new window.Html5Qrcode('nd-qr-reader-region');
        qrInstanceRef.current = scanner;
        scanner.start({
          facingMode: 'environment'
        }, {
          fps: 10,
          qrbox: {
            width: 180,
            height: 180
          }
        }, decodedText => {
          handleLookupAssetQr(decodedText);
        }, () => {}).catch(() => {
          setQrCameraBlocked(true);
          setQrScanError('Camera permission denied or no camera found. Use QR image upload below.');
        });
      } catch (err) {
        setQrCameraBlocked(true);
        setQrScanError('Camera blocked. Upload a QR photo file below instead.');
      }
    }, 150);
    return () => {
      clearTimeout(timer);
      if (qrInstanceRef.current) {
        try {
          qrInstanceRef.current.stop().catch(() => {});
        } catch (e) {}
        qrInstanceRef.current = null;
      }
    };
  }, [showQrScanner]);
  const handleQrFileUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setQrScanError('');
    if (typeof window.Html5Qrcode === 'undefined') {
      setQrScanError('QR decoder library not loaded yet. Enter Tag ID directly (e.g. TAG-SL-402).');
      return;
    }
    try {
      const fileScanner = new window.Html5Qrcode('nd-qr-file-tmp', {
        verbose: false
      });
      const decoded = await fileScanner.scanFile(file, false);
      handleLookupAssetQr(decoded);
    } catch (err) {
      setQrScanError('Could not read a valid QR code from this image. Try clearer lighting or enter Tag ID.');
    }
  };

  // Web Speech API voice dictation handler
  const handleToggleVoice = () => {
    setSpeechError('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError(t?.voiceInput?.unsupported || 'Voice dictation is not supported in this browser. Please type your description.');
      return;
    }
    if (isRecording) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      setIsRecording(false);
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = voiceLang;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.onstart = () => setIsRecording(true);
      recognition.onresult = event => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setDescription(prev => prev ? `${prev} ${transcript}` : transcript);
        }
        setIsRecording(false);
      };
      recognition.onerror = e => {
        setIsRecording(false);
        if (e.error !== 'no-speech') {
          setSpeechError(`Voice Error: ${e.error}. Please type manually.`);
        }
      };
      recognition.onend = () => setIsRecording(false);
      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      setIsRecording(false);
      setSpeechError('Could not initialize speech recognition.');
    }
  };

  // Multi-photo upload with canvas compression (~1600px, 0.8 JPEG) and 3-step AI indicator
  const handleFileSelect = async e => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadStep(1);
    const compressedList = [];
    for (const f of files) {
      const compressed = await compressImage(f, 1600, 1600, 0.8);
      if (compressed) compressedList.push(compressed);
    }
    setUploadStep(2);
    await new Promise(r => setTimeout(r, 350));
    setUploadStep(3);
    await new Promise(r => setTimeout(r, 300));
    if (compressedList.length) {
      setPhotos(prev => [...prev, ...compressedList]);
    }
    setUploadStep(null);
  };

  // Use 1-click preset
  const handleApplyPreset = async preset => {
    setUploadStep(1);
    await new Promise(r => setTimeout(r, 150));
    setUploadStep(2);
    setCategory(preset.category);
    setSeverity(preset.ai?.severity || 'Critical');
    setTitle(preset.title || '');
    setDescription(preset.desc || '');
    setWard(preset.ward || 'Ward 12 (North Corridor / LPU)');
    setLocationText(preset.location || '');
    if (preset.coords) setCoords(preset.coords);
    setPhotos([preset.imageUrl || preset.img || FALLBACK_ISSUE_IMAGE]);
    setIsPinConfirmed(true);
    setPinWarning(false);
    setUploadStep(3);
    await new Promise(r => setTimeout(r, 180));
    setUploadStep(null);
  };

  // Auto-detect GPS using browser geolocation or smart fallback
  const handleAutoDetectGps = () => {
    const applyLoc = (lat, lng, label) => {
      setCoords({
        lat,
        lng
      });
      setLocationText(label || resolveAreaName(lat, lng, ward, lang));
      setIsPinConfirmed(true);
      setPinWarning(false);
    };
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => applyLoc(pos.coords.latitude, pos.coords.longitude), () => applyLoc(31.2530, 75.7035, 'Near Govt Model Senior Secondary School, GT Road'), {
        timeout: 3000
      });
    } else {
      applyLoc(31.2530, 75.7035, 'Near Govt Model Senior Secondary School, GT Road');
    }
  };
  const handleFormSubmit = e => {
    e.preventDefault();
    if (!isPinConfirmed) {
      setPinWarning(true);
      setShowLocationPicker(true);
      return;
    }
    const finalCat = category;
    const finalSev = severity;
    const id = `ND-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newIssue = {
      id,
      title_en: title || `${finalCat} issue near ${ward}`,
      title_hi: title || `${ward} के पास ${finalCat} समस्या`,
      title_pa: title || `${ward} ਨੇੜੇ ${finalCat} ਸਮੱਸਿਆ`,
      category: finalCat,
      severity: finalSev,
      severityTier: finalSev,
      status: 'Submitted',
      ward_en: ward,
      ward_hi: t?.wards?.[ward] || ward,
      ward_pa: t?.wards?.[ward] || ward,
      location_en: locationText,
      location_hi: locationText,
      location_pa: locationText,
      damageSummary_en: description || 'Georeferenced citizen defect report.',
      damageSummary_hi: description || 'नागरिक द्वारा दर्ज की गई समस्या।',
      damageSummary_pa: description || 'ਨਾਗਰਿਕ ਦੁਆਰਾ ਦਰਜ ਕੀਤੀ ਗਈ ਸਮੱਸਿਆ।',
      coordinates: coords,
      imageUrl: photos[0] || FALLBACK_ISSUE_IMAGE,
      resolvedImageUrl: null,
      aiPriorityScore: finalSev === 'Critical' ? 95 : finalSev === 'High' ? 82 : 64,
      aiConfidence: aiInference?.confidence || 96,
      slaHoursRemaining: finalSev === 'Critical' ? 24 : 48,
      reportedAt_en: 'Just now',
      reportedAt_hi: 'अभी-अभी',
      reportedAt_pa: 'ਹੁਣੇ-ਹੁਣੇ',
      affectedCount: 1,
      userUpvoted: true,
      nearSensitiveZone: nearZone ? {
        name: nearZone.name,
        type: nearZone.type,
        distance_m: nearZone.distance_m
      } : null,
      contextReason_en: nearZone ? `Escalated: within ${nearZone.distance_m}m of ${nearZone.name}` : 'New citizen report queued for field triage.',
      hazards_en: selectedHazards,
      createdDay: 45
    };
    safeStorageRemove(DRAFT_KEY);
    onSubmit(newIssue, {
      isOffline
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[95vh] overflow-y-auto custom-scrollbar border-4 border-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-4 sm:p-5 border-b-4 border-[#FF671F] flex items-center justify-between sticky top-0 z-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl"
  }, "\uD83D\uDCF8"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-black leading-tight"
  }, t?.reportModal?.title || 'Report Infrastructure Defect'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-300"
  }, t?.reportModal?.subtitle || 'MoHUA Edge AI Multi-Sector Intake • Digital India'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm transition cursor-pointer",
    title: "Close Grievance Form",
    "aria-label": "Close"
  }, "\u2715")), draftRestored && /*#__PURE__*/React.createElement("div", {
    className: "bg-blue-50 border-b border-blue-200 px-5 py-2 flex items-center justify-between text-xs text-[#0B3B60] font-semibold"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCBE ", t?.reportModal?.draftRestored || 'Unsaved draft restored automatically'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      safeStorageRemove(DRAFT_KEY);
      setTitle('');
      setDescription('');
      setDraftRestored(false);
    },
    className: "text-red-600 font-bold hover:underline cursor-pointer"
  }, t?.reportModal?.clearDraft || 'Clear Draft')), activeTagMeta && /*#__PURE__*/React.createElement("div", {
    className: "bg-emerald-50 border-b border-emerald-200 px-5 py-2.5 flex items-center space-x-2 text-xs text-emerald-950 font-bold"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base"
  }, "\uD83C\uDFF7\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.qrTags?.tagVerified || 'Asset QR Tag Verified:', ' ', /*#__PURE__*/React.createElement("strong", {
    className: "font-mono text-emerald-800"
  }, activeTagMeta.tag_id), " \u2014 ", activeTagMeta.asset_name)), nearZone && /*#__PURE__*/React.createElement("div", {
    className: "bg-red-50 border-b-2 border-red-300 px-5 py-2.5 flex items-center space-x-2 text-xs text-red-950 font-bold animate-fadeIn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg shrink-0"
  }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "High-Sensitivity Civil Zone Detected:"), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-red-800 font-semibold"
  }, "Within ", /*#__PURE__*/React.createElement("strong", {
    className: "font-mono"
  }, nearZone.distance_m, " m"), " of ", /*#__PURE__*/React.createElement("span", {
    className: "underline"
  }, nearZone.name), " (", nearZone.type, "). Automatic Critical Escalation applied."))), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleFormSubmit,
    className: "p-4 sm:p-6 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3 bg-[#F8FAFC] p-3 rounded-2xl border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#0B3B60] block"
  }, "\u26A1 Quick Demo Test Presets:"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, TEST_PRESETS.map((preset, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    type: "button",
    onClick: () => handleApplyPreset(preset),
    className: "text-[11px] bg-white hover:bg-orange-50 text-[#0B3B60] hover:text-[#FF671F] font-bold px-2.5 py-1 rounded-lg border border-slate-300 hover:border-[#FF671F] transition cursor-pointer",
    title: `Load preset: ${preset.title}`
  }, preset.label)))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#0B3B60] block"
  }, "\uD83C\uDFF7\uFE0F Asset QR Tag Lookup & Camera Scan:"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: qrInput,
    onChange: e => setQrInput(e.target.value),
    placeholder: "e.g. TAG-SL-402, TAG-RD-204",
    className: "flex-1 min-w-[120px] bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-mono uppercase focus:outline-none focus:ring-1 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleLookupAssetQr(),
    className: "bg-[#0B3B60] text-white text-xs font-bold px-2.5 py-1 rounded-lg hover:bg-[#082842] cursor-pointer",
    title: "Pre-fill grievance form from municipal Asset QR Tag ID"
  }, "Apply QR"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowQrScanner(prev => !prev),
    className: `text-xs font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${showQrScanner ? 'bg-red-600 text-white border-red-700' : 'bg-orange-50 text-[#FF671F] border-orange-300 hover:bg-orange-100'}`,
    title: "Open camera or upload a QR tag photo to auto-fill asset location"
  }, showQrScanner ? 'Close Scanner' : '📷 Scan QR')), showQrScanner && /*#__PURE__*/React.createElement("div", {
    className: "mt-2 bg-white border-2 border-[#0B3B60] rounded-xl p-2.5 space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    id: "nd-qr-reader-region",
    className: `w-full rounded-lg overflow-hidden bg-slate-900 ${qrCameraBlocked ? 'hidden' : 'min-h-[160px]'}`
  }), /*#__PURE__*/React.createElement("div", {
    id: "nd-qr-file-tmp",
    className: "hidden"
  }), qrScanError && /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1"
  }, qrScanError), /*#__PURE__*/React.createElement("label", {
    className: "flex items-center justify-between gap-2 bg-slate-50 border border-dashed border-slate-400 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-[#0B3B60] cursor-pointer hover:bg-slate-100"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCC1 ", qrCameraBlocked ? 'Camera blocked — Upload QR image file:' : 'Or upload QR code photo:'), /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    onChange: handleQrFileUpload,
    className: "text-[10px] max-w-[150px]"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between flex-wrap gap-1"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43]"
  }, t?.reportModal?.photosLabel || '1. Site Photographs (Multi-Photo ~1600px JPEG Compression):'), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-[#138808] font-bold"
  }, "\u2713 ", photos.length, " attached \u2022 Optimized (0.8 JPEG)")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2.5 items-center"
  }, photos.map((src, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "relative w-20 h-20 rounded-xl overflow-hidden border-2 border-slate-300 shadow-sm group bg-slate-900"
  }, /*#__PURE__*/React.createElement("img", {
    src: src || FALLBACK_ISSUE_IMAGE,
    onError: e => {
      e.target.onerror = null;
      e.target.src = FALLBACK_ISSUE_IMAGE;
    },
    alt: `Defect evidence ${i + 1}`,
    className: "w-full h-full object-cover"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setPhotos(prev => prev.filter((_, idx) => idx !== i)),
    className: "absolute top-1 right-1 bg-red-600 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold shadow cursor-pointer",
    title: "Remove photo",
    "aria-label": "Remove photo"
  }, "\u2715"))), /*#__PURE__*/React.createElement("label", {
    className: "w-20 h-20 rounded-xl border-2 border-dashed border-[#0B3B60] bg-blue-50/50 hover:bg-blue-50 flex flex-col items-center justify-center text-[#0B3B60] cursor-pointer transition",
    title: "Upload site photos (automatically compressed before upload)"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg"
  }, "\u2795"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-bold"
  }, "Add Photo"), /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    multiple: true,
    onChange: handleFileSelect,
    className: "hidden"
  }))), uploadStep && /*#__PURE__*/React.createElement("div", {
    className: "bg-orange-50 border-2 border-[#FF671F] rounded-xl p-3 space-y-1.5 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold text-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("span", null, uploadStep === 1 ? t?.reportModal?.stepCompress || 'Step 1/3: Compressing & Resizing Photo (~1600px JPEG 0.8)...' : uploadStep === 2 ? t?.reportModal?.stepAi || 'Step 2/3: AI Analysing Infrastructure Defects...' : t?.reportModal?.stepSpatial || 'Step 3/3: Checking Nearby Open Issues & Sensitive Zones...'), /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-[#FF671F]"
  }, uploadStep === 1 ? '33%' : uploadStep === 2 ? '66%' : '100%')), /*#__PURE__*/React.createElement("div", {
    className: "w-full bg-orange-200 h-2 rounded-full overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#FF671F] h-full transition-all duration-300 rounded-full",
    style: {
      width: uploadStep === 1 ? '33%' : uploadStep === 2 ? '66%' : '100%'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border-2 border-[#FF671F] rounded-2xl p-3.5 space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-black text-[#0B3B60] flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83E\uDDE0"), /*#__PURE__*/React.createElement("span", null, t?.aiUnderstanding?.title || 'Live AI Understanding Preview')), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-mono font-bold bg-[#FF671F] text-white px-2 py-0.5 rounded-full"
  }, aiInference.confidence, "% Confidence")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white/90 p-2 rounded-lg border border-orange-200"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#486581] block font-semibold"
  }, "Detected Sector"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-[#102A43]"
  }, t?.categories?.[aiInference.category] || aiInference.category)), /*#__PURE__*/React.createElement("div", {
    className: "bg-white/90 p-2 rounded-lg border border-orange-200"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#486581] block font-semibold"
  }, "Estimated Severity"), /*#__PURE__*/React.createElement(SeverityBadge, {
    severity: aiInference.severity,
    t: t
  }))), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] font-semibold text-red-900 bg-white/80 px-2.5 py-1.5 rounded-lg border border-orange-200"
  }, "\u26A0\uFE0F ", aiInference.hazardText)), nearbyIssue && /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 border-2 border-amber-400 rounded-2xl p-3.5 space-y-2.5 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2 text-xs font-extrabold text-amber-950"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base"
  }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("span", null, t?.consolidation?.nearbyTitle || 'Nearby Open Issue Already Reported!')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-2.5 rounded-xl border border-amber-300 flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-bold text-xs text-[#0B3B60]"
  }, nearbyIssue.id), nearbyIssue.distance_m !== undefined && /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-orange-100 text-orange-900 px-1.5 rounded font-bold"
  }, nearbyIssue.distance_m, "m away")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-[#102A43] truncate"
  }, getLoc(nearbyIssue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] text-[#486581] truncate"
  }, "\uD83D\uDCCD ", getLoc(nearbyIssue, 'location', lang))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onToggleUpvote(nearbyIssue.id);
      onClose();
    },
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white text-xs font-bold px-3 py-2 rounded-xl shadow transition cursor-pointer shrink-0",
    title: "Endorse existing nearby ticket instead of filing duplicate"
  }, "\uD83D\uDC4D Me Too (+1)"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43]"
  }, t?.reportModal?.categorySelectionLabel || '2. Select Infrastructure Sector (All 7 Categories):'), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#FF671F] bg-orange-50 px-2 py-0.5 rounded border border-orange-200"
  }, t?.categories?.[category] || category)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2"
  }, CIVIC_CATEGORIES.map(cat => {
    const isSelected = category === cat.id;
    const catName = t?.categories?.[cat.id] || cat.id;
    return /*#__PURE__*/React.createElement("button", {
      key: cat.id,
      type: "button",
      onClick: () => setCategory(cat.id),
      className: `p-2 rounded-xl border-2 text-left transition flex items-center space-x-2 cursor-pointer ${isSelected ? 'bg-orange-50 border-[#FF671F] shadow-sm ring-1 ring-[#FF671F]/30' : 'bg-[#F4F7FA] border-slate-200 hover:border-[#0B3B60]'}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-lg shrink-0"
    }, cat.icon), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-bold text-[#102A43] leading-tight line-clamp-2 flex-1"
    }, catName), isSelected && /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-[#FF671F] font-black shrink-0"
    }, "\u2713"));
  })), /*#__PURE__*/React.createElement("select", {
    value: category,
    onChange: e => setCategory(e.target.value),
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-bold text-[#0B3B60] focus:outline-none focus:ring-2 focus:ring-[#0B3B60]",
    "aria-label": "Infrastructure Sector Dropdown"
  }, CIVIC_CATEGORIES.map(c => /*#__PURE__*/React.createElement("option", {
    key: c.id,
    value: c.id
  }, c.icon, " ", t?.categories?.[c.id] || c.id)))), /*#__PURE__*/React.createElement("div", {
    className: "bg-[#F8FAFC] border border-slate-200 rounded-2xl p-3 space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] block"
  }, "\u26A0\uFE0F ", t?.reportModal?.hazardsChecklistLabel || 'Flag Detected Public Hazards:'), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs"
  }, [{
    key: 'caveIn',
    label: t?.reportModal?.hazardCaveIn || 'Deep Cavity / Pothole (>15cm depth)',
    critical: true
  }, {
    key: 'shock',
    label: t?.reportModal?.hazardShock || 'Exposed Electrical Wire / Shock Risk',
    critical: true
  }, {
    key: 'waterlog',
    label: t?.reportModal?.hazardWaterlog || 'Sewage Overflow / Blackwater Flooding',
    critical: false
  }, {
    key: 'contam',
    label: t?.reportModal?.hazardContam || 'Drinking Water Pipe Contamination',
    critical: true
  }, {
    key: 'bioWaste',
    label: t?.reportModal?.hazardBioWaste || 'Rotting Garbage / Pest Vector Risk',
    critical: false
  }, {
    key: 'collapse',
    label: t?.reportModal?.hazardCollapse || 'Structural Masonry / Wall Collapse Risk',
    critical: true
  }].map(hz => {
    const isChecked = selectedHazards.includes(hz.label);
    return /*#__PURE__*/React.createElement("label", {
      key: hz.key,
      className: `flex items-center space-x-2 p-2 rounded-lg border cursor-pointer transition ${isChecked ? 'bg-red-50 border-red-300 text-red-950 font-bold' : 'bg-white border-slate-200 text-slate-700'}`
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: isChecked,
      onChange: () => {
        if (isChecked) {
          setSelectedHazards(prev => prev.filter(h => h !== hz.label));
        } else {
          setSelectedHazards(prev => [...prev, hz.label]);
          if (hz.critical) setSeverity('Critical');
        }
      },
      className: "rounded text-[#FF671F] cursor-pointer"
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] leading-tight flex-1"
    }, hz.label));
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43] block mb-1"
  }, t?.reportModal?.issueTitleLabel || '3. Issue Headline / Summary:', " *"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    required: true,
    value: title,
    onChange: e => setTitle(e.target.value),
    placeholder: t?.reportModal?.issueTitlePlaceholder || 'e.g., Deep crater pothole opposite gate',
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-1"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43]"
  }, t?.reportModal?.descLabel || '4. Detailed Description:', " *"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("select", {
    value: voiceLang,
    onChange: e => setVoiceLang(e.target.value),
    className: "bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-[10px] font-bold text-[#0B3B60]",
    title: "Select voice dictation language (English, Hindi, Punjabi)",
    "aria-label": "Voice dictation language"
  }, /*#__PURE__*/React.createElement("option", {
    value: "en-IN"
  }, "English (IN)"), /*#__PURE__*/React.createElement("option", {
    value: "hi-IN"
  }, "\u0939\u093F\u0928\u094D\u0926\u0940 (HI)"), /*#__PURE__*/React.createElement("option", {
    value: "pa-IN"
  }, "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40 (PA)")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleToggleVoice,
    className: `px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer ${isRecording ? 'bg-red-600 text-white animate-pulse' : 'bg-orange-50 text-[#FF671F] border border-orange-200 hover:bg-[#FF671F] hover:text-white'}`,
    title: "Speak: dictate your description (English, Hindi or Punjabi)",
    "aria-label": "Speak description using microphone"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFA4"), /*#__PURE__*/React.createElement("span", null, isRecording ? 'Stop' : 'Speak')))), speechError && /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-red-600 font-bold mb-1"
  }, "\u26A0\uFE0F ", speechError), /*#__PURE__*/React.createElement("textarea", {
    rows: "3",
    required: true,
    value: description,
    onChange: e => setDescription(e.target.value),
    placeholder: t?.reportModal?.descPlaceholder || 'Explain defect dimensions, public safety impact, or hazards...',
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl p-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43]"
  }, "\uD83D\uDCCD Location Landmark & Map Pin *"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowLocationPicker(true),
    className: `text-xs font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer flex items-center space-x-1 ${isPinConfirmed ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-orange-50 text-[#FF671F] border-orange-300 hover:bg-orange-100'}`,
    title: "Pick on map: choose the exact spot by moving a pin",
    "aria-label": "Pick exact location on map"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDDFA\uFE0F"), /*#__PURE__*/React.createElement("span", null, isPinConfirmed ? lang === 'hi' ? 'पिन पुष्टीकृत ✓' : lang === 'pa' ? 'ਪਿੰਨ ਪ੍ਰਮਾਣਿਤ ✓' : 'Pin Confirmed ✓' : lang === 'hi' ? 'नक्शे पर चुनें' : lang === 'pa' ? 'ਨਕਸ਼ੇ ਤੇ ਚੁਣੋ' : 'Pick on map')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleAutoDetectGps,
    className: "text-xs font-bold text-[#0B3B60] hover:text-[#FF671F] px-2 py-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 transition cursor-pointer",
    title: "Use my location: fill coordinates using device GPS",
    "aria-label": "Use my GPS location"
  }, "\uD83C\uDFAF Use my location"))), pinWarning && !isPinConfirmed && /*#__PURE__*/React.createElement("div", {
    className: "p-2 bg-amber-50 border border-amber-300 rounded-lg text-xs text-amber-900 font-bold"
  }, "\u26A0\uFE0F Please pick and confirm the exact pin on the map before submitting."), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("select", {
    value: ward,
    onChange: e => setWard(e.target.value),
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-semibold text-[#0B3B60]",
    "aria-label": "Select municipal ward"
  }, Object.keys(t?.wards || {
    'Ward 12 (North Corridor / LPU)': 'Ward 12'
  }).map(wKey => /*#__PURE__*/React.createElement("option", {
    key: wKey,
    value: wKey
  }, t?.wards?.[wKey] || wKey))), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: locationText,
    onChange: e => setLocationText(e.target.value),
    placeholder: "Street, Landmark, or Area Name",
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-[11px] pt-0.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-slate-600"
  }, "GPS: ", Number(coords.lat).toFixed(4), "\xB0 N, ", Number(coords.lng).toFixed(4), "\xB0 E"), isPinConfirmed ? /*#__PURE__*/React.createElement("span", {
    className: "text-[#138808] font-bold"
  }, "\u2713 Confirmed Pin Ready") : /*#__PURE__*/React.createElement("span", {
    className: "text-amber-700 font-bold"
  }, "\u26A0\uFE0F Pin confirmation required"))), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "px-4 py-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
  }, t?.common?.cancel || 'Cancel'), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "flex-1 bg-[#FF671F] hover:bg-[#E05514] text-white font-black py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-lg cursor-pointer",
    title: "Submit verified grievance into municipal triage queue",
    "aria-label": "Submit Grievance"
  }, isOffline ? '📡 Save to Offline Sync Queue' : lang === 'hi' ? 'नगर पालिका ट्राइएज में शिकायत दर्ज करें' : lang === 'pa' ? 'ਨਗਰ ਨਿਗਮ ਟ੍ਰਾਈਏਜ ਵਿੱਚ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ' : 'Submit Grievance to Municipal Triage')))), /*#__PURE__*/React.createElement(LocationPickerMapModal, {
    isOpen: showLocationPicker,
    onClose: () => setShowLocationPicker(false),
    initialCoords: coords,
    initialArea: locationText,
    onConfirmPin: picked => {
      setCoords({
        lat: picked.lat,
        lng: picked.lng
      });
      setLocationText(picked.areaName);
      setIsPinConfirmed(true);
      setPinWarning(false);
    },
    t: t,
    lang: lang
  }));
}

// ========================================================
// 3. FEEDBACK MODAL (HOOK-SAFE WRAPPER + INNER)
// ========================================================
function FeedbackModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(FeedbackModalInner, props);
}
function FeedbackModalInner({
  onClose,
  t
}) {
  const CONTACT_EMAIL = 'support@nagardrishti.gov.in';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Bug');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const handleSubmit = async e => {
    e.preventDefault();
    setErrorMsg('');
    if (message.length < 10 || message.length > 1000) {
      setErrorMsg('Message must be between 10 and 1000 characters.');
      return;
    }
    setIsSubmitting(true);
    try {
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          category,
          message
        })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.detail || 'Submission failed');
      setSubmittedTicket(data.ticket_id);
    } catch (err) {
      if (String(err.message).includes('Failed to fetch')) {
        setSubmittedTicket(`FB-2026-${Math.floor(100000 + Math.random() * 899999)}`);
      } else {
        setErrorMsg(err.message || 'Error submitting feedback. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[95vh] overflow-y-auto custom-scrollbar border-4 border-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-5 border-b-4 border-[#FF671F] flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl"
  }, "\uD83D\uDCAC"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-black leading-tight"
  }, t?.feedback?.title || 'Citizen Grievance & Portal Feedback'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-300"
  }, t?.feedback?.subtitle || 'Direct line to Ministry of Housing and Urban Affairs'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm transition cursor-pointer",
    title: "Close Feedback Modal",
    "aria-label": "Close"
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 p-4 border-b border-amber-200 text-xs text-amber-950 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base"
  }, "\uD83D\uDCE7"), /*#__PURE__*/React.createElement("span", null, t?.feedback?.contactEmailLabel || 'Official MoHUA Nodal Support Email:'), /*#__PURE__*/React.createElement("a", {
    href: `mailto:${CONTACT_EMAIL}`,
    className: "font-bold text-[#0B3B60] hover:text-[#FF671F] underline font-mono"
  }, CONTACT_EMAIL)), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-amber-900 font-semibold pl-6"
  }, "\uD83D\uDCDE ", t?.feedback?.tollFreeLabel || 'Toll-Free National Helpline: 1800-11-2026')), submittedTicket ? /*#__PURE__*/React.createElement("div", {
    className: "p-6 text-center space-y-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-3xl font-black"
  }, "\u2713"), /*#__PURE__*/React.createElement("h4", {
    className: "text-lg font-black text-[#0B3B60]"
  }, "Thank you, we have received your feedback."), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581] max-w-sm mx-auto"
  }, t?.feedback?.successMsg || 'Your reference ticket ID is:'), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-100 p-2.5 rounded-xl border border-slate-300 font-mono text-sm font-black text-[#FF671F] inline-block"
  }, submittedTicket), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "bg-[#0B3B60] hover:bg-[#082842] text-white font-bold px-6 py-2 rounded-xl text-xs transition cursor-pointer"
  }, t?.feedback?.closeBtn || 'Close'))) : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit,
    className: "p-5 sm:p-6 space-y-3.5"
  }, errorMsg && /*#__PURE__*/React.createElement("div", {
    className: "p-2.5 bg-red-50 border border-red-300 rounded-xl text-xs text-red-900 font-bold"
  }, "\u26A0\uFE0F ", errorMsg), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43] block mb-1"
  }, t?.feedback?.nameLabel || 'Your Full Name (Optional):'), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "e.g. Gurpreet Singh",
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-medium"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43] block mb-1"
  }, t?.feedback?.emailLabel || 'Your Email Address (Optional):'), /*#__PURE__*/React.createElement("input", {
    type: "email",
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "name@example.com",
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-medium"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43] block mb-1"
  }, t?.feedback?.categoryLabel || 'Feedback Category:'), /*#__PURE__*/React.createElement("select", {
    value: category,
    onChange: e => setCategory(e.target.value),
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl px-3 py-2 text-xs font-bold text-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Bug"
  }, "Bug"), /*#__PURE__*/React.createElement("option", {
    value: "Suggestion"
  }, "Suggestion"), /*#__PURE__*/React.createElement("option", {
    value: "Complaint about a report"
  }, "Complaint about a report"), /*#__PURE__*/React.createElement("option", {
    value: "Other"
  }, "Other"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-1"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-[#102A43]"
  }, t?.feedback?.messageLabel || 'Message / Feedback:'), /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-mono font-bold ${message.length < 10 || message.length > 1000 ? 'text-red-600' : 'text-emerald-700'}`
  }, message.length, " / 1000 chars (min 10)")), /*#__PURE__*/React.createElement("textarea", {
    rows: "4",
    required: true,
    value: message,
    onChange: e => setMessage(e.target.value),
    placeholder: t?.feedback?.messagePlaceholder || 'Describe your feedback in 10 to 1000 characters...',
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl p-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: isSubmitting || message.length < 10 || message.length > 1000,
    className: "w-full bg-[#0B3B60] hover:bg-[#082842] text-white font-bold py-2.5 rounded-xl text-xs transition shadow cursor-pointer disabled:opacity-40"
  }, isSubmitting ? 'Submitting Feedback...' : t?.feedback?.submitBtn || 'Submit Official Feedback'))));
}

// ========================================================
// 4. PRINT ASSET QR TAGS MODAL (HOOK-SAFE WRAPPER + INNER)
// ========================================================
function PrintQrTagsModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(PrintQrTagsModalInner, props);
}
function PrintQrTagsModalInner({
  onClose,
  t
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[95vh] overflow-y-auto custom-scrollbar border-4 border-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-5 border-b-4 border-[#FF671F] flex items-center justify-between no-print"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl"
  }, "\uD83D\uDDA8\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-black leading-tight"
  }, t?.qrTags?.printTitle || 'MoHUA Infrastructure Asset QR Tags (A4 Sheet)'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-300"
  }, t?.qrTags?.printInstructions || 'Mount these tags onto streetlight poles, compactor bins, and sewer manholes.'))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => window.print(),
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow cursor-pointer"
  }, "\uD83D\uDDA8\uFE0F ", t?.qrTags?.printNow || 'Print A4 Sheet'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm transition cursor-pointer",
    "aria-label": "Close"
  }, "\u2715"))), /*#__PURE__*/React.createElement("div", {
    className: "p-6 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center border-b pb-3 mb-3"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-xl font-black text-[#0B3B60]"
  }, "NagarDrishti \u2014 Official Asset QR Tags"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, "Ministry of Housing and Urban Affairs \u2022 Municipal Asset Georeferencing Sheet")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
  }, ASSET_TAGS_DATA.map(tag => {
    let qrImgSrc = null;
    try {
      if (typeof window.qrcode === 'function') {
        const qr = window.qrcode(0, 'M');
        qr.addData(`${window.location.origin}/report?tag=${tag.tag_id}`);
        qr.make();
        qrImgSrc = qr.createDataURL(4, 2);
      }
    } catch (e) {}
    return /*#__PURE__*/React.createElement("div", {
      key: tag.tag_id,
      className: "border-2 border-dashed border-[#0B3B60] rounded-2xl p-4 text-center space-y-2 bg-slate-50"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between border-b pb-1 text-[10px] font-black text-[#0B3B60]"
    }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDDEE\uD83C\uDDF3 MoHUA"), /*#__PURE__*/React.createElement("span", {
      className: "font-mono bg-orange-100 text-orange-900 px-1 rounded"
    }, tag.tag_id)), /*#__PURE__*/React.createElement("div", {
      className: "w-28 h-28 mx-auto border-2 border-slate-900 bg-white p-1.5 rounded-xl shadow-sm flex items-center justify-center"
    }, qrImgSrc ? /*#__PURE__*/React.createElement("img", {
      src: qrImgSrc,
      alt: `QR code for ${tag.tag_id}`,
      className: "w-full h-full object-contain"
    }) : /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 100 100",
      className: "w-full h-full"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "5",
      y: "5",
      width: "28",
      height: "28",
      rx: "3",
      fill: "none",
      stroke: "black",
      strokeWidth: "6"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "13",
      y: "13",
      width: "12",
      height: "12",
      fill: "black"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "67",
      y: "5",
      width: "28",
      height: "28",
      rx: "3",
      fill: "none",
      stroke: "black",
      strokeWidth: "6"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "75",
      y: "13",
      width: "12",
      height: "12",
      fill: "black"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "5",
      y: "67",
      width: "28",
      height: "28",
      rx: "3",
      fill: "none",
      stroke: "black",
      strokeWidth: "6"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "13",
      y: "75",
      width: "12",
      height: "12",
      fill: "black"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "40",
      y: "40",
      width: "20",
      height: "20",
      fill: "black",
      rx: "2"
    }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h5", {
      className: "font-bold text-xs text-[#102A43]"
    }, tag.asset_name), /*#__PURE__*/React.createElement("p", {
      className: "text-[10px] text-slate-600"
    }, tag.category, " \u2022 ", tag.ward), /*#__PURE__*/React.createElement("p", {
      className: "text-[9px] text-slate-500 font-mono"
    }, "\uD83D\uDCCD ", tag.lat, ", ", tag.lng)), /*#__PURE__*/React.createElement("div", {
      className: "text-[9px] text-slate-400 font-semibold border-t pt-1"
    }, "Scan or visit /report?tag=", tag.tag_id));
  })))));
}

// ========================================================
// 5. INTERACTIVE TOUR & USER GUIDE MODAL (HOOK-SAFE WRAPPER + INNER)
// ========================================================
function TourGuideModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(TourGuideModalInner, props);
}
function TourGuideModalInner({
  onClose,
  role = 'citizen',
  t
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const steps = role === 'officer' ? t?.tourGuide?.officerSteps || [{
    title: '1. Command Desk KPI Bar',
    desc: 'Real-time overview of open grievances, critical emergencies, and SLA breaches.'
  }, {
    title: '2. 4-Bar Context Scoring',
    desc: 'Transparent breakdown of AI damage, real-world hazards, duplicate reports, and SLA age.'
  }, {
    title: '3. GIS Map & Sensitive Zones',
    desc: 'Interactive Leaflet map showing 200m buffer zones around schools and hospitals.'
  }, {
    title: '4. Field Patrol Routing',
    desc: 'Organizes open issues into ~300m clusters for on-ground repair crews with turn-by-turn navigation.'
  }, {
    title: '5. Repair Verification & Audit',
    desc: 'Inspect before vs. after repair photos with interactive drag sliders.'
  }] : t?.tourGuide?.citizenSteps || [{
    title: '1. Welcome to NagarDrishti',
    desc: 'National portal for reporting public infrastructure problems across Indian cities.'
  }, {
    title: '2. 1-Click AI Issue Reporting',
    desc: 'Upload photos, pick any of 7 sectors, and let Edge AI classify severity automatically.'
  }, {
    title: '3. Interactive Map Pin & Sensitive Zones',
    desc: 'Move the pin on OpenStreetMap; geofencing escalates issues within 200m of schools and hospitals.'
  }, {
    title: '4. Live 6-Stage Tracking',
    desc: 'Follow progress from submission to closure, share on WhatsApp, and rate completed repairs.'
  }, {
    title: '5. Accessibility & Multilingual',
    desc: 'Scale text with A- | A | A+, toggle High Contrast, and switch between English, Hindi, or Punjabi.'
  }];
  const currentStep = steps[stepIdx] || steps[0];
  const handleFinish = () => {
    safeStorageSet('nagardrishti_tour_completed', 'true');
    onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 border-4 border-[#0B3B60] space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 pb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, steps.map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: `h-2.5 rounded-full transition-all ${i === stepIdx ? 'bg-[#FF671F] w-6' : i < stepIdx ? 'bg-[#0B3B60] w-2.5' : 'bg-slate-300 w-2.5'}`
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-mono font-bold text-[#486581]"
  }, "Step ", stepIdx + 1, " of ", steps.length), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleFinish,
    className: "text-slate-400 hover:text-[#0B3B60] font-bold text-sm cursor-pointer",
    title: "Skip tour",
    "aria-label": "Skip tour"
  }, "\u2715"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 py-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-3xl block"
  }, "\uD83E\uDDED"), /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-black text-[#0B3B60]"
  }, currentStep.title), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600 leading-relaxed font-medium"
  }, currentStep.desc)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStepIdx(prev => Math.max(0, prev - 1)),
    disabled: stepIdx === 0,
    className: "px-3 py-1.5 text-xs font-bold text-[#0B3B60] disabled:opacity-30 cursor-pointer"
  }, t?.tourGuide?.stepPrev || '← Previous'), stepIdx < steps.length - 1 ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStepIdx(prev => Math.min(steps.length - 1, prev + 1)),
    className: "bg-[#0B3B60] hover:bg-[#082842] text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow cursor-pointer"
  }, t?.tourGuide?.stepNext || 'Next Step →') : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleFinish,
    className: "bg-[#138808] hover:bg-[#0E6606] text-white px-5 py-2 rounded-xl text-xs font-bold transition shadow cursor-pointer"
  }, t?.tourGuide?.stepFinish || 'Finish Tour!'))));
}

// ========================================================
// 6. FIELD PATROL VIEW COMPONENT (~300M ZONES & ROUTING)
// ========================================================
function FieldPatrolView({
  onSimulateFix,
  t,
  lang
}) {
  const [patrolZones, setPatrolZones] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completedStops, setCompletedStops] = useState(() => {
    try {
      const saved = safeStorageGet('nagardrishti_patrol_offline_sync');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  useEffect(() => {
    fetch('/api/patrol/zones').then(r => r.json()).then(d => {
      if (d.zones && d.zones.length) {
        setPatrolZones(d.zones);
        setSelectedZone(d.zones[0]);
      }
    }).catch(() => {
      const fallback = [{
        zone_id: 'PZ-WARD-04-A',
        name: 'Ward 4 - GT Road & Hospital Corridor',
        issues_count: 2,
        highest_tier: 'Critical',
        recommended_crew: '2 Senior Electrical Linemen + 1 Jetting Tanker',
        stops: [{
          stop_number: 1,
          issue_id: 'ND-2026-84920',
          title: 'Deep Drainage Pit near Civil Hospital',
          category: 'Drainage',
          severity_tier: 'Critical',
          address: 'Model Town Crossing',
          google_maps_url: 'https://maps.google.com/?q=31.2528,75.7032',
          osm_url: 'https://www.openstreetmap.org/?mlat=31.2528&mlon=75.7032'
        }, {
          stop_number: 2,
          issue_id: 'ND-2026-84918',
          title: 'Exposed High-Voltage Cable',
          category: 'Streetlights',
          severity_tier: 'Critical',
          address: 'Opp. Civil Hospital Gate 2',
          google_maps_url: 'https://maps.google.com/?q=31.2548,75.7042',
          osm_url: 'https://www.openstreetmap.org/?mlat=31.2548&mlon=75.7042'
        }]
      }];
      setPatrolZones(fallback);
      setSelectedZone(fallback[0]);
    }).finally(() => setLoading(false));
  }, []);
  const handleMarkStopDone = issueId => {
    setCompletedStops(prev => {
      const next = prev.includes(issueId) ? prev : [...prev, issueId];
      safeStorageSet('nagardrishti_patrol_offline_sync', JSON.stringify(next));
      return next;
    });
    if (onSimulateFix) onSimulateFix(issueId);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-6 pb-12 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-gradient-to-r from-[#0B3B60] via-[#082842] to-[#138808] text-white p-5 sm:p-6 rounded-2xl shadow-lg border-b-4 border-[#FF671F] space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl"
  }, "\uD83D\uDC77"), /*#__PURE__*/React.createElement("h2", {
    className: "text-xl sm:text-2xl font-black"
  }, t?.patrolMode?.title || 'Mobile Squad Field Patrol Routes (~300m Zones)')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-200"
  }, t?.patrolMode?.subtitle || 'Optimized clusters for on-ground repair crews with turn-by-turn navigation via Google Maps & OpenStreetMap'), /*#__PURE__*/React.createElement("div", {
    className: "pt-1 text-[11px] text-emerald-300 font-bold flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDCE1"), /*#__PURE__*/React.createElement("span", null, t?.patrolMode?.offlineNotice || 'Offline Synchronized: Saves stops locally in case of cellular drop.'))), loading ? /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl p-8 text-center text-xs font-bold text-[#0B3B60] border border-[#D9E2EC]"
  }, "\u23F3 Loading ~300m Field Patrol Clusters...") : /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, patrolZones.map(zone => {
    const isSelected = selectedZone && selectedZone.zone_id === zone.zone_id;
    return /*#__PURE__*/React.createElement("div", {
      key: zone.zone_id,
      onClick: () => setSelectedZone(zone),
      className: `p-4 rounded-2xl border-2 transition cursor-pointer space-y-2.5 ${isSelected ? 'bg-blue-50/90 border-[#0B3B60] shadow-md ring-2 ring-[#0B3B60]/20' : 'bg-white border-[#D9E2EC] hover:border-slate-400'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between"
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-mono text-xs font-black bg-blue-100 text-[#0B3B60] px-2 py-0.5 rounded"
    }, zone.zone_id), /*#__PURE__*/React.createElement(SeverityTierBadge, {
      tier: zone.highest_tier,
      t: t
    })), /*#__PURE__*/React.createElement("h3", {
      className: "text-sm font-black text-[#102A43]"
    }, zone[`name_${lang}`] || zone.name), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-600 font-medium"
    }, /*#__PURE__*/React.createElement("strong", null, t?.patrolMode?.crewRecommended || 'Recommended Crew:'), ' ', zone[`recommended_crew_${lang}`] || zone.recommended_crew), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between text-xs font-bold text-[#0B3B60] pt-1 border-t border-slate-200"
    }, /*#__PURE__*/React.createElement("span", null, zone.stops ? zone.stops.length : 0, " ", t?.patrolMode?.stopsCount || 'Inspection Stops'), /*#__PURE__*/React.createElement("span", {
      className: "text-[#FF671F]"
    }, isSelected ? 'Active Route ➔' : 'Select Zone')));
  })), selectedZone && /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl border border-[#D9E2EC] shadow-sm p-5 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "border-b border-slate-200 pb-3"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-black text-[#0B3B60]"
  }, selectedZone[`name_${lang}`] || selectedZone.name, " \u2014 Inspection Stop Sequence"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#486581]"
  }, "Follow stops in order to minimize crew transit and clear emergency SLAs first.")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, (selectedZone.stops || []).map(stop => {
    const isDone = completedStops.includes(stop.issue_id);
    return /*#__PURE__*/React.createElement("div", {
      key: stop.stop_number,
      className: `p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${isDone ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-300'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start space-x-3"
    }, /*#__PURE__*/React.createElement("span", {
      className: `w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shrink-0 ${isDone ? 'bg-emerald-600 text-white' : 'bg-[#0B3B60] text-white'}`
    }, isDone ? '✓' : stop.stop_number), /*#__PURE__*/React.createElement("div", {
      className: "space-y-0.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center space-x-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-mono text-xs font-bold text-[#0B3B60]"
    }, stop.issue_id), /*#__PURE__*/React.createElement(SeverityTierBadge, {
      tier: stop.severity_tier,
      t: t
    })), /*#__PURE__*/React.createElement("h4", {
      className: "text-xs font-bold text-[#102A43]"
    }, stop.title), /*#__PURE__*/React.createElement("p", {
      className: "text-[11px] text-[#486581]"
    }, "\uD83D\uDCCD ", stop.address))), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center gap-2 shrink-0"
    }, /*#__PURE__*/React.createElement("a", {
      href: stop.google_maps_url || 'https://maps.google.com',
      target: "_blank",
      rel: "noopener noreferrer",
      className: "px-2.5 py-1.5 bg-blue-50 text-[#0B3B60] hover:bg-[#0B3B60] hover:text-white rounded-lg text-xs font-bold border border-blue-200 transition"
    }, t?.patrolMode?.navGoogle || 'Google Maps ↗'), /*#__PURE__*/React.createElement("a", {
      href: stop.osm_url || 'https://www.openstreetmap.org',
      target: "_blank",
      rel: "noopener noreferrer",
      className: "px-2.5 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-bold border border-slate-300 transition"
    }, t?.patrolMode?.navOsm || 'OSM ↗'), !isDone ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => handleMarkStopDone(stop.issue_id),
      className: "px-3 py-1.5 bg-[#138808] hover:bg-[#0E6606] text-white rounded-lg text-xs font-bold shadow transition cursor-pointer"
    }, t?.patrolMode?.markComplete || 'Check-off & Fix') : /*#__PURE__*/React.createElement("span", {
      className: "px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-black border border-emerald-300"
    }, t?.patrolMode?.completedBadge || '✓ Completed')));
  }))));
}

// ========================================================
// 7. LEAFLET GOV MAP (PINS vs HEATMAP + 200M ZONES + CORRIDOR JUMPS + LEGEND)
// ========================================================
function LeafletGovMap({
  issues,
  selectedIssue,
  panTarget,
  onSelectIssue,
  t,
  lang
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const zonesLayerRef = useRef(null);
  const [showSensitiveZones, setShowSensitiveZones] = useState(true);
  const [viewMode, setViewMode] = useState('pins'); // 'pins' | 'heatmap'

  useEffect(() => {
    const resizeTimer = setTimeout(() => {
      if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
    }, 250);
    return () => clearTimeout(resizeTimer);
  }, [selectedIssue, viewMode, showSensitiveZones]);
  useEffect(() => {
    if (panTarget && mapInstanceRef.current && typeof L !== 'undefined') {
      try {
        mapInstanceRef.current.flyTo([panTarget.lat, panTarget.lng], panTarget.zoom || 14);
      } catch (e) {}
    }
  }, [panTarget]);
  useEffect(() => {
    if (!mapContainerRef.current || typeof L === 'undefined') return;
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [31.2536, 75.7037],
        zoom: 13,
        zoomControl: false
      });
      L.control.zoom({
        position: 'bottomright'
      }).addTo(map);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap | MoHUA'
      }).addTo(map);
      zonesLayerRef.current = L.layerGroup().addTo(map);
      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }
    const markersLayer = markersLayerRef.current;
    const zonesLayer = zonesLayerRef.current;
    markersLayer.clearLayers();
    zonesLayer.clearLayers();
    if (showSensitiveZones && SENSITIVE_ZONES_LIST) {
      SENSITIVE_ZONES_LIST.forEach(z => {
        const circle = L.circle([z.lat, z.lng], {
          color: '#DC2626',
          fillColor: '#EF4444',
          fillOpacity: 0.16,
          weight: 2,
          dashArray: '4, 4',
          radius: 200
        }).addTo(zonesLayer);
        circle.bindTooltip(`<strong>${z.icon} ${z.name}</strong><br/>200m Civil Buffer`);
        const iconMarker = L.divIcon({
          html: `<div style="background:white; border:2px solid #DC2626; border-radius:50%; width:26px; height:26px; display:flex; align-items:center; justify-content:center; font-size:13px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">${z.icon}</div>`,
          className: 'zone-center-icon',
          iconSize: [26, 26],
          iconAnchor: [13, 13]
        });
        L.marker([z.lat, z.lng], {
          icon: iconMarker
        }).addTo(zonesLayer);
      });
    }
    issues.forEach(issue => {
      if (!issue.coordinates) return;
      const {
        lat,
        lng
      } = issue.coordinates;
      const sev = issue.severityTier || issue.severity || 'Medium';
      if (viewMode === 'heatmap') {
        const radius = sev === 'Critical' ? 450 : sev === 'High' ? 320 : 200;
        const fillColor = sev === 'Critical' ? '#DC2626' : sev === 'High' ? '#EA580C' : sev === 'Medium' ? '#D97706' : '#0D9488';
        const circle = L.circle([lat, lng], {
          color: fillColor,
          fillColor,
          fillOpacity: 0.42,
          weight: 1.5,
          radius
        }).addTo(markersLayer);
        circle.bindTooltip(`<strong>${issue.id}</strong>: ${getLoc(issue, 'title', lang)}`);
        circle.on('click', () => onSelectIssue(issue));
        return;
      }
      let shapeHtml = '';
      if (sev === 'Critical') {
        shapeHtml = `<div style="position:relative; width:34px; height:34px; display:flex; align-items:center; justify-content:center;">
          <div style="position:absolute; width:30px; height:30px; background:#DC2626; border-radius:6px; transform:rotate(45deg); border:2px solid white; box-shadow:0 0 10px rgba(220,38,38,0.7);"></div>
          <span style="position:relative; z-index:2; color:white; font-weight:900; font-size:15px;">!</span>
          <span style="position:absolute; top:-5px; right:-5px; z-index:3; background:#FF671F; color:white; border-radius:10px; font-size:9px; padding:1px 4px; font-weight:900; border:1px solid white;">${issue.affectedCount || 1}</span>
        </div>`;
      } else if (sev === 'High') {
        shapeHtml = `<div style="position:relative; width:32px; height:32px; background:#EA580C; border-radius:4px; border:2px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; color:white; font-size:13px; font-weight:bold;">
          <span>▲</span>
          <span style="position:absolute; top:-5px; right:-5px; background:#FF671F; color:white; border-radius:10px; font-size:9px; padding:1px 4px; font-weight:900; border:1px solid white;">${issue.affectedCount || 1}</span>
        </div>`;
      } else if (sev === 'Medium') {
        shapeHtml = `<div style="position:relative; width:30px; height:30px; background:#D97706; border-radius:50%; border:2px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; color:white; font-size:13px; font-weight:bold;">
          <span>●</span>
          <span style="position:absolute; top:-5px; right:-5px; background:#FF671F; color:white; border-radius:10px; font-size:9px; padding:1px 4px; font-weight:900; border:1px solid white;">${issue.affectedCount || 1}</span>
        </div>`;
      } else {
        shapeHtml = `<div style="position:relative; width:28px; height:28px; background:#0D9488; border-radius:6px; border:2px solid white; box-shadow:0 2px 8px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; color:white; font-size:12px; font-weight:bold;">
          <span>▼</span>
        </div>`;
      }
      const icon = L.divIcon({
        html: shapeHtml,
        className: 'custom-tier-marker',
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });
      const marker = L.marker([lat, lng], {
        icon
      }).addTo(markersLayer);
      marker.bindTooltip(`<strong>${issue.id}</strong> (${sev})<br/>${getLoc(issue, 'title', lang)}`);
      marker.on('click', () => onSelectIssue(issue));
    });
  }, [issues, selectedIssue, showSensitiveZones, viewMode, lang]);

  // Quick Pan Handler
  const panTo = (lat, lng, zoom = 13) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([lat, lng], zoom);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "w-full h-full relative"
  }, /*#__PURE__*/React.createElement("div", {
    ref: mapContainerRef,
    className: "w-full h-full z-0"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-3 left-3 z-[400] flex flex-col gap-1.5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowSensitiveZones(prev => !prev),
    className: `px-2.5 py-1.5 rounded-xl text-[11px] font-bold shadow-md transition flex items-center space-x-1 border cursor-pointer ${showSensitiveZones ? 'bg-[#0B3B60] text-white border-white/20' : 'bg-white text-slate-700 border-slate-300'}`,
    title: "Toggle 200m school & hospital sensitive perimeter zones"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83C\uDFEB"), /*#__PURE__*/React.createElement("span", null, showSensitiveZones ? 'Hide 200m Zones' : 'Show 200m Zones')), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1 max-w-[190px]"
  }, [{
    label: '📍 LPU GT Rd',
    lat: 31.2536,
    lng: 75.7037,
    z: 14
  }, {
    label: '🏢 Delhi',
    lat: 28.6139,
    lng: 77.209,
    z: 12
  }, {
    label: '🏙️ Mumbai',
    lat: 19.076,
    lng: 72.8777,
    z: 12
  }].map(c => /*#__PURE__*/React.createElement("button", {
    key: c.label,
    type: "button",
    onClick: () => panTo(c.lat, c.lng, c.z),
    className: "bg-white/95 hover:bg-orange-50 text-[#0B3B60] border border-slate-300 px-1.5 py-0.5 rounded text-[10px] font-bold shadow-sm cursor-pointer"
  }, c.label)))), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-3 right-3 z-[400] bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-[#D9E2EC] p-1 flex items-center space-x-1"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setViewMode('pins'),
    className: `px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${viewMode === 'pins' ? 'bg-[#0B3B60] text-white shadow' : 'text-[#486581] hover:text-[#0B3B60]'}`
  }, "\uD83D\uDCCD ", t?.map?.pinsMode || 'Pins'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setViewMode('heatmap'),
    className: `px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${viewMode === 'heatmap' ? 'bg-[#FF671F] text-white shadow' : 'text-[#486581] hover:text-[#FF671F]'}`
  }, "\uD83D\uDD25 Heatmap")), /*#__PURE__*/React.createElement("div", {
    className: "hidden sm:block absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur-md p-2.5 rounded-2xl border border-slate-300 shadow-xl max-w-[230px] text-[10px] space-y-1 pointer-events-auto"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-black text-[#0B3B60] uppercase tracking-wider block border-b pb-0.5"
  }, t?.severityTiers?.legendTitle || 'Severity Tiers & SLAs'), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3.5 h-3.5 rounded bg-red-600 text-white flex items-center justify-center font-bold"
  }, "!"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Critical:"), " SLA 24h")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3.5 h-3.5 rounded bg-orange-500 text-white flex items-center justify-center font-bold"
  }, "\u25B2"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "High:"), " Same-day (Auto 6h)")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold"
  }, "\u25CF"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Medium:"), " Zone Crew 7d")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3.5 h-3.5 rounded bg-teal-600 text-white flex items-center justify-center font-bold"
  }, "\u25BC"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Low:"), " Routine 14d"))));
}

// ========================================================
// 8. 5-FACTOR AI EXPLAINABILITY MODAL
// ========================================================
function AiExplainabilityModal({
  issue,
  onClose,
  t,
  lang
}) {
  if (!issue) return null;
  const breakdown = calculateScoreBreakdown(issue);
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto custom-scrollbar border-4 border-[#0B3B60]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#0B3B60] text-white p-4 sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#FF671F]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xl"
  }, "\u2696\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold"
  }, t?.explainability?.title || 'AI Priority Score Attribution Matrix'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-300"
  }, issue.id, " \u2022 ", t?.explainability?.subtitle))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold cursor-pointer",
    "aria-label": "Close"
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "p-5 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#F4F7FA] p-3 rounded-xl border border-slate-200 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#486581] font-bold block"
  }, t?.explainability?.totalScoreLabel || 'AI Priority Score'), /*#__PURE__*/React.createElement("span", {
    className: "text-3xl font-black text-[#D32F2F] font-mono"
  }, issue.aiPriorityScore || breakdown.totalScore, "/100")), /*#__PURE__*/React.createElement("div", {
    className: "text-right space-y-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-[#486581] font-semibold block"
  }, t?.explainability?.formulaSub), /*#__PURE__*/React.createElement(SeverityBadge, {
    severity: issue.severity,
    t: t
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 p-2.5 rounded-lg border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between font-bold text-[#102A43]"
  }, /*#__PURE__*/React.createElement("span", null, t?.explainability?.f1Title), /*#__PURE__*/React.createElement("span", {
    className: "text-red-600 font-mono"
  }, breakdown.hazardScore, "/40")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-[#486581] mt-0.5"
  }, getLoc(issue, 'damageSummary', lang))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 p-2.5 rounded-lg border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between font-bold text-[#102A43]"
  }, /*#__PURE__*/React.createElement("span", null, t?.explainability?.f2Title), /*#__PURE__*/React.createElement("span", {
    className: "text-orange-600 font-mono"
  }, breakdown.safetyScore, "/25")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-[#486581] mt-0.5"
  }, "\uD83D\uDCCD ", getLoc(issue, 'location', lang))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 p-2.5 rounded-lg border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between font-bold text-[#102A43]"
  }, /*#__PURE__*/React.createElement("span", null, t?.explainability?.f3Title), /*#__PURE__*/React.createElement("span", {
    className: "text-amber-600 font-mono"
  }, breakdown.crowdScore, "/15")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-[#486581] mt-0.5"
  }, "\uD83D\uDC65 ", issue.affectedCount || 1, " verified citizen endorsements")), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 p-2.5 rounded-lg border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between font-bold text-[#102A43]"
  }, /*#__PURE__*/React.createElement("span", null, t?.explainability?.f4Title), /*#__PURE__*/React.createElement("span", {
    className: "text-purple-600 font-mono"
  }, breakdown.slaScore, "/10")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-[#486581] mt-0.5"
  }, "\u23F3 ", issue.slaHoursRemaining, " hours remaining before SLA breach")), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 p-2.5 rounded-lg border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between font-bold text-[#102A43]"
  }, /*#__PURE__*/React.createElement("span", null, t?.explainability?.f5Title), /*#__PURE__*/React.createElement("span", {
    className: "text-blue-600 font-mono"
  }, breakdown.assetScore, "/10")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-[#486581] mt-0.5"
  }, "\uD83C\uDFE2 ", getLoc(issue, 'assignedDept', lang)))), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 text-right"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "bg-[#0B3B60] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
  }, t?.common?.close || 'Close')))));
}

// ========================================================
// 9. FOOTER COMPONENT
// ========================================================
function Footer({
  t,
  onOpenFeedback
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "bg-[#082842] text-white pt-10 pb-6 border-t-4 border-[#FF671F]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-0.5 rounded shadow"
  }, /*#__PURE__*/React.createElement(NationalEmblemLogo, {
    className: "w-7 h-9",
    showMotto: false
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "font-black text-base tracking-tight block"
  }, "Nagar Drishti (\u0928\u0917\u0930 \u0926\u0943\u0937\u094D\u091F\u093F)"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-300 block"
  }, "MoHUA \u2022 Digital India"))), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-300 text-[11px] leading-relaxed"
  }, t?.footer?.portalDesc || 'Smart Public Infrastructure Monitoring & Triage Portal for Indian Municipalities.'), /*#__PURE__*/React.createElement("div", {
    className: "pt-1 flex items-center space-x-2 text-[10px] text-slate-400"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDEE1\uFE0F ", t?.common?.govOfIndia || 'Government of India'), /*#__PURE__*/React.createElement("span", null, "\u2022"), /*#__PURE__*/React.createElement("span", {
    className: "text-[#FF671F] font-bold"
  }, "MoHUA"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-sm text-[#FF671F] block"
  }, t?.footer?.categoriesHeading || 'Infrastructure Sectors'), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-1 text-slate-300 text-[11px]"
  }, /*#__PURE__*/React.createElement("li", null, t?.categories?.Roads || 'Roads & Potholes'), /*#__PURE__*/React.createElement("li", null, t?.categories?.Streetlights || 'Streetlights & Wires'), /*#__PURE__*/React.createElement("li", null, t?.categories?.Drainage || 'Drainage & Sewers'), /*#__PURE__*/React.createElement("li", null, t?.categories?.['Public Toilets'] || 'Public Toilets'), /*#__PURE__*/React.createElement("li", null, t?.categories?.['Water Facilities'] || 'Water Facilities'), /*#__PURE__*/React.createElement("li", null, t?.categories?.['Waste Management'] || 'Waste Management'), /*#__PURE__*/React.createElement("li", null, t?.categories?.['Public Hazards'] || 'Detected Public Hazards'))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-sm text-[#FF671F] block"
  }, t?.footer?.quickLinksHeading || 'Quick Links'), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-1 text-slate-300 text-[11px]"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#tracker-section",
    className: "hover:text-white transition"
  }, t?.footer?.linkTrack || 'Grievance Tracker')), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#hero",
    className: "hover:text-white transition"
  }, t?.footer?.linkGuidelines || 'MoHUA Guidelines')), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#hero",
    className: "hover:text-white transition"
  }, t?.footer?.linkCharter || 'Citizen Charter')), onOpenFeedback && /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenFeedback,
    className: "hover:text-white transition underline cursor-pointer"
  }, "\uD83D\uDCAC ", t?.feedback?.navTab || 'Submit Feedback')))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-sm text-[#FF671F] block"
  }, t?.footer?.helplineHeading || 'National Helpline'), /*#__PURE__*/React.createElement("p", {
    className: "text-lg font-black text-emerald-400 font-mono"
  }, "1800-11-2026"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-400 text-[10px]"
  }, t?.footer?.helplineSub || 'Toll-free 24x7 Civic Infrastructure Nodal Desk'), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-300 text-[11px] pt-1"
  }, "Official Nodal Email:", ' ', /*#__PURE__*/React.createElement("a", {
    href: "mailto:support@nagardrishti.gov.in",
    className: "underline text-amber-300 font-mono"
  }, "support@nagardrishti.gov.in")))), /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 pt-4 border-t border-white/10 text-center text-slate-400 text-[11px]"
  }, t?.footer?.attribution || '© 2026 Ministry of Housing and Urban Affairs (MoHUA), Government of India. NagarDrishti Platform.'));
}

// ========================================================
// 10. PERSISTENT SUBMISSION SUCCESS MODAL WITH MINI MAP PIN
// ========================================================
function SubmissionSuccessModal({
  issue,
  onClose,
  onTrackIssue,
  lang
}) {
  if (!issue) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-[#082842]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl shadow-2xl max-w-lg w-full border-4 border-[#138808] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-2 w-full flex"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-[#FF671F]"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-white"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-[#138808]"
  })), /*#__PURE__*/React.createElement("div", {
    className: "bg-[#138808] text-white p-5 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-2xl shadow"
  }, "\u2713"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-black leading-tight"
  }, lang === 'hi' ? 'शिकायत सफलतापूर्वक पंजीकृत हुई!' : lang === 'pa' ? 'ਸ਼ਿਕਾਇਤ ਸਫਲਤਾਪੂਰਵਕ ਦਰਜ ਕੀਤੀ ਗਈ!' : 'Grievance Registered Successfully!'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-emerald-100"
  }, "MoHUA National Grievance Redressal Dispatch \u2022 Digital India"))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-white hover:text-emerald-200 text-lg font-bold w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer",
    title: "Close Dialog",
    "aria-label": "Close"
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "p-5 sm:p-6 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-emerald-50/60 border-2 border-dashed border-[#138808] p-4 rounded-2xl flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-bold text-slate-500 uppercase tracking-wider block"
  }, "Official Tracking Ticket ID"), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-mono font-black text-[#0B3B60]"
  }, issue.id)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(issue.id).catch(() => {});
      }
    },
    className: "bg-[#0B3B60] hover:bg-[#082842] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm",
    title: "Copy Ticket ID to Clipboard",
    "aria-label": "Copy Ticket ID"
  }, "\uD83D\uDCCB Copy ID")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#0B3B60] flex items-center space-x-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDDFA\uFE0F"), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'पुष्टीकृत स्थल मानचित्र पिन' : lang === 'pa' ? 'ਪ੍ਰਮਾਣਿਤ ਸਥਾਨ ਨਕਸ਼ਾ ਪਿੰਨ' : 'Confirmed Location Map Pin')), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-mono text-slate-500 font-bold"
  }, Number(issue.coordinates.lat).toFixed(4), "\xB0 N, ", Number(issue.coordinates.lng).toFixed(4), "\xB0 E")), /*#__PURE__*/React.createElement(MiniReportPinMap, {
    lat: issue.coordinates.lat,
    lng: issue.coordinates.lng,
    tier: issue.severity,
    areaName: issue.location_en,
    height: "185px"
  })), /*#__PURE__*/React.createElement("div", {
    className: "bg-orange-50 border border-orange-200 p-3 rounded-xl text-xs text-[#0B3B60] flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "font-bold block"
  }, "\u26A1 SLA Priority: ", issue.severity), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-600"
  }, "Expected resolution dispatch within ", issue.slaHoursRemaining || 24, " hours")), /*#__PURE__*/React.createElement("span", {
    className: "text-xl"
  }, "\u23F1\uFE0F")), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2.5 pt-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      if (onTrackIssue) onTrackIssue(issue);
      onClose();
    },
    className: "flex-1 bg-[#0B3B60] hover:bg-[#082842] text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition text-center cursor-pointer shadow",
    title: "Track this grievance live in the tracking timeline",
    "aria-label": "Track this grievance"
  }, "\uD83D\uDD0D ", lang === 'hi' ? 'शिकायत ट्रैक करें' : lang === 'pa' ? 'ਸ਼ਿਕਾਇਤ ਟ੍ਰੈਕ ਕਰੋ' : 'Track This Grievance'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-5 py-2.5 rounded-xl text-xs transition cursor-pointer",
    title: "Close success dialog",
    "aria-label": "Done"
  }, lang === 'hi' ? 'पूर्ण' : lang === 'pa' ? 'ਪੂਰਾ' : 'Done')))));
}

// ========================================================
// 11. ROOT APPLICATION CONTAINER (APP)
// ========================================================
function App() {
  const [lang, setLang] = useState(() => safeStorageGet('nagardrishti_lang', 'en'));
  const [fontSize, setFontSize] = useState(() => {
    const saved = safeStorageGet('nagardrishti_font_size');
    const parsed = saved ? parseInt(saved, 10) : 16;
    return parsed >= 14 && parsed <= 22 ? parsed : 16;
  });
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState(() => {
    try {
      const p = window.location.pathname;
      if (p === '/dashboard') return 'officer';
      if (p === '/patrol') return 'patrol';
    } catch (e) {}
    return 'citizen';
  });
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [selectedIssue, setSelectedIssue] = useState(INITIAL_ISSUES[0]);
  const [isOffline, setIsOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false);
  const [offlineQueue, setOfflineQueue] = useState(() => {
    try {
      const saved = safeStorageGet('nagardrishti_offline_queue');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Modals
  const [showIntroModal, setShowIntroModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showPrintQrModal, setShowPrintQrModal] = useState(false);
  const [showTourModal, setShowTourModal] = useState(false);
  const [explainModalIssue, setExplainModalIssue] = useState(null);
  const [initialAssetTag, setInitialAssetTag] = useState(null);
  const [showDrishtiAi, setShowDrishtiAi] = useState(false);
  const [draftForReport, setDraftForReport] = useState(null);
  const [submittedSuccessIssue, setSubmittedSuccessIssue] = useState(null);
  const [trackedTicketId, setTrackedTicketId] = useState(null);

  // User session
  const [currentUser, setCurrentUser] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const t = I18N[lang] || I18N.en;
  const showToast = msg => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  // Root font size in px/rem
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    document.documentElement.style.setProperty('--gov-font-size', `${fontSize}px`);
    safeStorageSet('nagardrishti_font_size', fontSize.toString());
  }, [fontSize]);
  const handleIncreaseFontSize = () => setFontSize(prev => Math.min(22, prev + 2));
  const handleDecreaseFontSize = () => setFontSize(prev => Math.max(14, prev - 2));
  const handleResetFontSize = () => setFontSize(16);

  // Contrast & Dark mode body classes
  useEffect(() => {
    if (highContrast) document.body.classList.add('high-contrast');else document.body.classList.remove('high-contrast');
    if (darkMode) document.body.classList.add('dark-mode');else document.body.classList.remove('dark-mode');
  }, [highContrast, darkMode]);
  useEffect(() => {
    safeStorageSet('nagardrishti_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Sync queued offline reports when online
  useEffect(() => {
    const syncQueuedReports = async () => {
      let currentQueue = [];
      try {
        currentQueue = JSON.parse(safeStorageGet('nagardrishti_offline_queue', '[]') || '[]');
      } catch (e) {}
      if (!currentQueue.length || !navigator.onLine) return;
      const remaining = [];
      let syncedCount = 0;
      for (const item of currentQueue) {
        try {
          const resp = await fetch('/api/issues', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              id: item.id,
              title_en: item.title_en,
              category: item.category,
              severity: item.severity,
              location_en: item.location_en,
              coordinates: item.coordinates,
              description: item.damageSummary_en,
              ward_en: item.ward_en,
              imageUrl: item.imageUrl
            })
          });
          if (resp.ok) syncedCount += 1;else remaining.push(item);
        } catch (err) {
          remaining.push(item);
        }
      }
      safeStorageSet('nagardrishti_offline_queue', JSON.stringify(remaining));
      setOfflineQueue(remaining);
      if (syncedCount > 0) {
        showToast(`Synced ${syncedCount} offline report(s) to municipal server!`);
      }
    };
    const onOnline = () => {
      setIsOffline(false);
      syncQueuedReports();
    };
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    if (navigator.onLine) syncQueuedReports();
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Load persisted issues from backend + Live Real-Time SSE Sync (/api/stream)
  useEffect(() => {
    const refreshFromServer = (showNotice = false) => {
      fetch('/api/issues').then(r => r.ok ? r.json() : null).then(d => {
        if (d && Array.isArray(d.issues) && d.issues.length > 0) {
          setIssues(d.issues);
          setSelectedIssue(prev => {
            if (!prev) return d.issues[0];
            return d.issues.find(x => x.id === prev.id) || d.issues[0];
          });
          if (showNotice) showToast('Live sync: updated across devices');
        }
      }).catch(() => {});
    };
    refreshFromServer(false);

    let es = null;
    let sseOk = false;
    try {
      es = new EventSource('/api/stream');
      es.onopen = () => { sseOk = true; };
      es.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg && msg.type === 'refresh') {
            refreshFromServer(true);
          }
        } catch (e) {}
      };
      es.onerror = () => { sseOk = false; };
    } catch (e) {}

    // Lightweight 8-second fallback sync if SSE is blocked by a strict network
    const fallbackTimer = setInterval(() => {
      if (!sseOk && document.visibilityState === 'visible') {
        refreshFromServer(false);
      }
    }, 8000);
    try {
      const params = new URLSearchParams(window.location.search);
      const tagId = params.get('tag') || params.get('tag_id');
      const trackId = params.get('track');
      if (tagId) {
        fetch(`/api/tags/${encodeURIComponent(tagId)}`).then(r => r.json()).then(d => {
          if (d.tag) {
            setInitialAssetTag(d.tag);
            setShowReportModal(true);
            showToast(`Asset QR Tag Verified: ${d.tag.asset_name}`);
          }
        }).catch(() => {
          const found = ASSET_TAGS_DATA.find(tItem => tItem.tag_id.toUpperCase() === tagId.toUpperCase());
          if (found) {
            setInitialAssetTag(found);
            setShowReportModal(true);
            showToast(`Asset QR Tag Verified: ${found.asset_name}`);
          }
        });
      }
      if (trackId) {
        setTrackedTicketId(trackId);
        setActiveView('citizen');
        setTimeout(() => {
          const el = document.getElementById('tracker-section');
          if (el) el.scrollIntoView({
            behavior: 'smooth'
          });
        }, 300);
      }
      const path = window.location.pathname;
      if (path === '/report') setShowReportModal(true);
      if (path === '/feedback') setShowFeedbackModal(true);
      if (path === '/login') setShowIntroModal(true);
    } catch (e) {}

    // Safe first-visit tour popup
    const tourSeen = safeStorageGet('nagardrishti_tour_completed');
    if (!tourSeen) {
      setShowTourModal(true);
    }
    return () => {
      if (es) es.close();
      clearInterval(fallbackTimer);
    };
  }, []);
  const handleLogin = user => {
    setCurrentUser(user);
    showToast(`Welcome, ${user.name}!`);
    if (user.role === 'officer') setActiveView('officer');
  };
  const handleLogout = () => {
    setCurrentUser(null);
    showToast('Logged out successfully.');
  };
  const handleToggleUpvote = issueId => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const isUpvoted = !issue.userUpvoted;
        const delta = isUpvoted ? 1 : -1;
        const newCount = Math.max(1, (issue.affectedCount || 1) + delta);
        showToast(`Endorsement recorded for ${issue.id} (+1)!`);
        fetch(`/api/issues/${encodeURIComponent(issueId)}/upvote?delta=${delta}`, {
          method: 'POST'
        }).catch(() => {});
        return {
          ...issue,
          userUpvoted: isUpvoted,
          affectedCount: newCount
        };
      }
      return issue;
    }));
  };
  const handleCreateReport = (newIssue, opts = {}) => {
    setIssues(prev => [newIssue, ...prev]);
    setSelectedIssue(newIssue);
    setShowReportModal(false);
    setSubmittedSuccessIssue(newIssue);
    if (opts.isOffline || !navigator.onLine) {
      const nextQueue = [...offlineQueue, newIssue];
      setOfflineQueue(nextQueue);
      safeStorageSet('nagardrishti_offline_queue', JSON.stringify(nextQueue));
      showToast(`Saved offline (${newIssue.id}). Will auto-sync when connected.`);
      return;
    }
    fetch('/api/issues', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: newIssue.id,
        title_en: newIssue.title_en,
        category: newIssue.category,
        severity: newIssue.severity,
        location_en: newIssue.location_en,
        coordinates: newIssue.coordinates,
        description: newIssue.damageSummary_en,
        ward_en: newIssue.ward_en,
        imageUrl: newIssue.imageUrl,
        hazards_en: newIssue.hazards_en
      })
    }).catch(() => {
      const nextQueue = [...offlineQueue, newIssue];
      setOfflineQueue(nextQueue);
      safeStorageSet('nagardrishti_offline_queue', JSON.stringify(nextQueue));
    });
    showToast(`Grievance submitted successfully [${newIssue.id}]`);
  };
  const handleSimulateFix = issueId => {
    const resolvedUrl = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80';
    handleUpdateIssue(issueId, {
      status: 'Resolved',
      resolvedImageUrl: resolvedUrl,
      auditStatus: 'Citizen Verified Satisfied'
    });
    showToast('Fix verified and marked as Resolved!');
  };
  const handleRateFix = (issueId, rating, comment) => {
    handleUpdateIssue(issueId, {
      status: 'Resolved',
      citizenRating: rating,
      citizenFeedback: comment,
      auditStatus: 'Citizen Verified Satisfied'
    });
    fetch(`/api/issues/${encodeURIComponent(issueId)}/rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        rating,
        comment
      })
    }).catch(() => {});
    showToast(t?.rateFix?.ratingSuccess || 'Thank you! Citizen rating recorded.');
  };
  const handleUpdateIssue = (issueId, updates) => {
    setIssues(prev => prev.map(i => i.id === issueId ? {
      ...i,
      ...updates
    } : i));
    setSelectedIssue(prev => prev && prev.id === issueId ? {
      ...prev,
      ...updates
    } : prev);
    fetch(`/api/issues/${encodeURIComponent(issueId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updates)
    }).catch(() => {});
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen flex flex-col font-sans transition-colors duration-200 overflow-x-hidden"
  }, /*#__PURE__*/React.createElement(Header, {
    lang: lang,
    setLang: setLang,
    fontSize: fontSize,
    onIncreaseFontSize: handleIncreaseFontSize,
    onDecreaseFontSize: handleDecreaseFontSize,
    onResetFontSize: handleResetFontSize,
    highContrast: highContrast,
    setHighContrast: setHighContrast,
    darkMode: darkMode,
    setDarkMode: setDarkMode,
    activeView: activeView,
    setActiveView: setActiveView,
    currentUser: currentUser,
    onOpenLogin: () => setShowIntroModal(true),
    onLogout: handleLogout,
    onOpenFeedback: () => setShowFeedbackModal(true),
    onStartTour: () => setShowTourModal(true),
    onOpenQrScan: () => setShowReportModal(true),
    isOffline: isOffline,
    offlineQueueCount: offlineQueue.length,
    t: t
  }), /*#__PURE__*/React.createElement("main", {
    className: "flex-1 max-w-7xl w-full mx-auto px-4 pt-6"
  }, activeView === 'citizen' ? /*#__PURE__*/React.createElement(CitizenHomeView, {
    issues: issues,
    onOpenReportModal: () => setShowReportModal(true),
    onSelectIssue: issue => {
      setSelectedIssue(issue);
      setActiveView('officer');
    },
    trackedTicketId: trackedTicketId,
    onToggleUpvote: handleToggleUpvote,
    onRateFix: handleRateFix,
    t: t,
    lang: lang
  }) : activeView === 'patrol' ? /*#__PURE__*/React.createElement(FieldPatrolView, {
    issues: issues,
    onSimulateFix: handleSimulateFix,
    t: t,
    lang: lang
  }) : /*#__PURE__*/React.createElement(OfficerCommandDashboard, {
    issues: issues,
    selectedIssue: selectedIssue,
    onSelectIssue: setSelectedIssue,
    onAssignCrew: (id, name) => handleUpdateIssue(id, {
      assignedCrew_en: name,
      status: 'In Progress'
    }),
    onUpdateStatus: (id, status) => handleUpdateIssue(id, {
      status
    }),
    onSimulateFix: handleSimulateFix,
    onConfirmFix: handleSimulateFix,
    onReopenIssue: id => handleUpdateIssue(id, {
      status: 'In Progress',
      auditStatus: 'Citizen Reopened'
    }),
    onToggleUpvote: handleToggleUpvote,
    onOpenExplainModal: setExplainModalIssue,
    onUpdateIssue: handleUpdateIssue,
    onOpenPrintQr: () => setShowPrintQrModal(true),
    onStartPatrol: () => setActiveView('patrol'),
    t: t,
    lang: lang
  })), /*#__PURE__*/React.createElement(IntroLoginModal, {
    isOpen: showIntroModal,
    onClose: () => setShowIntroModal(false),
    onLogin: handleLogin,
    lang: lang,
    setLang: setLang,
    t: t
  }), /*#__PURE__*/React.createElement(IssueSubmissionModal, {
    isOpen: showReportModal,
    onClose: () => {
      setShowReportModal(false);
      setInitialAssetTag(null);
      setDraftForReport(null);
    },
    onSubmit: handleCreateReport,
    issues: issues,
    onToggleUpvote: handleToggleUpvote,
    initialTag: initialAssetTag,
    draftReport: draftForReport,
    isOffline: isOffline,
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement(FeedbackModal, {
    isOpen: showFeedbackModal,
    onClose: () => setShowFeedbackModal(false),
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement(PrintQrTagsModal, {
    isOpen: showPrintQrModal,
    onClose: () => setShowPrintQrModal(false),
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement(TourGuideModal, {
    isOpen: showTourModal,
    onClose: () => setShowTourModal(false),
    role: activeView === 'officer' ? 'officer' : 'citizen',
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement(AiExplainabilityModal, {
    issue: explainModalIssue,
    onClose: () => setExplainModalIssue(null),
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement(SubmissionSuccessModal, {
    issue: submittedSuccessIssue,
    onClose: () => setSubmittedSuccessIssue(null),
    onTrackIssue: issue => {
      setTrackedTicketId(issue.id);
      setActiveView('citizen');
      setTimeout(() => {
        const el = document.getElementById('tracker-section');
        if (el) el.scrollIntoView({
          behavior: 'smooth'
        });
      }, 150);
    },
    lang: lang
  }), /*#__PURE__*/React.createElement(DrishtiAiPanel, {
    isOpen: showDrishtiAi,
    onClose: () => setShowDrishtiAi(false),
    onApplyPolishedDraft: draft => {
      setDraftForReport(draft);
      setShowReportModal(true);
    },
    issues: issues,
    activeRole: currentUser?.role || 'citizen',
    lang: lang,
    t: t
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowDrishtiAi(true),
    className: "fixed bottom-16 sm:bottom-24 right-3 sm:right-6 z-40 bg-gradient-to-r from-[#0B3B60] via-[#082842] to-[#0A3355] text-white py-2 px-3 sm:py-2.5 sm:px-5 rounded-full shadow-2xl flex items-center space-x-1.5 sm:space-x-2 border-2 border-amber-400 hover:border-amber-300 transition transform hover:scale-105 cursor-pointer group",
    title: "Ask Drishti AI Assistant: draft formal complaints, explain tickets, query municipal records",
    "aria-label": "Ask Drishti AI Assistant"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base sm:text-xl animate-pulse"
  }, "\u2728"), /*#__PURE__*/React.createElement("span", {
    className: "font-black tracking-wide text-[11px] sm:text-xs text-amber-300 group-hover:text-amber-200 whitespace-nowrap"
  }, lang === 'hi' ? 'दृष्टि AI पूछें' : lang === 'pa' ? 'ਦ੍ਰਿਸ਼ਟੀ AI ਪੁੱਛੋ' : 'Ask Drishti AI')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowReportModal(true),
    className: "fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-40 bg-[#FF671F] hover:bg-[#E05514] text-white py-2 px-3.5 sm:px-5 sm:py-3 rounded-full shadow-2xl flex items-center space-x-1.5 sm:space-x-2 border-2 border-white pulse-glow transition transform hover:scale-105 cursor-pointer",
    title: "Report Grievance: upload compressed photo, pin location on map, submit report",
    "aria-label": "Report Grievance"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base sm:text-xl"
  }, "\uD83D\uDCF8"), /*#__PURE__*/React.createElement("span", {
    className: "uppercase font-black tracking-wider text-[11px] sm:text-xs whitespace-nowrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "md:hidden"
  }, lang === 'hi' ? 'रिपोर्ट' : lang === 'pa' ? 'ਰਿਪੋਰਟ' : 'Report'), /*#__PURE__*/React.createElement("span", {
    className: "hidden md:inline"
  }, lang === 'hi' ? 'शिकायत दर्ज करें' : lang === 'pa' ? 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ' : 'Report Grievance'))), toastMsg && /*#__PURE__*/React.createElement("div", {
    className: "fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 bg-[#0B3B60] text-white px-5 py-2.5 rounded-full shadow-2xl text-xs font-bold border-2 border-[#FF671F] flex items-center space-x-2 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("span", null, "\uD83D\uDD14"), /*#__PURE__*/React.createElement("span", null, toastMsg)), /*#__PURE__*/React.createElement(Footer, {
    t: t,
    onOpenFeedback: () => setShowFeedbackModal(true)
  }));
}

// Mount React Root wrapped in ErrorBoundary
const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render( /*#__PURE__*/React.createElement(PortalErrorBoundary, null, /*#__PURE__*/React.createElement(App, null)));
}