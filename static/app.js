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
      "colSupport": "COMMUNITY SUPPORT",
      "inspectBtn": "Open",
      "searchPlaceholder": "Search ticket ID, area, or keyword...",
      "noResults": "No reports match this filter."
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
      "title": "Priority score"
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
      "kpiOpen": "Open issues",
      "kpiSlaAlert": "SLA alerts",
      "btnWhyPriority": "Why this score?"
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
      "officialBadge": "MoHUA Public Infrastructure Portal"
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
      "barTitle": "Drishti insights & ward summary"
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
      "btnSearch": "Search with AI",
      "resultBadge": "AI filter applied"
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
      "tapTip": "Select a category"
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
      "filterQueuePlaceholder": "Filter by ID, ward, or title..."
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
      "searchBtn": "Check status",
      "fullDetailsBtn": "Inspect Full Details",
      "timelineHeading": "Progress timeline"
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
    },
    "nav": {
      "groupHome": "PORTAL HOME",
      "deskCitizen": "Citizen & Field Report Desk",
      "deskCommand": "Municipal Command & Triage",
      "deskPatrol": "Field Patrol",
      "deskMap": "National Map & Zones",
      "deskSupport": "AI, QR & Support",
      "portalOverview": "National Overview",
      "groupReport": "CITIZEN & FIELD REPORT DESK",
      "groupExplore": "NATIONAL MAP & ZONES",
      "groupHelp": "AI, QR & SUPPORT",
      "groupWork": "MUNICIPAL COMMAND & TRIAGE",
      "groupInsights": "ANALYTICS & DRISHTI AI",
      "reportProblem": "Report a Grievance",
      "checkStatus": "Track Grievance ID",
      "myReports": "My Grievances",
      "mapOfIssues": "Live National Map",
      "pickSpot": "Pick Location Pin",
      "askDrishti": "Ask Drishti AI",
      "scanQr": "Asset QR Scanner",
      "takeTour": "Guide & Voice Settings",
      "shareFeedback": "Feedback & Nodal Desk",
      "officerDashboard": "Command & Triage Queue",
      "fieldWork": "Field Patrol Batches",
      "printQr": "Print QR Tags",
      "analytics": "Ward Analytics",
      "drishtiInsights": "Drishti AI Insights",
      "assetQrBtn": "Asset QR",
      "feedbackBtn": "Feedback",
      "citizenLogin": "Citizen Login",
      "searchPlaceholder": "Search desks, features, tickets (CIV-84920), or cities...",
      "login": "Citizen Login",
      "logout": "Log out"
    },
    "homeTiles": {
      "heading": "Report and track local issues",
      "subheading": "Choose a task below to report a problem, check progress, or view the ward map.",
      "tileReportDesc": "Photo, location and a short note. Takes about a minute.",
      "tileStatusDesc": "Enter your ticket ID to see progress.",
      "tileDrishtiDesc": "Get help writing a report or understanding a status.",
      "tileMapDesc": "See what is being reported and fixed near you.",
      "recentTitle": "Recently checked",
      "recentEmpty": "No tickets checked yet. Search a ticket ID in Check status to see recent updates here."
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
      "colSupport": "नागरिक समर्थन",
      "inspectBtn": "खोलें",
      "searchPlaceholder": "टिकट आईडी, क्षेत्र या शब्द खोजें...",
      "noResults": "चयनित फ़िल्टर के लिए कोई रिपोर्ट नहीं मिली।"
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
      "title": "प्राथमिकता स्कोर"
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
      "kpiOpen": "खुली समस्याएं",
      "kpiSlaAlert": "एसएलए अलर्ट",
      "btnWhyPriority": "यह स्कोर क्यों?"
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
      "officialBadge": "MoHUA सार्वजनिक बुनियादी ढांचा पोर्टल"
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
      "barTitle": "दृष्टि अंतर्दृष्टि एवं वार्ड सारांश"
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
      "btnSearch": "AI से खोजें",
      "resultBadge": "AI फ़िल्टर लागू"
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
      "tapTip": "श्रेणी चुनें"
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
      "searchBtn": "स्थिति जांचें",
      "fullDetailsBtn": "पूरा विवरण देखें",
      "timelineHeading": "प्रगति समयरेखा"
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
    },
    "nav": {
      "groupHome": "पोर्टल होम",
      "deskCitizen": "नागरिक एवं फील्ड रिपोर्ट डेस्क",
      "deskCommand": "नगर कमांड एवं ट्राइएज",
      "deskPatrol": "फील्ड गश्त (पेट्रोल)",
      "deskMap": "राष्ट्रीय मानचित्र एवं जोन",
      "deskSupport": "एआई, क्यूआर एवं सहायता",
      "portalOverview": "राष्ट्रीय अवलोकन",
      "groupReport": "नागरिक एवं फील्ड रिपोर्ट डेस्क",
      "groupExplore": "राष्ट्रीय मानचित्र",
      "groupHelp": "एआई, क्यूआर एवं सहायता",
      "groupWork": "नगर कमांड एवं कार्य",
      "groupInsights": "विश्लेषण एवं दृष्टि AI",
      "reportProblem": "शिकायत दर्ज करें",
      "checkStatus": "स्थिति जांचें",
      "myReports": "मेरी शिकायतें",
      "mapOfIssues": "लाइव मानचित्र",
      "pickSpot": "स्थान चुनें",
      "askDrishti": "दृष्टि AI सहायक",
      "scanQr": "एसेट QR स्कैनर",
      "takeTour": "गाइड एवं वॉयस सेटिंग्स",
      "shareFeedback": "प्रतिक्रिया एवं सहायता",
      "officerDashboard": "नगर कमांड एवं ट्राइएज",
      "fieldWork": "फील्ड गश्त बैच",
      "printQr": "QR टैग प्रिंट करें",
      "analytics": "वार्ड आंकड़े",
      "drishtiInsights": "दृष्टि अंतर्दृष्टि",
      "assetQrBtn": "एसेट QR",
      "feedbackBtn": "प्रतिक्रिया",
      "citizenLogin": "नागरिक लॉगिन",
      "searchPlaceholder": "विभाग, सुविधा, टिकट आईडी या शहर खोजें...",
      "login": "लॉगिन",
      "logout": "लॉग आउट"
    },
    "homeTiles": {
      "heading": "स्थानीय समस्याओं की रिपोर्ट और स्थिति जांचें",
      "subheading": "नई रिपोर्ट दर्ज करने, स्थिति देखने या मानचित्र खोलने के लिए नीचे से कार्य चुनें।",
      "tileReportDesc": "फोटो, स्थान और संक्षिप्त विवरण। लगभग एक मिनट लगता है।",
      "tileStatusDesc": "प्रगति देखने के लिए अपनी टिकट आईडी दर्ज करें।",
      "tileDrishtiDesc": "रिपोर्ट लिखने या स्थिति समझने में सहायता प्राप्त करें।",
      "tileMapDesc": "अपने आस-पास दर्ज और ठीक की जा रही समस्याएं देखें।",
      "recentTitle": "हाल ही में देखी गई",
      "recentEmpty": "अभी कोई टिकट नहीं देखा गया। प्रगति देखने के लिए स्थिति जांचें खोलें।"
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
      "colSupport": "ਨਾਗਰਿਕ ਸਮਰਥਨ",
      "inspectBtn": "ਖੋਲ੍ਹੋ",
      "searchPlaceholder": "ਟਿਕਟ ਆਈਡੀ, ਖੇਤਰ ਜਾਂ ਸ਼ਬਦ ਖੋਜੋ...",
      "noResults": "ਚੁਣੇ ਫਿਲਟਰ ਲਈ ਕੋਈ ਰਿਪੋਰਟ ਨਹੀਂ ਮਿਲੀ।"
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
      "title": "ਤਰਜੀਹ ਸਕੋਰ"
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
      "kpiOpen": "ਖੁੱਲ੍ਹੇ ਮਾਮਲੇ",
      "kpiSlaAlert": "ਐਸ.ਐਲ.ਏ. ਅਲਰਟ",
      "btnWhyPriority": "ਇਹ ਸਕੋਰ ਕਿਉਂ?"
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
      "officialBadge": "MoHUA ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਪੋਰਟਲ"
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
      "barTitle": "ਦ੍ਰਿਸ਼ਟੀ ਇਨਸਾਈਟਸ ਅਤੇ ਵਾਰਡ ਸੰਖੇਪ"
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
      "btnSearch": "AI ਨਾਲ ਖੋਜੋ",
      "resultBadge": "AI ਫਿਲਟਰ ਲਾਗੂ"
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
      "tapTip": "ਸ਼੍ਰੇਣੀ ਚੁਣੋ"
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
      "searchBtn": "ਸਥਿਤੀ ਜਾਂਚੋ",
      "fullDetailsBtn": "ਪੂਰਾ ਵੇਰਵਾ ਦੇਖੋ",
      "timelineHeading": "ਪ੍ਰਗਤੀ ਲੜੀ"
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
    },
    "nav": {
      "groupHome": "ਪੋਰਟਲ ਹੋਮ",
      "deskCitizen": "ਨਾਗਰਿਕ ਅਤੇ ਫੀਲਡ ਰਿਪੋਰਟ ਡੈਸਕ",
      "deskCommand": "ਮਿਉਂਸਿਪਲ ਕਮਾਂਡ ਅਤੇ ਟ੍ਰਾਈਏਜ",
      "deskPatrol": "ਫੀਲਡ ਗਸ਼ਤ (ਪੈਟਰੋਲ)",
      "deskMap": "ਰਾਸ਼ਟਰੀ ਨਕਸ਼ਾ ਅਤੇ ਜ਼ੋਨ",
      "deskSupport": "AI, QR ਅਤੇ ਸਹਾਇਤਾ",
      "portalOverview": "ਰਾਸ਼ਟਰੀ ਸੰਖੇਪ",
      "groupReport": "ਨਾਗਰਿਕ ਅਤੇ ਫੀਲਡ ਰਿਪੋਰਟ ਡੈਸਕ",
      "groupExplore": "ਰਾਸ਼ਟਰੀ ਨਕਸ਼ਾ",
      "groupHelp": "AI, QR ਅਤੇ ਸਹਾਇਤਾ",
      "groupWork": "ਮਿਉਂਸਿਪਲ ਕਮਾਂਡ",
      "groupInsights": "ਅੰਕੜੇ ਅਤੇ ਦ੍ਰਿਸ਼ਟੀ AI",
      "reportProblem": "ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ",
      "checkStatus": "ਸਥਿਤੀ ਜਾਂਚੋ",
      "myReports": "ਮੇਰੀਆਂ ਸ਼ਿਕਾਇਤਾਂ",
      "mapOfIssues": "ਲਾਈਵ ਨਕਸ਼ਾ",
      "pickSpot": "ਥਾਂ ਚੁਣੋ",
      "askDrishti": "ਦ੍ਰਿਸ਼ਟੀ AI ਸਹਾਇਕ",
      "scanQr": "ਐਸੇਟ QR ਸਕੈਨਰ",
      "takeTour": "ਗਾਈਡ ਅਤੇ ਆਵਾਜ਼ ਸੈਟਿੰਗ",
      "shareFeedback": "ਸੁਝਾਅ ਅਤੇ ਮਦਦ",
      "officerDashboard": "ਮਿਉਂਸਿਪਲ ਕਮਾਂਡ ਅਤੇ ਟ੍ਰਾਈਏਜ",
      "fieldWork": "ਫੀਲਡ ਗਸ਼ਤ ਬੈਚ",
      "printQr": "QR ਟੈਗ ਪ੍ਰਿੰਟ ਕਰੋ",
      "analytics": "ਵਾਰਡ ਅੰਕੜੇ",
      "drishtiInsights": "ਦ੍ਰਿਸ਼ਟੀ ਇਨਸਾਈਟਸ",
      "assetQrBtn": "ਐਸੇਟ QR",
      "feedbackBtn": "ਸੁਝਾਅ",
      "citizenLogin": "ਨਾਗਰਿਕ ਲੌਗਇਨ",
      "searchPlaceholder": "ਵਿਭਾਗ, ਸਹੂਲਤ, ਟਿਕਟ ID ਜਾਂ ਸ਼ਹਿਰ ਖੋਜੋ...",
      "login": "ਲੌਗਇਨ",
      "logout": "ਲੌਗ ਆਉਟ"
    },
    "homeTiles": {
      "heading": "ਸਥਾਨਕ ਸਮੱਸਿਆਵਾਂ ਦੀ ਰਿਪੋਰਟ ਅਤੇ ਸਥਿਤੀ ਦੇਖੋ",
      "subheading": "ਰਿਪੋਰਟ ਦਰਜ ਕਰਨ, ਪ੍ਰਗਤੀ ਦੇਖਣ ਜਾਂ ਨਕਸ਼ਾ ਖੋਲ੍ਹਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਵਿਕਲਪ ਚੁਣੋ।",
      "tileReportDesc": "ਫੋਟੋ, ਸਥਾਨ ਅਤੇ ਛੋਟਾ ਨੋਟ। ਲਗਭਗ ਇੱਕ ਮਿੰਟ ਲੱਗਦਾ ਹੈ।",
      "tileStatusDesc": "ਪ੍ਰਗਤੀ ਦੇਖਣ ਲਈ ਆਪਣੀ ਟਿਕਟ ਆਈਡੀ ਦਰਜ ਕਰੋ।",
      "tileDrishtiDesc": "ਰਿਪੋਰਟ ਲਿਖਣ ਜਾਂ ਸਥਿਤੀ ਸਮਝਣ ਲਈ ਮਦਦ ਲਓ।",
      "tileMapDesc": "ਆਪਣੇ ਨੇੜੇ ਦਰਜ ਅਤੇ ਠੀਕ ਕੀਤੀਆਂ ਜਾ ਰਹੀਆਂ ਸਮੱਸਿਆਵਾਂ ਦੇਖੋ।",
      "recentTitle": "ਹਾਲ ਹੀ ਵਿੱਚ ਵੇਖੀਆਂ",
      "recentEmpty": "ਹਾਲੇ ਕੋਈ ਟਿਕਟ ਨਹੀਂ ਵੇਖਿਆ ਗਿਆ। ਸਥਿਤੀ ਜਾਂਚੋ ਵਿੱਚ ਟਿਕਟ ਆਈਡੀ ਖੋਜੋ।"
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

// Inline crisp SVG fallback photo if remote photos are unreachable offline
const FALLBACK_ISSUE_IMAGE = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' + '<rect width="640" height="360" fill="#14213D"/>' + '<text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="22" font-weight="600">NagarDrishti Field Photo</text>' + '<text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#CBD5E1" font-family="Inter, sans-serif" font-size="14">Georeferenced Site Record</text>' + "</svg>");

// Consistent Lucide SVG Icon Renderer (no layout emojis)
const CATEGORY_LUCIDE_MAP = {
  'Roads': 'Route',
  'Streetlights': 'Lightbulb',
  'Drainage': 'Droplets',
  'Public Toilets': 'Building2',
  'Water Facilities': 'Waves',
  'Waste Management': 'Trash2',
  'Public Hazards': 'AlertTriangle'
};
function LucideIcon({
  name,
  size = 16,
  className = "",
  strokeWidth = 2
}) {
  const lib = typeof window !== 'undefined' ? window.lucide : null;
  const iconData = lib && (lib[name] || lib.icons && lib.icons[name]);
  if (Array.isArray(iconData)) {
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `shrink-0 inline-block ${className}`,
      "aria-hidden": "true"
    }, iconData.map(([tag, attrs], idx) => React.createElement(tag, {
      ...attrs,
      key: idx
    })));
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: strokeWidth,
    className: `shrink-0 inline-block ${className}`,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }));
}

// Reusable Empty State & Skeleton Loading Placeholders
function EmptyStateCard({
  icon = 'Inbox',
  title,
  description,
  actionLabel,
  onAction
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 text-center space-y-3 shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-11 h-11 mx-auto rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: icon,
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1 max-w-sm mx-auto"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-semibold text-slate-900"
  }, title), description && /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, description)), actionLabel && onAction && /*#__PURE__*/React.createElement("div", {
    className: "pt-1"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAction,
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2"
  }, actionLabel)));
}
function SkeletonCardList({
  count = 3
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3",
    "aria-busy": "true",
    "aria-label": "Loading records"
  }, Array.from({
    length: count
  }).map((_, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    className: "bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 animate-pulse shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-4 w-28 bg-slate-200 rounded"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-5 w-20 bg-slate-200 rounded"
  })), /*#__PURE__*/React.createElement("div", {
    className: "h-4 w-3/4 bg-slate-200 rounded"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-3 w-1/2 bg-slate-100 rounded"
  }))));
}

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
        className: "min-h-screen bg-[#F7F8FA] flex items-center justify-center p-4"
      }, /*#__PURE__*/React.createElement("div", {
        className: "max-w-md w-full bg-white rounded-xl border border-slate-200 shadow-sm p-6 text-center space-y-4"
      }, /*#__PURE__*/React.createElement("div", {
        className: "w-12 h-12 mx-auto rounded-xl bg-slate-100 text-[#2563EB] flex items-center justify-center"
      }, /*#__PURE__*/React.createElement(LucideIcon, {
        name: "AlertTriangle",
        size: 24
      })), /*#__PURE__*/React.createElement("h2", {
        className: "text-lg font-semibold text-slate-900"
      }, "Portal display recovery"), /*#__PURE__*/React.createElement("p", {
        className: "text-sm text-slate-600 leading-relaxed"
      }, "A temporary display error occurred. Reset local view state to continue cleanly."), /*#__PURE__*/React.createElement("div", {
        className: "bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-mono text-slate-700 break-words"
      }, this.state.errorMsg), /*#__PURE__*/React.createElement("button", {
        type: "button",
        onClick: () => {
          try {
            localStorage.removeItem("nagardrishti_citizen_draft");
            localStorage.removeItem("nagardrishti_tour_completed");
          } catch (e) {}
          window.location.reload();
        },
        className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 px-4 rounded-lg text-sm cursor-pointer"
      }, "Reload portal")));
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
// SEVERITY TIER BADGE & STATUS BADGE (STRICT TIER COLOURS ONLY)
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
      lucide: 'AlertOctagon',
      colorBg: '#DC2626',
      pillCls: 'bg-red-50 text-red-800 border-red-200',
      defaultLabel: 'Critical',
      slaLabel: 'Immediate dispatch. 24h SLA.'
    },
    High: {
      lucide: 'AlertTriangle',
      colorBg: '#EA580C',
      pillCls: 'bg-orange-50 text-orange-800 border-orange-200',
      defaultLabel: 'High',
      slaLabel: 'Same-day. 24h SLA.'
    },
    Medium: {
      lucide: 'CircleDot',
      colorBg: '#D97706',
      pillCls: 'bg-amber-50 text-amber-800 border-amber-200',
      defaultLabel: 'Medium',
      slaLabel: 'Zone crew batch. 7-day SLA.'
    },
    Low: {
      lucide: 'ChevronDownCircle',
      colorBg: '#0D9488',
      pillCls: 'bg-teal-50 text-teal-800 border-teal-200',
      defaultLabel: 'Low',
      slaLabel: 'Routine cycle. 14-day SLA.'
    }
  };
  const cfg = tiersConfig[actualTier] || tiersConfig.Medium;
  const key = String(actualTier).toLowerCase();
  const localizedTier = t?.severityTiers?.[key]?.name || cfg.defaultLabel;
  const localizedSla = t?.severityTiers?.[key]?.sla || cfg.slaLabel;
  return /*#__PURE__*/React.createElement("div", {
    className: `inline-flex items-center gap-2 ${className}`
  }, /*#__PURE__*/React.createElement("span", {
    className: `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold border ${cfg.pillCls}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center justify-center w-4 h-4 rounded-sm text-white shrink-0",
    style: {
      backgroundColor: cfg.colorBg
    }
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: cfg.lucide,
    size: 11
  })), /*#__PURE__*/React.createElement("span", null, localizedTier)), showSla && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-600 hidden sm:inline"
  }, localizedSla));
}
const SeverityBadge = SeverityTierBadge;
function StatusBadge({
  status,
  t
}) {
  const label = t?.statuses?.[status] || status || 'Pending';
  const classes = status === 'Resolved' ? 'bg-slate-100 text-slate-800 border-slate-300' : status === 'In Progress' ? 'bg-[#EFF6FF] text-[#1D4ED8] border-blue-200' : status === 'Verified' ? 'bg-slate-100 text-slate-700 border-slate-300' : status === 'Assigned' ? 'bg-[#EFF6FF] text-[#1D4ED8] border-blue-200' : 'bg-slate-100 text-slate-700 border-slate-300';
  return /*#__PURE__*/React.createElement("span", {
    className: `inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${classes}`
  }, label);
}

// ========================================================
// CONTEXT-AWARE 4-BAR SCORING BREAKDOWN (CALM VISUAL SYSTEM)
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
  const reason = issue[`contextReason_${lang}`] || issue.contextReason_en || (issue.severity === 'Critical' ? 'High priority due to public safety risk and SLA timeline.' : 'Prioritized based on location sensitivity and community impact.');
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Scale",
    size: 16,
    className: "text-[#2563EB] shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-900"
  }, t?.contextScoring?.title || 'Priority score')), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 shrink-0"
  }, onOpenExplainModal && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenExplainModal(issue),
    className: "text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer flex items-center gap-1",
    title: "View full 5-factor mathematical priority score explanation",
    "data-tooltip": "View full score math",
    "aria-label": "Explain priority score"
  }, /*#__PURE__*/React.createElement("span", null, t?.dashboard?.btnWhyPriority || 'Why?'), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Info",
    size: 13
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-mono font-semibold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200"
  }, issue.aiPriorityScore || 90, "/100"))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5 text-xs"
  }, [{
    label: t?.contextScoring?.bar1 || '1. Visual & structural severity',
    val: bar1
  }, {
    label: t?.contextScoring?.bar2 || '2. Nearby sensitive zone & risk',
    val: bar2
  }, {
    label: t?.contextScoring?.bar3 || '3. Community duplicate reports',
    val: bar3
  }, {
    label: t?.contextScoring?.bar4 || '4. SLA age & urgency',
    val: bar4
  }].map((item, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-slate-700 font-normal text-xs mb-1"
  }, /*#__PURE__*/React.createElement("span", null, item.label), /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-semibold text-slate-900"
  }, item.val, "/100")), /*#__PURE__*/React.createElement("div", {
    className: "w-full bg-slate-200 h-1.5 rounded-full overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#2563EB] h-full rounded-full transition-all duration-500",
    style: {
      width: `${Math.min(100, item.val)}%`
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-3 rounded-lg border border-slate-200 text-xs text-slate-700 flex items-start gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Lightbulb",
    size: 15,
    className: "text-[#2563EB] mt-0.5"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500 font-semibold block mb-0.5"
  }, t?.contextScoring?.reasonPrefix || 'Reason:'), /*#__PURE__*/React.createElement("p", {
    className: "leading-snug"
  }, reason))));
}

// ========================================================
// MINI REPORT PIN MAP (TIER-COLORED PIN & COORDINATES)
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
    Low: '#0D9488'
  };
  const color = tierColors[tier] || '#2563EB';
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
        html: `<div style="background:${color}; border:2.5px solid #FFFFFF; border-radius:50% 50% 50% 0; transform:rotate(-45deg); width:26px; height:26px; box-shadow:0 2px 6px rgba(0,0,0,0.35); display:flex; align-items:center; justify-content:center;">
                 <div style="background:#FFFFFF; border-radius:50%; width:8px; height:8px; transform:rotate(45deg);"></div>
               </div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 26]
      });
      L.marker([Number(lat), Number(lng)], {
        icon: pinIcon
      }).addTo(map);
      L.circle([Number(lat), Number(lng)], {
        color: color,
        fillColor: color,
        fillOpacity: 0.14,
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
    className: "rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative shadow-sm"
  }, mapUnavailable ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: height
    },
    className: "flex flex-col items-center justify-center bg-slate-100 text-slate-800 p-4 text-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MapPin",
    size: 24,
    className: "text-[#2563EB] mb-1"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold"
  }, areaName || 'Confirmed site coordinates'), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-mono text-slate-600"
  }, Number(lat).toFixed(4), " N, ", Number(lng).toFixed(4), " E")) : /*#__PURE__*/React.createElement("div", {
    ref: containerRef,
    style: {
      width: '100%',
      height: height
    },
    className: "z-0"
  }), /*#__PURE__*/React.createElement("div", {
    className: "bg-white px-3 py-2 border-t border-slate-200 flex items-center justify-between gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "truncate font-mono text-slate-700 flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MapPin",
    size: 13,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "truncate"
  }, areaName || `${Number(lat).toFixed(4)} N, ${Number(lng).toFixed(4)} E`)), /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: tier,
    t: {}
  })));
}

// ========================================================
// REUSABLE INTERACTIVE LOCATION PICKER CANVAS (INLINE OR MODAL)
// ========================================================
function LocationPickerCanvas({
  initialCoords,
  initialArea,
  onLocationChange,
  onConfirmPin,
  confirmLabel,
  showCancel = false,
  onCancel,
  height = '320px',
  lang = 'en'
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
  const [gpsStatus, setGpsStatus] = useState('');
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const emitLocation = (newLat, newLng, newArea) => {
    if (onLocationChange) {
      onLocationChange({
        lat: newLat,
        lng: newLng,
        areaName: newArea
      });
    }
  };
  const reverseGeocode = async (lat, lng) => {
    setIsReverseGeocoding(true);
    let resolved = resolveAreaName(lat, lng, `Ward area (${Number(lat).toFixed(4)} N, ${Number(lng).toFixed(4)} E)`, lang);
    try {
      const resp = await fetch(`/api/geocode/reverse?lat=${lat}&lng=${lng}`);
      if (resp.ok) {
        const data = await resp.json();
        if (data.area_name) resolved = data.area_name;
      }
    } catch (e) {}
    setAreaName(resolved);
    emitLocation(lat, lng, resolved);
    setIsReverseGeocoding(false);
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
    const resolvedArea = item.area_name || item.display_name.split(',')[0];
    setCoords({
      lat: newLat,
      lng: newLng
    });
    setAreaName(resolvedArea);
    setSearchResults([]);
    setSearchQuery('');
    emitLocation(newLat, newLng, resolvedArea);
    if (mapInstanceRef.current && markerRef.current) {
      mapInstanceRef.current.flyTo([newLat, newLng], 16);
      markerRef.current.setLatLng([newLat, newLng]);
    }
  };
  const handleUseMyLocation = () => {
    setGpsStatus('Detecting GPS...');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setCoords({
          lat,
          lng
        });
        setGpsStatus('GPS updated');
        if (mapInstanceRef.current && markerRef.current) {
          mapInstanceRef.current.flyTo([lat, lng], 16);
          markerRef.current.setLatLng([lat, lng]);
        }
        reverseGeocode(lat, lng);
      }, () => {
        const lat = 31.2536;
        const lng = 75.7037;
        setCoords({
          lat,
          lng
        });
        setGpsStatus('Using city center coordinates');
        if (mapInstanceRef.current && markerRef.current) {
          mapInstanceRef.current.flyTo([lat, lng], 15);
          markerRef.current.setLatLng([lat, lng]);
        }
        reverseGeocode(lat, lng);
      }, {
        timeout: 3500
      });
    } else {
      reverseGeocode(coords.lat, coords.lng);
      setGpsStatus('GPS unavailable; centered map');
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
        attribution: 'OpenStreetMap'
      }).addTo(map);
      const pinIcon = L.divIcon({
        className: 'picker-pin',
        html: `<div style="background:#2563EB; border:3px solid #FFFFFF; border-radius:50% 50% 50% 0; transform:rotate(-45deg); width:32px; height:32px; box-shadow:0 3px 8px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; cursor:grab;">
                 <div style="background:#FFFFFF; border-radius:50%; width:10px; height:10px; transform:rotate(45deg);"></div>
               </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32]
      });
      const marker = L.marker([coords.lat, coords.lng], {
        draggable: true,
        icon: pinIcon
      }).addTo(map);
      markerRef.current = marker;
      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        const lat = Number(pos.lat.toFixed(5));
        const lng = Number(pos.lng.toFixed(5));
        setCoords({
          lat,
          lng
        });
        reverseGeocode(lat, lng);
      });
      map.on('click', e => {
        const lat = Number(e.latlng.lat.toFixed(5));
        const lng = Number(e.latlng.lng.toFixed(5));
        marker.setLatLng([lat, lng]);
        setCoords({
          lat,
          lng
        });
        reverseGeocode(lat, lng);
      });
      mapInstanceRef.current = map;
      timer = setTimeout(() => {
        if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
      }, 260);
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
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-1 gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSearch();
      }
    },
    placeholder: lang === 'hi' ? 'पता या क्षेत्र खोजें...' : lang === 'pa' ? 'ਪਤਾ ਜਾਂ ਇਲਾਕਾ ਖੋਜੋ...' : 'Search address or landmark...',
    className: "flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleSearch,
    disabled: isSearching,
    className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer shrink-0",
    title: "Search landmark or street name",
    "data-tooltip": "Search address"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Search",
    size: 15
  }), /*#__PURE__*/React.createElement("span", null, isSearching ? 'Searching...' : lang === 'hi' ? 'खोजें' : lang === 'pa' ? 'ਖੋਜੋ' : 'Search'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleUseMyLocation,
    className: "bg-white hover:bg-slate-50 text-[#2563EB] border border-slate-300 px-3 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer shrink-0",
    title: "Use current device GPS coordinates",
    "data-tooltip": "Center pin on device GPS"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Crosshair",
    size: 15
  }), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'मेरा स्थान' : lang === 'pa' ? 'ਮੇਰਾ ਸਥਾਨ' : 'Use GPS'))), gpsStatus && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, gpsStatus), searchResults.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-lg border border-slate-200 shadow-sm p-2 space-y-1 max-h-36 overflow-y-auto"
  }, searchResults.map((res, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    onClick: () => selectSearchResult(res),
    className: "w-full text-left px-3 py-2 hover:bg-[#EFF6FF] rounded-lg text-xs font-semibold text-slate-800 flex items-center gap-2 transition cursor-pointer"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MapPin",
    size: 14,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "truncate"
  }, res.display_name)))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl border border-slate-200 overflow-hidden relative bg-slate-100",
    style: {
      height
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: mapContainerRef,
    className: "w-full h-full"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-2.5 right-2.5 z-[400] bg-white/95 px-2.5 py-1 rounded-md text-xs font-semibold text-slate-700 border border-slate-200 shadow-sm pointer-events-none"
  }, lang === 'hi' ? 'पिन खींचें या टैप करें' : lang === 'pa' ? 'ਪਿੰਨ ਖਿੱਚੋ ਜਾਂ ਟੈਪ ਕਰੋ' : 'Drag pin or tap map')), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-500"
  }, lang === 'hi' ? 'चयनित स्थान:' : lang === 'pa' ? 'ਚੁਣੀ ਥਾਂ:' : 'Chosen spot:'), isReverseGeocoding && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#2563EB]"
  }, "Updating area...")), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-semibold text-slate-900 truncate mt-0.5"
  }, areaName), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-mono text-slate-600 mt-0.5"
  }, Number(coords.lat).toFixed(5), " N, ", Number(coords.lng).toFixed(5), " E")), (onConfirmPin || showCancel) && /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 shrink-0"
  }, showCancel && onCancel && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onCancel,
    className: "px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
  }, lang === 'hi' ? 'रद्द करें' : lang === 'pa' ? 'ਰੱਦ ਕਰੋ' : 'Cancel'), onConfirmPin && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onConfirmPin({
      lat: coords.lat,
      lng: coords.lng,
      areaName
    }),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm transition flex items-center gap-1.5 cursor-pointer",
    title: "Confirm selected spot coordinates",
    "aria-label": "Confirm Spot Location"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Check",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, confirmLabel || (lang === 'hi' ? 'स्थान पुष्टि करें' : lang === 'pa' ? 'ਥਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ' : 'Confirm spot'))))));
}

// ========================================================
// INTERACTIVE LOCATION PICKER MAP MODAL (HOOK-SAFE WRAPPER)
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
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[92vh] flex flex-col border border-slate-200 overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#14213D] text-white p-4 flex items-center justify-between shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MapPin",
    size: 18,
    className: "text-blue-400"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-semibold leading-tight"
  }, lang === 'hi' ? 'मानचित्र पर स्थान चुनें' : lang === 'pa' ? 'ਨਕਸ਼ੇ ਤੇ ਥਾਂ ਚੁਣੋ' : 'Pick a spot on the map'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-300"
  }, lang === 'hi' ? 'पिन खींचें या नक्शे पर टैप करें' : lang === 'pa' ? 'ਪਿੰਨ ਖਿੱਚੋ ਜਾਂ ਟੈਪ ਕਰੋ' : 'Move the pin to set exact coordinates'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer",
    title: "Close map picker",
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-5 overflow-y-auto custom-scrollbar"
  }, /*#__PURE__*/React.createElement(LocationPickerCanvas, {
    initialCoords: initialCoords,
    initialArea: initialArea,
    showCancel: true,
    onCancel: onClose,
    onConfirmPin: picked => {
      onConfirmPin(picked);
      onClose();
    },
    height: "320px",
    lang: lang
  }))));
}

// ========================================================
// ASK DRISHTI ASSISTANT PANEL (CALM, UNCLUTTERED SLIDE-OVER)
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
  const isOfficer = activeRole === 'officer';
  const [aiTab, setAiTab] = useState('citizen');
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
    const inferred = inferIssueFromInput(roughText, 'Roads', lang);
    setPolishedResult({
      suggested_category: inferred.category,
      suggested_severity: inferred.severity,
      sla_hours: inferred.severity === 'Critical' ? 24 : 48,
      title: `${inferred.category}: ${roughText.slice(0, 60)}`,
      polished_description: `Formal report summary: ${roughText}. Suggested tier: ${inferred.severity}. ${inferred.hazardText}.`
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
        message: lang === 'hi' ? 'इस आईडी के लिए कोई रिपोर्ट नहीं मिली।' : lang === 'pa' ? 'ਇਸ ਆਈਡੀ ਲਈ ਕੋਈ ਰਿਪੋਰਟ ਨਹੀਂ ਮਿਲੀ।' : 'No report found for this ID.'
      });
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-end animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white w-full sm:max-w-md h-full shadow-xl flex flex-col border-l border-slate-200 overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#14213D] text-white p-4 sm:p-5 flex items-center justify-between shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Sparkles",
    size: 18,
    className: "text-white"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-semibold leading-tight"
  }, lang === 'hi' ? 'दृष्टि सहायक' : lang === 'pa' ? 'ਦ੍ਰਿਸ਼ਟੀ ਸਹਾਇਕ' : 'Ask Drishti'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-300"
  }, lang === 'hi' ? 'एआई रिपोर्ट एवं स्थिति सहायक' : lang === 'pa' ? 'AI ਰਿਪੋਰਟ ਅਤੇ ਸਥਿਤੀ ਸਹਾਇਕ' : 'AI assistant for reports and status updates'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer",
    title: "Close Ask Drishti panel",
    "aria-label": "Close Ask Drishti"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex bg-slate-100 p-1.5 border-b border-slate-200 shrink-0 gap-1",
    role: "tablist"
  }, [{
    id: 'citizen',
    icon: 'FileEdit',
    label: lang === 'hi' ? 'ड्राफ्ट मदद' : lang === 'pa' ? 'ਲਿਖਣ ਮਦਦ' : 'Write report'
  }, {
    id: 'status',
    icon: 'Search',
    label: lang === 'hi' ? 'टिकट स्थिति' : lang === 'pa' ? 'ਸਥਿਤੀ' : 'Status'
  }, ...(isOfficer ? [{
    id: 'officer',
    icon: 'BarChart3',
    label: lang === 'hi' ? 'अधिकारी क्वेरी' : lang === 'pa' ? 'ਅਧਿਕਾਰੀ' : 'Officer'
  }] : []), {
    id: 'guide',
    icon: 'HelpCircle',
    label: lang === 'hi' ? 'सहायता' : lang === 'pa' ? 'ਮਦਦ' : 'Guide'
  }].map(tab => /*#__PURE__*/React.createElement("button", {
    key: tab.id,
    type: "button",
    onClick: () => setAiTab(tab.id),
    className: `flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer ${aiTab === tab.id ? 'bg-white text-[#2563EB] shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'}`
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: tab.icon,
    size: 13
  }), /*#__PURE__*/React.createElement("span", null, tab.label)))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 custom-scrollbar"
  }, aiTab === 'citizen' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, lang === 'hi' ? 'अपने शब्दों में समस्या लिखें, दृष्टि इसे साफ रिपोर्ट में बदल देगी।' : lang === 'pa' ? 'ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਸਮੱਸਿਆ ਲਿਖੋ, ਦ੍ਰਿਸ਼ਟੀ ਇਸਨੂੰ ਸਾਫ਼ ਰਿਪੋਰਟ ਵਿੱਚ ਬਦਲੇਗੀ।' : 'Describe the issue in plain words and Drishti will prepare a clear report with category and priority.'), /*#__PURE__*/React.createElement("form", {
    onSubmit: handlePolishNotes,
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("textarea", {
    rows: "3",
    value: roughText,
    onChange: e => setRoughText(e.target.value),
    placeholder: lang === 'hi' ? 'जैसे: अस्पताल के पास गड्ढा और पानी भर गया...' : lang === 'pa' ? 'ਜਿਵੇਂ: ਹਸਪਤਾਲ ਨੇੜੇ ਟੋਆ ਅਤੇ ਪਾਣੀ ਭਰਿਆ...' : 'e.g. "big pothole opposite hospital road breaking"',
    className: "w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, [lang === 'hi' ? 'अस्पताल के पास गहरा गड्ढा' : lang === 'pa' ? 'ਹਸਪਤਾਲ ਨੇੜੇ ਡੂੰਘਾ ਟੋਆ' : 'Deep crater near hospital', lang === 'hi' ? 'खुले तार स्ट्रीटलाइट पोल' : lang === 'pa' ? 'ਖੁੱਲ੍ਹੀਆਂ ਤਾਰਾਂ ਸਟ੍ਰੀਟਲਾਈਟ' : 'Sparking streetlight wires', lang === 'hi' ? 'सब्जी मंडी में कचरा' : lang === 'pa' ? 'ਸਬਜ਼ੀ ਮੰਡੀ ਵਿੱਚ ਕੂੜਾ' : 'Overflowing garbage bin'].map((preset, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    type: "button",
    onClick: () => setRoughText(preset),
    className: "text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-2.5 py-1 rounded-md border border-slate-200 transition cursor-pointer"
  }, "+ ", preset))), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: isProcessing || !roughText.trim(),
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-40 text-white font-semibold py-2.5 rounded-lg text-sm transition cursor-pointer flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Sparkles",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, isProcessing ? 'Preparing...' : lang === 'hi' ? 'रिपोर्ट तैयार करें' : lang === 'pa' ? 'ਰਿਪੋਰਟ ਤਿਆਰ ਕਰੋ' : 'Draft report with Drishti'))), polishedResult && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-700"
  }, "Suggested report draft"), /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: polishedResult.suggested_severity,
    t: t
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-semibold text-slate-900"
  }, polishedResult.title), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-200"
  }, polishedResult.polished_description), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs text-slate-600"
  }, /*#__PURE__*/React.createElement("span", null, "Category: ", /*#__PURE__*/React.createElement("strong", null, t?.categories?.[polishedResult.suggested_category] || polishedResult.suggested_category)), /*#__PURE__*/React.createElement("span", null, "Target SLA: ", polishedResult.sla_hours, "h")), /*#__PURE__*/React.createElement("button", {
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
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 rounded-lg text-sm transition flex items-center justify-center gap-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ArrowRight",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, lang === 'hi' ? 'रिपोर्ट फॉर्म में भरें' : lang === 'pa' ? 'ਰਿਪੋਰਟ ਫਾਰਮ ਵਿੱਚ ਭਰੋ' : 'Use this in Report a problem')))), aiTab === 'status' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Enter any ticket ID to see its current stage, priority reason, and expected resolution window."), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: ticketSearch,
    onChange: e => setTicketSearch(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') handleExplainTicket(ticketSearch);
    },
    placeholder: "e.g. ND-2026-84920",
    className: "flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleExplainTicket(ticketSearch),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer"
  }, "Check")), ticketExplanation ? /*#__PURE__*/React.createElement("div", {
    className: `p-4 rounded-xl border text-sm ${ticketExplanation.found ? 'bg-slate-50 border-slate-200' : 'bg-red-50 border-red-200 text-red-800'}`
  }, ticketExplanation.found ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-xs font-semibold text-[#2563EB]"
  }, ticketExplanation.issue.id), /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: ticketExplanation.issue.severityTier || ticketExplanation.issue.severity,
    t: t
  })), /*#__PURE__*/React.createElement("p", {
    className: "font-semibold text-slate-900"
  }, getLoc(ticketExplanation.issue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, "Status: ", /*#__PURE__*/React.createElement("strong", null, t?.statuses?.[ticketExplanation.issue.status] || ticketExplanation.issue.status), " \xB7 SLA left: ", /*#__PURE__*/React.createElement("strong", null, ticketExplanation.issue.slaHoursRemaining, "h")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, "Team: ", getLoc(ticketExplanation.issue, 'assignedDept', lang), " (", getLoc(ticketExplanation.issue, 'assignedCrew', lang), ")"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200"
  }, getLoc(ticketExplanation.issue, 'contextReason', lang))) : /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-semibold"
  }, ticketExplanation.message)) : /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "Search",
    title: "Check ticket progress",
    description: "Try looking up a sample ticket ID like CIV-84920.",
    actionLabel: "Explain sample ticket",
    onAction: () => {
      setTicketSearch('CIV-84920');
      handleExplainTicket('CIV-84920');
    }
  })), aiTab === 'officer' && isOfficer && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Ask questions across open issues, ward hotspots, and SLA timers."), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, ['Which critical issues are in the triage queue?', 'Show streetlight defect reports', 'Summarize Ward 4 complaints and sensitive zones', 'What is the average SLA turnaround time?'].map((preset, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    type: "button",
    onClick: () => {
      setOfficerQuery(preset);
      handleOfficerAsk(preset);
    },
    className: "w-full text-left text-xs bg-slate-50 hover:bg-[#EFF6FF] text-slate-800 hover:text-[#2563EB] font-semibold p-2.5 rounded-lg border border-slate-200 transition cursor-pointer flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", null, preset), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ArrowRight",
    size: 13
  })))), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      handleOfficerAsk();
    },
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: officerQuery,
    onChange: e => setOfficerQuery(e.target.value),
    placeholder: "Ask about issues, wards, or SLAs...",
    className: "flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: isProcessing || !officerQuery.trim(),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer shrink-0"
  }, isProcessing ? '...' : 'Ask')), officerAnswer && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-900 font-semibold leading-relaxed"
  }, officerAnswer.answer), officerAnswer.data_points && /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, officerAnswer.data_points.map((dp, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "bg-white p-2.5 rounded-lg border border-slate-200 text-xs flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-semibold text-[#2563EB] shrink-0"
  }, dp.id || dp.metric), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-700 truncate"
  }, dp.title || dp.value), dp.severity && /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: dp.tier || dp.severity,
    severity: dp.severity,
    t: t
  })))))), aiTab === 'guide' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3 text-sm text-slate-700"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-semibold text-slate-900 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Camera",
    size: 15,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", null, "3-Step reporting")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, "1. Upload a photo or QR tag, 2. Pick a spot on the map, 3. Select category, speak or type details, and submit.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-semibold text-slate-900 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "QrCode",
    size: 15,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", null, "Scan a QR tag")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, "Scan street tags like ", /*#__PURE__*/React.createElement("code", null, "TAG-SL-402"), " using camera or image upload to fill asset location automatically.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-semibold text-slate-900 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Mic",
    size: 15,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", null, "Voice dictation")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, "Dictate your complaint in English, Hindi, or Punjabi in Step 3 using Chrome or Edge.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "font-semibold text-slate-900 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Type",
    size: 15,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", null, "Text size & themes")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, "Use ", /*#__PURE__*/React.createElement("strong", null, "A- | A | A+"), " in the top bar for 14px\u201322px text scaling, and switch themes in the utility strip."))))));
}

// ========================================================
// PAN-INDIA STATES, DISTRICTS, PINCODES & MUNICIPAL CORP AUTO-LINKER
// ========================================================
const INDIA_JURISDICTION_CATALOG = {
  'Punjab': [{
    district: 'Kapurthala (Phagwara)',
    pincode: '144401',
    lat: 31.2536,
    lng: 75.7037,
    ulb: 'Municipal Corporation Phagwara (MCP)',
    dept: 'Department of Local Government, Govt. of Punjab'
  }, {
    district: 'Ludhiana',
    pincode: '141001',
    lat: 30.9010,
    lng: 75.8573,
    ulb: 'Municipal Corporation Ludhiana (MCL)',
    dept: 'Department of Local Government, Govt. of Punjab'
  }, {
    district: 'Amritsar',
    pincode: '143001',
    lat: 31.6340,
    lng: 74.8723,
    ulb: 'Municipal Corporation Amritsar (MCA)',
    dept: 'Department of Local Government, Govt. of Punjab'
  }, {
    district: 'Jalandhar',
    pincode: '144001',
    lat: 31.3260,
    lng: 75.5762,
    ulb: 'Municipal Corporation Jalandhar (MCJ)',
    dept: 'Department of Local Government, Govt. of Punjab'
  }, {
    district: 'Patiala',
    pincode: '147001',
    lat: 30.3398,
    lng: 76.3869,
    ulb: 'Municipal Corporation Patiala (MCP)',
    dept: 'Department of Local Government, Govt. of Punjab'
  }, {
    district: 'SAS Nagar (Mohali)',
    pincode: '160055',
    lat: 30.7046,
    lng: 76.7179,
    ulb: 'Municipal Corporation SAS Nagar (Mohali)',
    dept: 'Department of Local Government, Govt. of Punjab'
  }],
  'Chandigarh': [{
    district: 'Chandigarh',
    pincode: '160017',
    lat: 30.7333,
    lng: 76.7794,
    ulb: 'Municipal Corporation Chandigarh (MCC)',
    dept: 'Chandigarh Administration Urban Local Bodies Dept.'
  }],
  'Delhi': [{
    district: 'New Delhi',
    pincode: '110001',
    lat: 28.6139,
    lng: 77.2090,
    ulb: 'New Delhi Municipal Council (NDMC)',
    dept: 'Dept. of Urban Development, Govt. of NCT Delhi'
  }, {
    district: 'Central Delhi',
    pincode: '110002',
    lat: 28.6415,
    lng: 77.2219,
    ulb: 'Municipal Corporation of Delhi (MCD)',
    dept: 'Dept. of Urban Development, Govt. of NCT Delhi'
  }, {
    district: 'South Delhi',
    pincode: '110017',
    lat: 28.5245,
    lng: 77.2066,
    ulb: 'Municipal Corporation of Delhi (MCD South Zone)',
    dept: 'Dept. of Urban Development, Govt. of NCT Delhi'
  }],
  'Maharashtra': [{
    district: 'Mumbai',
    pincode: '400001',
    lat: 19.0760,
    lng: 72.8777,
    ulb: 'Brihanmumbai Municipal Corporation (BMC)',
    dept: 'Urban Development Dept., Govt. of Maharashtra'
  }, {
    district: 'Pune',
    pincode: '411001',
    lat: 18.5204,
    lng: 73.8567,
    ulb: 'Pune Municipal Corporation (PMC)',
    dept: 'Urban Development Dept., Govt. of Maharashtra'
  }, {
    district: 'Nagpur',
    pincode: '440001',
    lat: 21.1458,
    lng: 79.0882,
    ulb: 'Nagpur Municipal Corporation (NMC)',
    dept: 'Urban Development Dept., Govt. of Maharashtra'
  }, {
    district: 'Thane',
    pincode: '400601',
    lat: 19.2183,
    lng: 72.9781,
    ulb: 'Thane Municipal Corporation (TMC)',
    dept: 'Urban Development Dept., Govt. of Maharashtra'
  }],
  'Karnataka': [{
    district: 'Bengaluru Urban',
    pincode: '560001',
    lat: 12.9716,
    lng: 77.5946,
    ulb: 'Bruhat Bengaluru Mahanagara Palike (BBMP)',
    dept: 'Urban Development Dept., Govt. of Karnataka'
  }, {
    district: 'Mysuru',
    pincode: '570001',
    lat: 12.2958,
    lng: 76.6394,
    ulb: 'Mysuru City Corporation (MCC)',
    dept: 'Urban Development Dept., Govt. of Karnataka'
  }, {
    district: 'Dakshina Kannada (Mangaluru)',
    pincode: '575001',
    lat: 12.9141,
    lng: 74.8560,
    ulb: 'Mangaluru City Corporation',
    dept: 'Urban Development Dept., Govt. of Karnataka'
  }],
  'Tamil Nadu': [{
    district: 'Chennai',
    pincode: '600001',
    lat: 13.0827,
    lng: 80.2707,
    ulb: 'Greater Chennai Corporation (GCC)',
    dept: 'Municipal Admin. & Water Supply Dept., Govt. of Tamil Nadu'
  }, {
    district: 'Coimbatore',
    pincode: '641001',
    lat: 11.0168,
    lng: 76.9558,
    ulb: 'Coimbatore City Municipal Corporation (CCMC)',
    dept: 'Municipal Admin. & Water Supply Dept., Govt. of Tamil Nadu'
  }, {
    district: 'Madurai',
    pincode: '625001',
    lat: 9.9252,
    lng: 78.1198,
    ulb: 'Madurai Municipal Corporation',
    dept: 'Municipal Admin. & Water Supply Dept., Govt. of Tamil Nadu'
  }],
  'Telangana': [{
    district: 'Hyderabad',
    pincode: '500001',
    lat: 17.3850,
    lng: 78.4867,
    ulb: 'Greater Hyderabad Municipal Corporation (GHMC)',
    dept: 'MA&UD Department, Govt. of Telangana'
  }, {
    district: 'Warangal',
    pincode: '506002',
    lat: 17.9689,
    lng: 79.5941,
    ulb: 'Greater Warangal Municipal Corporation (GWMC)',
    dept: 'MA&UD Department, Govt. of Telangana'
  }],
  'Uttar Pradesh': [{
    district: 'Lucknow',
    pincode: '226001',
    lat: 26.8467,
    lng: 80.9462,
    ulb: 'Lucknow Municipal Corporation (LMC)',
    dept: 'Department of Urban Development, Govt. of Uttar Pradesh'
  }, {
    district: 'Gautam Buddha Nagar (Noida)',
    pincode: '201301',
    lat: 28.5355,
    lng: 77.3910,
    ulb: 'New Okhla Industrial Development Authority (NOIDA)',
    dept: 'Department of Urban Development, Govt. of Uttar Pradesh'
  }, {
    district: 'Varanasi',
    pincode: '221001',
    lat: 25.3176,
    lng: 82.9739,
    ulb: 'Varanasi Municipal Corporation (Nagar Nigam)',
    dept: 'Department of Urban Development, Govt. of Uttar Pradesh'
  }, {
    district: 'Kanpur Nagar',
    pincode: '208001',
    lat: 26.4499,
    lng: 80.3319,
    ulb: 'Kanpur Municipal Corporation (KNN)',
    dept: 'Department of Urban Development, Govt. of Uttar Pradesh'
  }],
  'West Bengal': [{
    district: 'Kolkata',
    pincode: '700001',
    lat: 22.5726,
    lng: 88.3639,
    ulb: 'Kolkata Municipal Corporation (KMC)',
    dept: 'Urban Development & Municipal Affairs, Govt. of West Bengal'
  }, {
    district: 'Howrah',
    pincode: '711101',
    lat: 22.5958,
    lng: 88.2636,
    ulb: 'Howrah Municipal Corporation (HMC)',
    dept: 'Urban Development & Municipal Affairs, Govt. of West Bengal'
  }],
  'Gujarat': [{
    district: 'Ahmedabad',
    pincode: '380001',
    lat: 23.0225,
    lng: 72.5714,
    ulb: 'Amdavad Municipal Corporation (AMC)',
    dept: 'Urban Development Dept., Govt. of Gujarat'
  }, {
    district: 'Surat',
    pincode: '395003',
    lat: 21.1702,
    lng: 72.8311,
    ulb: 'Surat Municipal Corporation (SMC)',
    dept: 'Urban Development Dept., Govt. of Gujarat'
  }, {
    district: 'Vadodara',
    pincode: '390001',
    lat: 22.3072,
    lng: 73.1812,
    ulb: 'Vadodara Municipal Corporation (VMC)',
    dept: 'Urban Development Dept., Govt. of Gujarat'
  }],
  'Rajasthan': [{
    district: 'Jaipur',
    pincode: '302001',
    lat: 26.9124,
    lng: 75.7873,
    ulb: 'Jaipur Municipal Corporation Greater (JMC)',
    dept: 'Local Self Government Dept., Govt. of Rajasthan'
  }, {
    district: 'Udaipur',
    pincode: '313001',
    lat: 24.5854,
    lng: 73.7125,
    ulb: 'Udaipur Municipal Corporation',
    dept: 'Local Self Government Dept., Govt. of Rajasthan'
  }],
  'Madhya Pradesh': [{
    district: 'Indore',
    pincode: '452001',
    lat: 22.7196,
    lng: 75.8577,
    ulb: 'Indore Municipal Corporation (IMC)',
    dept: 'Urban Development & Housing Dept., Govt. of MP'
  }, {
    district: 'Bhopal',
    pincode: '462001',
    lat: 23.2599,
    lng: 77.4126,
    ulb: 'Bhopal Municipal Corporation (BMC)',
    dept: 'Urban Development & Housing Dept., Govt. of MP'
  }],
  'Bihar': [{
    district: 'Patna',
    pincode: '800001',
    lat: 25.5941,
    lng: 85.1376,
    ulb: 'Patna Municipal Corporation (PMC)',
    dept: 'Urban Development & Housing Dept., Govt. of Bihar'
  }],
  'Haryana': [{
    district: 'Gurugram',
    pincode: '122001',
    lat: 28.4595,
    lng: 77.0266,
    ulb: 'Municipal Corporation of Gurugram (MCG)',
    dept: 'Directorate of Urban Local Bodies, Govt. of Haryana'
  }, {
    district: 'Faridabad',
    pincode: '121001',
    lat: 28.4089,
    lng: 77.3178,
    ulb: 'Municipal Corporation Faridabad (MCF)',
    dept: 'Directorate of Urban Local Bodies, Govt. of Haryana'
  }],
  'Kerala': [{
    district: 'Ernakulam (Kochi)',
    pincode: '682001',
    lat: 9.9312,
    lng: 76.2673,
    ulb: 'Kochi Municipal Corporation',
    dept: 'Local Self Government Dept., Govt. of Kerala'
  }, {
    district: 'Thiruvananthapuram',
    pincode: '695001',
    lat: 8.5241,
    lng: 76.9366,
    ulb: 'Thiruvananthapuram Municipal Corporation',
    dept: 'Local Self Government Dept., Govt. of Kerala'
  }],
  'Odisha': [{
    district: 'Khordha (Bhubaneswar)',
    pincode: '751001',
    lat: 20.2961,
    lng: 85.8245,
    ulb: 'Bhubaneswar Municipal Corporation (BMC)',
    dept: 'Housing & Urban Development Dept., Govt. of Odisha'
  }],
  'Assam': [{
    district: 'Kamrup Metro (Guwahati)',
    pincode: '781001',
    lat: 26.1445,
    lng: 91.7362,
    ulb: 'Guwahati Municipal Corporation (GMC)',
    dept: 'Department of Housing & Urban Affairs, Govt. of Assam'
  }],
  'Andhra Pradesh': [{
    district: 'Visakhapatnam',
    pincode: '530001',
    lat: 17.6868,
    lng: 83.2185,
    ulb: 'Greater Visakhapatnam Municipal Corporation (GVMC)',
    dept: 'MA&UD Department, Govt. of Andhra Pradesh'
  }],
  'Arunachal Pradesh': [{
    district: 'Papum Pare (Itanagar)',
    pincode: '791111',
    lat: 27.0844,
    lng: 93.6053,
    ulb: 'Itanagar Municipal Corporation (IMC)',
    dept: 'Dept. of Urban Development, Govt. of Arunachal Pradesh'
  }],
  'Chhattisgarh': [{
    district: 'Raipur',
    pincode: '492001',
    lat: 21.2514,
    lng: 81.6296,
    ulb: 'Raipur Municipal Corporation (RMC)',
    dept: 'Urban Administration Dept., Govt. of Chhattisgarh'
  }],
  'Goa': [{
    district: 'North Goa (Panaji)',
    pincode: '403001',
    lat: 15.4909,
    lng: 73.8278,
    ulb: 'Corporation of the City of Panaji (CCP)',
    dept: 'Directorate of Municipal Admin., Govt. of Goa'
  }],
  'Himachal Pradesh': [{
    district: 'Shimla',
    pincode: '171001',
    lat: 31.1048,
    lng: 77.1734,
    ulb: 'Municipal Corporation Shimla',
    dept: 'Urban Development Dept., Govt. of Himachal Pradesh'
  }],
  'Jharkhand': [{
    district: 'Ranchi',
    pincode: '834001',
    lat: 23.3441,
    lng: 85.3096,
    ulb: 'Ranchi Municipal Corporation (RMC)',
    dept: 'Urban Development & Housing Dept., Govt. of Jharkhand'
  }],
  'Manipur': [{
    district: 'Imphal West',
    pincode: '795001',
    lat: 24.8170,
    lng: 93.9368,
    ulb: 'Imphal Municipal Corporation',
    dept: 'MAHUD Dept., Govt. of Manipur'
  }],
  'Meghalaya': [{
    district: 'East Khasi Hills (Shillong)',
    pincode: '793001',
    lat: 25.5788,
    lng: 91.8933,
    ulb: 'Shillong Municipal Board',
    dept: 'Urban Affairs Dept., Govt. of Meghalaya'
  }],
  'Mizoram': [{
    district: 'Aizawl',
    pincode: '796001',
    lat: 23.7271,
    lng: 92.7176,
    ulb: 'Aizawl Municipal Corporation',
    dept: 'UD&PA Dept., Govt. of Mizoram'
  }],
  'Nagaland': [{
    district: 'Kohima',
    pincode: '797001',
    lat: 25.6751,
    lng: 94.1086,
    ulb: 'Kohima Municipal Council',
    dept: 'Municipal Affairs Dept., Govt. of Nagaland'
  }],
  'Sikkim': [{
    district: 'Gangtok',
    pincode: '737101',
    lat: 27.3314,
    lng: 88.6138,
    ulb: 'Gangtok Municipal Corporation',
    dept: 'Urban Development Dept., Govt. of Sikkim'
  }],
  'Tripura': [{
    district: 'West Tripura (Agartala)',
    pincode: '799001',
    lat: 23.8315,
    lng: 91.2868,
    ulb: 'Agartala Municipal Corporation',
    dept: 'Urban Development Dept., Govt. of Tripura'
  }],
  'Uttarakhand': [{
    district: 'Dehradun',
    pincode: '248001',
    lat: 30.3165,
    lng: 78.0322,
    ulb: 'Dehradun Municipal Corporation',
    dept: 'Urban Development Directorate, Govt. of Uttarakhand'
  }],
  'Andaman & Nicobar Islands': [{
    district: 'South Andaman (Sri Vijaya Puram)',
    pincode: '744101',
    lat: 11.6234,
    lng: 92.7265,
    ulb: 'Sri Vijaya Puram Municipal Council',
    dept: 'A&N Administration Municipal Dept.'
  }],
  'Dadra & Nagar Haveli and Daman & Diu': [{
    district: 'Daman',
    pincode: '396210',
    lat: 20.3974,
    lng: 72.8328,
    ulb: 'Daman Municipal Council',
    dept: 'UT Municipal Administration Dept.'
  }],
  'Jammu & Kashmir': [{
    district: 'Srinagar',
    pincode: '190001',
    lat: 34.0837,
    lng: 74.7973,
    ulb: 'Srinagar Municipal Corporation (SMC)',
    dept: 'Housing & Urban Dev. Dept., J&K'
  }, {
    district: 'Jammu',
    pincode: '180001',
    lat: 32.7266,
    lng: 74.8570,
    ulb: 'Jammu Municipal Corporation (JMC)',
    dept: 'Housing & Urban Dev. Dept., J&K'
  }],
  'Ladakh': [{
    district: 'Leh',
    pincode: '194101',
    lat: 34.1526,
    lng: 77.5771,
    ulb: 'Municipal Committee Leh',
    dept: 'Housing & Urban Dev. Dept., UT Ladakh'
  }],
  'Lakshadweep': [{
    district: 'Kavaratti',
    pincode: '682555',
    lat: 10.5593,
    lng: 72.6358,
    ulb: 'Lakshadweep Island Civic Authority',
    dept: 'UT Administration, Lakshadweep'
  }],
  'Puducherry': [{
    district: 'Puducherry',
    pincode: '605001',
    lat: 11.9416,
    lng: 79.8083,
    ulb: 'Puducherry Municipality',
    dept: 'Local Administration Dept., Govt. of Puducherry'
  }]
};
function resolvePanIndiaJurisdiction({
  state,
  district,
  pincode,
  lat,
  lng
}) {
  const flat = [];
  Object.entries(INDIA_JURISDICTION_CATALOG).forEach(([st, items]) => {
    items.forEach(item => flat.push({
      state: st,
      ...item
    }));
  });

  // GPS nearest match across registered ULB hubs if lat/lng provided without explicit district
  if (lat !== undefined && lng !== undefined && !district) {
    let best = flat[0];
    let bestD = Infinity;
    for (const u of flat) {
      const dLat = (lat - u.lat) * 111;
      const dLng = (lng - u.lng) * 95;
      const dKm = Math.sqrt(dLat * dLat + dLng * dLng);
      if (dKm < bestD) {
        bestD = dKm;
        best = u;
      }
    }
    return {
      state: state || best.state,
      district: best.district,
      pincode: pincode || best.pincode,
      lat: Number(lat),
      lng: Number(lng),
      municipalCorp: bestD < 85 ? best.ulb : `${best.district.split('(')[0].trim()} Municipal Corporation / ULB`,
      department: best.dept,
      autoLinked: true
    };
  }
  const cleanPin = String(pincode || '').trim();
  const cleanDist = String(district || '').trim();
  const cleanState = String(state || '').trim();
  let matched = null;
  if (cleanPin.length >= 3) {
    matched = flat.find(u => u.pincode === cleanPin) || flat.find(u => u.pincode.slice(0, 3) === cleanPin.slice(0, 3));
  }
  if (!matched && cleanDist) {
    const low = cleanDist.toLowerCase();
    matched = flat.find(u => u.district.toLowerCase().includes(low) || low.includes(u.district.toLowerCase().split('(')[0].trim()));
  }
  if (!matched && cleanState && INDIA_JURISDICTION_CATALOG[cleanState]) {
    matched = {
      state: cleanState,
      ...INDIA_JURISDICTION_CATALOG[cleanState][0]
    };
  }
  if (!matched) matched = flat[0];
  const finalState = cleanState || matched.state;
  const finalDist = cleanDist || matched.district;
  const sameHub = finalDist.toLowerCase().includes(matched.district.toLowerCase().split('(')[0].trim()) || matched.district.toLowerCase().includes(finalDist.toLowerCase());
  return {
    state: finalState,
    district: finalDist,
    pincode: cleanPin || matched.pincode,
    lat: lat !== undefined ? Number(lat) : matched.lat,
    lng: lng !== undefined ? Number(lng) : matched.lng,
    municipalCorp: sameHub ? matched.ulb : `${finalDist.split('(')[0].trim()} Municipal Corporation (Nagar Nigam)`,
    department: sameHub ? matched.dept : `Department of Municipal Administration & Urban Development, Govt. of ${finalState}`,
    autoLinked: true
  };
}
const GLOBAL_NAV_SEARCH_INDEX = [{
  id: 'home',
  label: 'Portal Home & Citizen Overview',
  section: 'PORTAL HOME',
  keywords: 'home overview hero civic impact sectors stats',
  view: 'home',
  icon: 'Home'
}, {
  id: 'report',
  label: 'Citizen & Field Report Desk (3-Step Form)',
  section: 'CITIZEN & FIELD REPORT DESK',
  keywords: 'report grievance submit complaint photo crater road street light water drainage',
  view: 'report',
  icon: 'FilePlus2'
}, {
  id: 'report_qr',
  label: 'Step 1: Evidence Photo & Asset QR Tag Pre-Fill',
  section: 'CITIZEN & FIELD REPORT DESK',
  keywords: 'upload compress photo qr tag scan TAG-SL-402',
  view: 'report',
  icon: 'Camera'
}, {
  id: 'report_voice',
  label: 'Step 3: Hindi / Punjabi / English Voice Reporting',
  section: 'CITIZEN & FIELD REPORT DESK',
  keywords: 'voice speech speak mic hindi punjabi dictation',
  view: 'help',
  icon: 'Mic'
}, {
  id: 'track',
  label: 'Track Grievance ID & 6-Stage Verification',
  section: 'CITIZEN & FIELD REPORT DESK',
  keywords: 'track status ticket CIV-84920 ND-2026 rate fix whatsapp share timeline',
  view: 'track',
  icon: 'Search'
}, {
  id: 'pick_spot',
  label: 'Pick Location on OpenStreetMap',
  section: 'CITIZEN & FIELD REPORT DESK',
  keywords: 'pick location pin coordinates map search',
  view: 'pick_spot',
  icon: 'MapPin'
}, {
  id: 'my_reports',
  label: 'My Submitted Grievances & Offline Sync',
  section: 'CITIZEN & FIELD REPORT DESK',
  keywords: 'my grievances history offline synced',
  view: 'my_reports',
  icon: 'FolderCheck'
}, {
  id: 'officer',
  label: 'Municipal Command & Triage Dashboard',
  section: 'MUNICIPAL COMMAND & TRIAGE',
  keywords: 'officer municipal command triage queue split view priority score critical',
  view: 'officer',
  icon: 'LayoutDashboard',
  requiresOfficer: true
}, {
  id: 'officer_ba',
  label: 'Before vs After Photo Proof Verification & SLA Audit',
  section: 'MUNICIPAL COMMAND & TRIAGE',
  keywords: 'before after slider proof anti fake fix verify sla misuse reopen audit',
  view: 'officer',
  icon: 'ShieldCheck',
  requiresOfficer: true
}, {
  id: 'analytics',
  label: 'Ward Analytics & Crew Workload Dashboard',
  section: 'MUNICIPAL COMMAND & TRIAGE',
  keywords: 'analytics charts kpi crew workload category stats export csv',
  view: 'analytics',
  icon: 'BarChart3',
  requiresOfficer: true
}, {
  id: 'insights',
  label: 'Drishti AI Officer Search & Insights',
  section: 'MUNICIPAL COMMAND & TRIAGE',
  keywords: 'insights ai search filter hotspots school hospital',
  view: 'insights',
  icon: 'Sparkles',
  requiresOfficer: true
}, {
  id: 'patrol',
  label: 'Field Patrol (~300m Zone Batches & Route Map)',
  section: 'FIELD PATROL',
  keywords: 'field patrol zone batches 300m stops crew checklist directions',
  view: 'patrol',
  icon: 'Route',
  requiresOfficer: true
}, {
  id: 'map',
  label: 'Live National Issue Map & 200m Sensitive Zones',
  section: 'NATIONAL MAP & ZONES',
  keywords: 'live map heatmap sensitive zones 200m schools hospitals pin legend',
  view: 'map',
  icon: 'Map'
}, {
  id: 'qr_scan',
  label: 'Asset QR Scanner (Camera & Photo Decode)',
  section: 'AI, QR & SUPPORT',
  keywords: 'asset qr scan code sticker street pole',
  view: 'qr_scan',
  icon: 'QrCode'
}, {
  id: 'print_qr',
  label: 'Print Asset QR Tags (Municipal A4 Stickers)',
  section: 'AI, QR & SUPPORT',
  keywords: 'print qr tags sheet labels municipal pole',
  view: 'print_qr',
  icon: 'Printer',
  requiresOfficer: true
}, {
  id: 'drishti',
  label: 'Drishti AI Assistant (Draft, Query, Status)',
  section: 'AI, QR & SUPPORT',
  keywords: 'drishti ai chatbot assistant draft polish',
  action: 'drishti',
  icon: 'MessageSquare'
}, {
  id: 'help',
  label: 'Tutorial, Tour & Voice Settings',
  section: 'AI, QR & SUPPORT',
  keywords: 'tutorial guide tour voice input language help',
  view: 'help',
  icon: 'Compass'
}, {
  id: 'feedback',
  label: 'Citizen Feedback & Nodal Support Email',
  section: 'AI, QR & SUPPORT',
  keywords: 'feedback bug review support@nagardrishti.gov.in',
  view: 'feedback',
  icon: 'MessageCircle'
}, {
  id: 'jurisdiction',
  label: 'Set State, District, Pincode & Municipal Corp',
  section: 'LOGIN & LOCATION LINK',
  keywords: 'location permission gps state district pincode municipal corporation india nationwide login',
  action: 'location',
  icon: 'Globe2'
}];

// ========================================================
// GOVERNMENT APP SHELL HEADER, GLOBAL SEARCH & EXPANDABLE SIDEBAR
// ========================================================

function TopBar({
  lang,
  setLang,
  fontSize,
  onIncreaseFontSize,
  onDecreaseFontSize,
  onResetFontSize,
  highContrast,
  setHighContrast,
  darkMode,
  setDarkMode,
  currentUser,
  jurisdiction,
  onOpenJurisdiction,
  onOpenLogin,
  onNavigate,
  onOpenDrishti,
  onOpenMobileMenu,
  mobileMenuOpen,
  issues,
  t
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchBoxRef = useRef(null);
  const navT = t?.nav || {};
  const isOfficer = currentUser && currentUser.role === 'officer';
  useEffect(() => {
    const onDocClick = e => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Build unified search results across Sections/Features, Live Tickets, and Indian Cities
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return GLOBAL_NAV_SEARCH_INDEX.slice(0, 6).map(item => ({
      kind: 'nav',
      ...item
    }));
    const navHits = GLOBAL_NAV_SEARCH_INDEX.filter(item => item.label.toLowerCase().includes(q) || item.section.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q)).slice(0, 5).map(item => ({
      kind: 'nav',
      ...item
    }));
    const ticketHits = (issues || []).filter(iss => iss.id.toLowerCase().includes(q) || (iss.title_en || '').toLowerCase().includes(q) || (iss.location_en || '').toLowerCase().includes(q) || (iss.ward_en || '').toLowerCase().includes(q)).slice(0, 3).map(iss => ({
      kind: 'ticket',
      id: `tk-${iss.id}`,
      ticketId: iss.id,
      label: `${iss.id} — ${getLoc(iss, 'title', lang)}`,
      section: `${iss.category} · ${getLoc(iss, 'location', lang)}`,
      icon: 'Ticket'
    }));
    const cityHits = [];
    Object.entries(INDIA_JURISDICTION_CATALOG).forEach(([st, items]) => {
      items.forEach(item => {
        if (st.toLowerCase().includes(q) || item.district.toLowerCase().includes(q) || item.ulb.toLowerCase().includes(q) || item.pincode.includes(q)) {
          cityHits.push({
            kind: 'city',
            id: `ct-${st}-${item.pincode}`,
            label: `${item.district}, ${st} (${item.pincode})`,
            section: `Auto-Link ULB: ${item.ulb}`,
            payload: {
              state: st,
              ...item
            },
            icon: 'MapPin'
          });
        }
      });
    });
    return [...navHits, ...ticketHits, ...cityHits.slice(0, 3)].slice(0, 8);
  }, [searchQuery, issues, lang]);
  const handleSelectSearchResult = res => {
    setSearchOpen(false);
    setMobileSearchOpen(false);
    setSearchQuery('');
    if (res.kind === 'ticket') {
      onNavigate('track', res.ticketId);
    } else if (res.kind === 'city') {
      onOpenJurisdiction(res.payload);
    } else if (res.action === 'drishti') {
      onOpenDrishti();
    } else if (res.action === 'location') {
      onOpenJurisdiction();
    } else if (res.view) {
      onNavigate(res.view, res.extraParam || null);
    }
  };
  return /*#__PURE__*/React.createElement("header", {
    className: "fixed top-0 left-0 right-0 z-40 shadow-sm no-print bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-1 w-full flex"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-[#FF671F]"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-white"
  }), /*#__PURE__*/React.createElement("div", {
    className: "h-full flex-1 bg-[#138808]"
  })), /*#__PURE__*/React.createElement("div", {
    className: "h-8 bg-[#082842] text-white px-2.5 sm:px-5 flex items-center justify-between gap-2 text-[11px] border-b border-white/10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full bg-[#FF671F] shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold tracking-wide uppercase truncate hidden lg:inline"
  }, t?.common?.govOfIndia || 'Government of India', " \xB7 ", t?.common?.ministry || 'Ministry of Housing & Urban Affairs'), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold tracking-wide uppercase lg:hidden shrink-0 text-[10px]"
  }, "GOV OF INDIA"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400 hidden sm:inline"
  }, "|"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenJurisdiction(),
    className: "flex items-center gap-1.5 bg-[#0B3B60] hover:bg-[#144D7A] text-white px-2.5 py-0.5 rounded border border-white/20 transition cursor-pointer min-w-0 max-w-[165px] sm:max-w-[340px] lg:max-w-[460px]",
    title: "Set India State, District & Pincode to auto-link Municipal Corporation",
    "data-tooltip": "Change State / District / ULB",
    "aria-label": "Active Municipal Jurisdiction"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MapPin",
    size: 11,
    className: "text-[#FF671F] shrink-0"
  }), /*#__PURE__*/React.createElement("span", {
    className: "truncate font-semibold text-[10px] sm:text-[11px]"
  }, jurisdiction?.district?.split('(')[0].trim() || 'Phagwara', ", ", jurisdiction?.state || 'Punjab', " (", jurisdiction?.pincode || '144401', ")"), /*#__PURE__*/React.createElement("span", {
    className: "hidden md:inline text-emerald-300 truncate"
  }, "\xB7 ", jurisdiction?.municipalCorp?.split('(')[0].trim() || 'MC Phagwara'))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 sm:gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center bg-[#0B3B60] rounded border border-white/20 px-0.5",
    role: "group",
    "aria-label": "Font size controls"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onDecreaseFontSize,
    disabled: fontSize <= 14,
    className: "px-1 sm:px-1.5 py-0.5 text-[10px] font-semibold text-slate-100 hover:text-[#FF671F] disabled:opacity-40 cursor-pointer",
    "aria-label": "Smaller text",
    title: "Smaller text"
  }, "A-"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onResetFontSize,
    className: `px-1 sm:px-1.5 py-0.5 text-[10px] font-semibold rounded cursor-pointer ${fontSize === 16 ? 'bg-white text-[#082842]' : 'text-slate-100 hover:text-[#FF671F]'}`,
    "aria-label": "Reset text size",
    title: "Reset text size"
  }, "A"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onIncreaseFontSize,
    disabled: fontSize >= 22,
    className: "px-1 sm:px-1.5 py-0.5 text-[10px] font-semibold text-slate-100 hover:text-[#FF671F] disabled:opacity-40 cursor-pointer",
    "aria-label": "Larger text",
    title: "Larger text"
  }, "A+")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setDarkMode(prev => !prev),
    className: "hidden sm:inline-flex items-center gap-1 bg-[#0B3B60] hover:bg-[#144D7A] px-2 py-0.5 rounded border border-white/20 text-[10px] font-semibold cursor-pointer",
    "aria-label": "Toggle dark mode",
    title: "Switch light / dark theme"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: darkMode ? 'Sun' : 'Moon',
    size: 11
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden md:inline"
  }, darkMode ? 'Light' : 'Dark')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setHighContrast(prev => !prev),
    className: `p-1 sm:px-2 sm:py-0.5 rounded border text-[10px] font-semibold flex items-center gap-1 cursor-pointer ${highContrast ? 'bg-yellow-400 text-black border-yellow-300' : 'bg-[#0B3B60] text-slate-100 border-white/20 hover:border-yellow-400'}`,
    "aria-label": "Toggle high contrast",
    title: "WCAG High Contrast"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Contrast",
    size: 11
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden lg:inline"
  }, "Contrast")), /*#__PURE__*/React.createElement("select", {
    value: lang,
    onChange: e => setLang(e.target.value),
    className: "bg-[#0B3B60] text-white border border-[#FF671F]/80 rounded text-[10px] sm:text-[11px] font-semibold px-1.5 py-0.5 w-[64px] sm:w-auto cursor-pointer focus:outline-none",
    "aria-label": "Select portal language",
    title: "Switch portal language (English, Hindi, Punjabi)"
  }, /*#__PURE__*/React.createElement("option", {
    value: "en"
  }, "English"), /*#__PURE__*/React.createElement("option", {
    value: "hi"
  }, "\u0939\u093F\u0928\u094D\u0926\u0940"), /*#__PURE__*/React.createElement("option", {
    value: "pa"
  }, "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40")))), /*#__PURE__*/React.createElement("div", {
    className: "h-14 bg-white border-b border-[#D9E2EC] px-2 sm:px-5 flex items-center justify-between gap-1.5 sm:gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 md:flex-initial"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenMobileMenu,
    className: "md:hidden w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg text-[#0B3B60] hover:bg-slate-100 border border-slate-200 cursor-pointer shrink-0",
    "aria-label": "Toggle navigation menu",
    "aria-expanded": mobileMenuOpen,
    title: "Open portal navigation menu"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: mobileMenuOpen ? 'X' : 'Menu',
    size: 16
  })), /*#__PURE__*/React.createElement("a", {
    href: "/",
    onClick: e => {
      e.preventDefault();
      onNavigate('home');
    },
    className: "flex items-center gap-1.5 sm:gap-2 no-underline rounded-lg py-1 pr-1 hover:bg-slate-50 transition focus:outline-none focus:ring-2 focus:ring-[#0B3B60] min-w-0",
    "aria-label": "NagarDrishti Home",
    title: "Return to NagarDrishti Portal Home"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-5 h-6 sm:w-8 sm:h-9 flex items-center justify-center shrink-0"
  }, /*#__PURE__*/React.createElement(NationalEmblemLogo, {
    className: "w-5 h-6 sm:w-6 sm:h-8",
    showMotto: false
  })), /*#__PURE__*/React.createElement("div", {
    className: "leading-tight min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs sm:text-base font-semibold text-[#0B3B60] tracking-tight whitespace-nowrap truncate"
  }, "Nagar Drishti"), /*#__PURE__*/React.createElement("span", {
    className: "hidden lg:inline-block text-[11px] font-semibold text-[#FF671F] bg-orange-50 px-2 py-0.5 rounded border border-orange-200"
  }, "\u0928\u0917\u0930 \u0926\u0943\u0937\u094D\u091F\u093F")), /*#__PURE__*/React.createElement("span", {
    className: "hidden xl:block text-[10px] text-slate-500 font-semibold"
  }, "Smart Public Infrastructure Portal \xB7 ", jurisdiction?.municipalCorp?.split('(')[0].trim() || 'All India ULB Grid')))), /*#__PURE__*/React.createElement("div", {
    ref: searchBoxRef,
    className: "hidden md:block flex-1 max-w-md relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative flex items-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Search",
    size: 15,
    className: "text-slate-400 absolute left-3 pointer-events-none"
  }), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchQuery,
    onFocus: () => setSearchOpen(true),
    onChange: e => {
      setSearchQuery(e.target.value);
      setSearchOpen(true);
    },
    placeholder: navT.searchPlaceholder || 'Search desks, features, tickets (CIV-84920), or cities...',
    "aria-label": "Global portal search",
    className: "w-full bg-[#F4F7FA] hover:bg-white focus:bg-white border border-[#D9E2EC] focus:border-[#0B3B60] rounded-xl pl-9 pr-8 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B3B60]/20 transition"
  }), searchQuery && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setSearchQuery(''),
    className: "absolute right-2.5 text-slate-400 hover:text-slate-700 cursor-pointer",
    "aria-label": "Clear search"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 13
  }))), searchOpen && /*#__PURE__*/React.createElement("div", {
    className: "absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl border border-[#D9E2EC] shadow-xl overflow-hidden z-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3 py-1.5 bg-slate-50 border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-500 flex justify-between"
  }, /*#__PURE__*/React.createElement("span", null, "Quick Navigation & Search"), /*#__PURE__*/React.createElement("span", null, searchResults.length, " results")), searchResults.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "p-4 text-xs text-slate-500 text-center"
  }, "No matching features, tickets, or cities found.") : /*#__PURE__*/React.createElement("div", {
    className: "max-h-72 overflow-y-auto divide-y divide-slate-100"
  }, searchResults.map(item => /*#__PURE__*/React.createElement("button", {
    key: item.id,
    type: "button",
    onClick: () => handleSelectSearchResult(item),
    className: "w-full text-left px-3.5 py-2.5 hover:bg-blue-50/70 transition flex items-center justify-between gap-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#0B3B60] flex items-center justify-center shrink-0"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: item.icon || 'ArrowRight',
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-900 block truncate"
  }, item.label), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-500 block truncate"
  }, item.section))), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ChevronRight",
    size: 14,
    className: "text-slate-400 shrink-0"
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1 sm:gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMobileSearchOpen(o => !o),
    className: "md:hidden w-7 h-7 flex items-center justify-center rounded-lg bg-[#F4F7FA] text-[#0B3B60] border border-[#D9E2EC] cursor-pointer",
    "aria-label": "Open mobile search",
    title: "Search features or tickets"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Search",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('qr_scan'),
    className: "w-7 h-7 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 flex items-center justify-center rounded-lg bg-[#F4F7FA] hover:bg-slate-200/70 text-[#0B3B60] border border-[#D9E2EC] text-xs font-semibold sm:gap-1.5 transition cursor-pointer",
    title: "Scan Municipal Asset QR Sticker or Print QR Sheets",
    "data-tooltip": "Asset QR Hub",
    "aria-label": "Asset QR"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "QrCode",
    size: 14,
    className: "text-[#FF671F]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, navT.assetQrBtn || 'Asset QR')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('feedback'),
    className: "w-7 h-7 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 flex items-center justify-center rounded-lg bg-[#F4F7FA] hover:bg-slate-200/70 text-[#0B3B60] border border-[#D9E2EC] text-xs font-semibold sm:gap-1.5 transition cursor-pointer",
    title: "Send feedback to nodal officer",
    "data-tooltip": "Citizen Feedback",
    "aria-label": "Feedback"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MessageCircle",
    size: 14,
    className: "text-[#138808]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, navT.feedbackBtn || 'Feedback')), currentUser ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate(isOfficer ? 'officer' : 'my_reports'),
    className: "px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-lg bg-[#EFF6FF] text-[#0B3B60] border border-blue-200 text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-blue-100 transition max-w-[72px] sm:max-w-[180px]",
    title: `Signed in as ${currentUser.name} · ${jurisdiction?.municipalCorp || 'All India'}`,
    "data-tooltip": "View active workspace",
    "aria-label": "Account"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline-flex"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: isOfficer ? 'ShieldCheck' : 'UserCheck',
    size: 14,
    className: "text-[#FF671F] shrink-0"
  })), /*#__PURE__*/React.createElement("span", {
    className: "truncate"
  }, isOfficer ? 'Officer' : currentUser.name.split(' ')[0])) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenLogin('citizen'),
    className: "px-2 sm:px-4 py-1 sm:py-1.5 rounded-lg bg-[#0B3B60] hover:bg-[#082842] text-white text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 transition shadow-sm cursor-pointer border border-[#0B3B60]",
    title: "Citizen & Officer Login + Nationwide Location Link",
    "data-tooltip": "Login & Set City",
    "aria-label": "Citizen Login"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline-flex"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "LogIn",
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, navT.citizenLogin || 'Citizen Login'), /*#__PURE__*/React.createElement("span", {
    className: "sm:hidden"
  }, "Login")))), mobileSearchOpen && /*#__PURE__*/React.createElement("div", {
    className: "md:hidden bg-white border-b border-[#D9E2EC] px-3 py-2.5 space-y-2 shadow-md"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative flex items-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Search",
    size: 14,
    className: "text-slate-400 absolute left-3"
  }), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    placeholder: "Search feature, ticket (CIV-84920), or city...",
    className: "w-full bg-[#F4F7FA] border border-[#D9E2EC] rounded-lg pl-8 pr-8 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMobileSearchOpen(false),
    className: "absolute right-2.5 text-slate-500 cursor-pointer",
    "aria-label": "Close mobile search"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "max-h-56 overflow-y-auto divide-y divide-slate-100 rounded-lg border border-slate-200"
  }, searchResults.map(item => /*#__PURE__*/React.createElement("button", {
    key: item.id,
    type: "button",
    onClick: () => handleSelectSearchResult(item),
    className: "w-full text-left px-3 py-2 text-xs hover:bg-blue-50 flex items-center justify-between gap-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900 block truncate"
  }, item.label), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-slate-500 block truncate"
  }, item.section)), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ChevronRight",
    size: 13,
    className: "text-slate-400 shrink-0"
  }))))));
}

// ========================================================
// STRUCTURED EXPANDABLE GOVERNMENT SIDEBAR WITH DESK SECTIONS
// ========================================================
function SidebarNav({
  activeView,
  onNavigate,
  onOpenDrishti,
  onOpenJurisdiction,
  collapsed,
  setCollapsed,
  mobileMenuOpen,
  setMobileMenuOpen,
  currentUser,
  jurisdiction,
  onLogout,
  t
}) {
  const isOfficer = currentUser && currentUser.role === 'officer';
  const navT = t?.nav || {};

  // Keep Citizen Desk, Municipal Command & Triage, Field Patrol open clearly so users see sections immediately
  const [expandedDesks, setExpandedDesks] = useState({
    citizen_desk: true,
    command_triage: true,
    field_patrol: true,
    map_zones: true,
    support_ai: true
  });
  const toggleDesk = deskId => {
    setExpandedDesks(prev => ({
      ...prev,
      [deskId]: !prev[deskId]
    }));
  };
  const desks = [{
    id: 'portal_home',
    type: 'single',
    view: 'home',
    icon: 'Home',
    label: navT.portalOverview || 'National Overview',
    tip: 'Official Home, KPIs, Citizen Impact & Sector Explorer'
  }, {
    id: 'citizen_desk',
    label: navT.deskCitizen || 'Citizen & Field Report Desk',
    icon: 'FilePlus2',
    accent: 'text-orange-300',
    sections: [{
      id: 'report',
      icon: 'Camera',
      label: navT.reportProblem || 'Report a Grievance',
      tip: 'Step 1 Photo/QR · Step 2 Pin · Step 3 Voice & Submit'
    }, {
      id: 'track',
      icon: 'Search',
      label: navT.checkStatus || 'Track Grievance ID',
      tip: '6-Stage Timeline, Share & Rate the Fix'
    }, {
      id: 'pick_spot',
      icon: 'MapPin',
      label: navT.pickSpot || 'Pick Location Pin',
      tip: 'Exact OpenStreetMap coordinate selector'
    }, {
      id: 'my_reports',
      icon: 'FolderCheck',
      label: navT.myReports || 'My Grievances',
      tip: 'Track your submitted tickets & offline sync'
    }]
  }, {
    id: 'command_triage',
    label: navT.deskCommand || 'Municipal Command & Triage',
    icon: 'LayoutDashboard',
    accent: 'text-amber-300',
    badge: isOfficer ? 'ACTIVE' : 'OFFICER',
    sections: [{
      id: 'officer',
      icon: 'ListFilter',
      label: navT.officerDashboard || 'Command & Triage Queue',
      tip: 'Priority queue, Split Map & Context Score'
    }, {
      id: 'analytics',
      icon: 'BarChart3',
      label: navT.analytics || 'Ward Analytics & Workload',
      tip: 'KPI cards, sector counts & team load'
    }, {
      id: 'insights',
      icon: 'Sparkles',
      label: navT.drishtiInsights || 'Drishti AI Insights',
      tip: 'Natural-language AI triage search & hotspots'
    }]
  }, {
    id: 'field_patrol',
    label: navT.deskPatrol || 'Field Patrol',
    icon: 'Route',
    accent: 'text-emerald-300',
    badge: isOfficer ? 'LIVE' : 'CREW',
    sections: [{
      id: 'patrol',
      icon: 'Navigation',
      label: navT.fieldWork || 'Zone Route Batches (~300m)',
      tip: 'Grouped crew repair stops & dispatch map'
    }]
  }, {
    id: 'map_zones',
    label: navT.deskMap || 'National Map & Zones',
    icon: 'Map',
    accent: 'text-sky-300',
    sections: [{
      id: 'map',
      icon: 'Globe2',
      label: navT.mapOfIssues || 'Live National Issue Map',
      tip: 'Severity tier pins & 200m sensitive zones'
    }]
  }, {
    id: 'support_ai',
    label: navT.deskSupport || 'AI, QR & Support',
    icon: 'QrCode',
    accent: 'text-slate-300',
    sections: [{
      id: 'drishti',
      icon: 'MessageSquare',
      label: navT.askDrishti || 'Ask Drishti AI',
      tip: 'Draft formal grievance or query triage',
      isDrishti: true
    }, {
      id: 'qr_scan',
      icon: 'QrCode',
      label: navT.scanQr || 'Asset QR Scanner',
      tip: 'Camera or upload QR tag lookup'
    }, {
      id: 'print_qr',
      icon: 'Printer',
      label: navT.printQr || 'Print QR Tags',
      tip: 'Generate printable A4 municipal tags'
    }, {
      id: 'help',
      icon: 'Compass',
      label: navT.takeTour || 'Guide & Voice Settings',
      tip: 'Interactive tour, SLA guide & EN/HI/PA voice'
    }, {
      id: 'feedback',
      icon: 'MessageCircle',
      label: navT.shareFeedback || 'Feedback & Nodal Desk',
      tip: 'Send portal feedback to support email'
    }]
  }];
  const handleSelectSection = sec => {
    setMobileMenuOpen(false);
    if (sec.isDrishti) {
      onOpenDrishti();
    } else {
      onNavigate(sec.id);
    }
  };
  const renderSidebarBody = (isMobileDrawer = false) => {
    const isIconOnly = !isMobileDrawer && collapsed;
    return /*#__PURE__*/React.createElement("div", {
      className: "flex flex-col h-full justify-between overflow-y-auto custom-scrollbar py-3 px-2.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "space-y-2.5"
    }, !isMobileDrawer && /*#__PURE__*/React.createElement("div", {
      className: `flex items-center ${isIconOnly ? 'justify-center' : 'justify-between px-2 pb-1 border-b border-white/10'}`
    }, !isIconOnly && /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] uppercase tracking-wider text-slate-300 font-semibold"
    }, isOfficer ? 'Officer Command Shell' : 'Portal Navigation'), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setCollapsed(prev => !prev),
      className: "p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer",
      title: isIconOnly ? 'Expand sidebar' : 'Collapse sidebar to icons',
      "aria-label": isIconOnly ? 'Expand sidebar' : 'Collapse sidebar'
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: isIconOnly ? 'PanelLeftOpen' : 'PanelLeftClose',
      size: 16
    }))), desks.map(desk => {
      if (desk.type === 'single') {
        const isActive = activeView === desk.view;
        return /*#__PURE__*/React.createElement("button", {
          key: desk.id,
          type: "button",
          onClick: () => {
            setMobileMenuOpen(false);
            onNavigate(desk.view);
          },
          title: desk.tip,
          "aria-label": desk.label,
          className: `w-full flex items-center ${isIconOnly ? 'justify-center px-0 py-2.5' : 'gap-2.5 px-3 py-2.5'} rounded-xl text-sm transition cursor-pointer ${isActive ? 'bg-[#FF671F] text-white font-semibold shadow-sm' : 'text-slate-100 hover:bg-white/10 font-semibold'}`
        }, /*#__PURE__*/React.createElement(LucideIcon, {
          name: desk.icon,
          size: 17
        }), !isIconOnly && /*#__PURE__*/React.createElement("span", {
          className: "truncate"
        }, desk.label));
      }
      const isExpanded = Boolean(expandedDesks[desk.id]);
      const hasActiveChild = desk.sections.some(s => !s.isDrishti && activeView === s.id);
      return /*#__PURE__*/React.createElement("div", {
        key: desk.id,
        className: "space-y-1"
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        onClick: () => {
          if (isIconOnly) {
            handleSelectSection(desk.sections[0]);
          } else {
            toggleDesk(desk.id);
          }
        },
        title: desk.label,
        "aria-label": desk.label,
        className: `w-full flex items-center ${isIconOnly ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'} rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer ${hasActiveChild ? 'bg-white/15 text-white' : 'text-slate-200 hover:bg-white/10'}`
      }, /*#__PURE__*/React.createElement("span", {
        className: "flex items-center gap-2 min-w-0"
      }, /*#__PURE__*/React.createElement(LucideIcon, {
        name: desk.icon,
        size: 16,
        className: `${desk.accent || 'text-slate-300'} shrink-0`
      }), !isIconOnly && /*#__PURE__*/React.createElement("span", {
        className: "text-left leading-snug"
      }, desk.label)), !isIconOnly && /*#__PURE__*/React.createElement("span", {
        className: "flex items-center gap-1 shrink-0"
      }, /*#__PURE__*/React.createElement(LucideIcon, {
        name: isExpanded ? 'ChevronDown' : 'ChevronRight',
        size: 14,
        className: "text-slate-400"
      }))), !isIconOnly && isExpanded && /*#__PURE__*/React.createElement("div", {
        className: "pl-3 ml-2.5 border-l border-white/15 space-y-1 py-0.5"
      }, desk.sections.map(sec => {
        const active = !sec.isDrishti && activeView === sec.id;
        return /*#__PURE__*/React.createElement("button", {
          key: sec.id,
          type: "button",
          onClick: () => handleSelectSection(sec),
          title: sec.tip,
          "aria-label": sec.label,
          "aria-current": active ? 'page' : undefined,
          className: `w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition cursor-pointer ${active ? 'bg-[#2563EB] text-white font-semibold shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white font-normal'}`
        }, /*#__PURE__*/React.createElement(LucideIcon, {
          name: sec.icon,
          size: 14,
          className: "shrink-0"
        }), /*#__PURE__*/React.createElement("span", {
          className: "truncate text-left"
        }, sec.label));
      })));
    })), /*#__PURE__*/React.createElement("div", {
      className: "pt-4 mt-4 border-t border-white/10 space-y-2.5"
    }, !isIconOnly && /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenJurisdiction();
      },
      className: "w-full text-left bg-[#0B3B60] hover:bg-[#134E7E] border border-white/15 rounded-xl p-3 space-y-1 transition cursor-pointer",
      title: "Click to update State, District, Pincode or GPS permission"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] uppercase tracking-wider text-emerald-300 font-semibold block"
    }, "Linked Municipal Body"), /*#__PURE__*/React.createElement("span", {
      className: "text-xs font-semibold text-white block leading-snug"
    }, jurisdiction?.municipalCorp || 'Municipal Corporation Phagwara'), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-slate-300 block"
    }, jurisdiction?.district?.split('(')[0].trim() || 'Phagwara', ", ", jurisdiction?.state || 'Punjab', " \xB7 PIN ", jurisdiction?.pincode || '144401')), !isIconOnly && /*#__PURE__*/React.createElement("div", {
      className: "px-2 text-[11px] text-slate-400"
    }, /*#__PURE__*/React.createElement("span", {
      className: "block text-slate-500"
    }, "Nodal Helpline & Email"), /*#__PURE__*/React.createElement("a", {
      href: "mailto:support@nagardrishti.gov.in",
      className: "text-blue-300 hover:text-white underline break-all"
    }, "support@nagardrishti.gov.in")), currentUser && /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => {
        setMobileMenuOpen(false);
        onLogout();
      },
      title: "Log out of your session",
      "aria-label": "Log out",
      className: `w-full flex items-center ${isIconOnly ? 'justify-center py-2' : 'gap-2.5 px-3 py-2'} rounded-lg text-xs text-slate-200 hover:text-white hover:bg-white/10 transition cursor-pointer`
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "LogOut",
      size: 15
    }), !isIconOnly && /*#__PURE__*/React.createElement("span", null, navT.logout || 'Log out'))));
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("aside", {
    className: `hidden md:flex md:flex-col md:fixed md:top-[92px] md:bottom-0 md:left-0 bg-[#082842] border-r border-slate-800 z-30 transition-all duration-200 no-print ${collapsed ? 'w-16' : 'w-[268px]'}`,
    "aria-label": "Sidebar navigation"
  }, renderSidebarBody(false)), mobileMenuOpen && /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 md:hidden flex animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 bg-slate-900/60",
    onClick: () => setMobileMenuOpen(false),
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("aside", {
    className: "relative w-72 max-w-[85vw] h-full bg-[#082842] text-slate-100 shadow-2xl z-10 flex flex-col",
    "aria-label": "Mobile menu"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-14 px-4 flex items-center justify-between border-b border-white/10 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ShieldCheck",
    size: 16,
    className: "text-[#FF671F]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-semibold text-white"
  }, "NagarDrishti Menu")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMobileMenuOpen(false),
    className: "p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer",
    "aria-label": "Close menu"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 overflow-y-auto"
  }, renderSidebarBody(true)))));
}
function MobileBottomNav({
  activeView,
  onNavigate,
  onOpenDrishti,
  t
}) {
  const navT = t?.nav || {};
  const items = [{
    id: 'report',
    icon: 'FilePlus2',
    label: navT.mobileReport || 'Report',
    tip: 'Citizen & Field Report Desk'
  }, {
    id: 'track',
    icon: 'Search',
    label: navT.mobileTrack || 'Track',
    tip: 'Track Grievance ID'
  }, {
    id: 'map',
    icon: 'Map',
    label: navT.mobileMap || 'Map',
    tip: 'Live National Map'
  }, {
    id: 'drishti',
    icon: 'Sparkles',
    label: 'Drishti AI',
    tip: 'Ask Drishti AI',
    isDrishti: true
  }];
  return /*#__PURE__*/React.createElement("nav", {
    className: "md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-[#D9E2EC] z-30 grid grid-cols-4 no-print",
    "aria-label": "Mobile primary tasks"
  }, items.map(item => {
    const active = !item.isDrishti && activeView === item.id;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      type: "button",
      onClick: () => item.isDrishti ? onOpenDrishti() : onNavigate(item.id),
      title: item.tip,
      "aria-label": item.label,
      className: `flex flex-col items-center justify-center gap-1 text-xs cursor-pointer transition ${active ? 'text-[#0B3B60] font-semibold' : 'text-slate-600 hover:text-[#0B3B60] font-normal'}`
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: item.icon,
      size: 18,
      className: active ? 'text-[#FF671F]' : ''
    }), /*#__PURE__*/React.createElement("span", null, item.label));
  }));
}

// ========================================================
// CITIZEN PORTAL VIEWS (ONE MAIN JOB PER SCREEN)
// ========================================================

// 1. NATIONAL GOVERNMENT PORTAL HOME OVERVIEW (RICH UI + CLEAN SPACING)
function CitizenHomeTileView({
  onNavigate,
  onSelectCategoryReport,
  onOpenDrishti,
  onOpenJurisdiction,
  jurisdiction,
  recentlyChecked = [],
  issues = [],
  onSelectTrackedTicket,
  t,
  lang
}) {
  const ht = t?.homeTiles || {};
  const navT = t?.nav || {};
  const activeOpenCount = issues.filter(i => i.status !== 'Resolved').length;
  const resolvedTotalCount = issues.filter(i => i.status === 'Resolved').length + 142;
  const tiles = [{
    id: 'report',
    icon: 'Camera',
    title: navT.reportProblem || 'Report a Grievance',
    desc: ht.tileReportDesc || 'Photo evidence, map pin & voice note in 3 clean steps.',
    cardCls: 'bg-white hover:bg-orange-50/60 border-slate-200 hover:border-[#FF671F]',
    iconBgCls: 'bg-[#FF671F] text-white',
    onClick: () => onNavigate('report'),
    tip: 'Open Citizen & Field Report Desk'
  }, {
    id: 'track',
    icon: 'Search',
    title: navT.checkStatus || 'Track Grievance ID',
    desc: ht.tileStatusDesc || 'Enter ticket ID for 6-stage timeline & rating.',
    cardCls: 'bg-white hover:bg-blue-50/60 border-slate-200 hover:border-[#0B3B60]',
    iconBgCls: 'bg-[#0B3B60] text-white',
    onClick: () => onNavigate('track'),
    tip: 'Look up grievance status by ticket ID'
  }, {
    id: 'drishti',
    icon: 'Sparkles',
    title: navT.askDrishti || 'Ask Drishti AI',
    desc: ht.tileDrishtiDesc || 'Draft clear reports or query ticket status via AI.',
    cardCls: 'bg-white hover:bg-indigo-50/60 border-slate-200 hover:border-[#2563EB]',
    iconBgCls: 'bg-[#2563EB] text-white',
    onClick: () => onOpenDrishti(),
    tip: 'Open Drishti AI assistant drawer'
  }, {
    id: 'map',
    icon: 'MapPin',
    title: navT.mapOfIssues || 'Live National Map',
    desc: ht.tileMapDesc || 'Explore tier pins & 200m school/hospital safety zones.',
    cardCls: 'bg-white hover:bg-emerald-50/60 border-slate-200 hover:border-[#138808]',
    iconBgCls: 'bg-[#138808] text-white',
    onClick: () => onNavigate('map'),
    tip: 'Explore active ward issues on the map'
  }];
  const recentIssues = useMemo(() => {
    if (!recentlyChecked || !recentlyChecked.length) return [];
    return recentlyChecked.map(id => issues.find(i => i.id.toUpperCase() === String(id).toUpperCase())).filter(Boolean).slice(0, 5);
  }, [recentlyChecked, issues]);
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-6xl mx-auto space-y-8 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("section", {
    className: "relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#082842] via-[#0B3B60] to-[#0D4B7A] text-white p-6 sm:p-8 shadow-md border-t-4 border-[#FF671F]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-4xl space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#FF671F] border border-white/15"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ShieldCheck",
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, t?.hero?.officialBadge || 'MoHUA Public Infrastructure Portal')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenJurisdiction(),
    className: "inline-flex items-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-400/30 transition cursor-pointer",
    title: "Click to switch State, District, Pincode & Linked Municipal Corp anywhere in India"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Globe2",
    size: 13
  }), /*#__PURE__*/React.createElement("span", null, "Linked Authority: ", jurisdiction?.municipalCorp || 'Municipal Corporation Phagwara (MCP)', " \xB7 PIN ", jurisdiction?.pincode || '144401'))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl sm:text-3xl font-semibold tracking-tight leading-tight text-white"
  }, t?.hero?.title || 'Smart Public Infrastructure Monitoring & Triage Portal'), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-200 leading-relaxed max-w-3xl"
  }, t?.hero?.subtitle || 'Nationwide civic reporting across India with voice intake, QR asset tags, 200m sensitive zone alerts, and AI before-vs-after proof verification.')), /*#__PURE__*/React.createElement("div", {
    className: "pt-1 flex flex-wrap items-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('report'),
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm transition text-sm flex items-center gap-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Camera",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, navT.reportProblem || 'Report a Grievance')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('track'),
    className: "bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl border border-white/25 transition text-sm flex items-center gap-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Search",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, navT.checkStatus || 'Track Grievance ID')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenJurisdiction(),
    className: "bg-white/10 hover:bg-white/20 text-slate-100 font-semibold px-4 py-2.5 rounded-xl border border-white/20 transition text-sm flex items-center gap-2 cursor-pointer"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MapPin",
    size: 15,
    className: "text-[#FF671F]"
  }), /*#__PURE__*/React.createElement("span", null, "Change City / Pincode")))), /*#__PURE__*/React.createElement("div", {
    className: "mt-7 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 rounded-xl p-3.5 border border-white/10 space-y-0.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block"
  }, t?.hero?.statsActive || 'Active Issues'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-semibold text-[#FF671F] block"
  }, activeOpenCount), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-300 block"
  }, "Across ULB Wards")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 rounded-xl p-3.5 border border-white/10 space-y-0.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block"
  }, t?.hero?.statsResolved || 'Verified Resolved'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-semibold text-emerald-400 block"
  }, resolvedTotalCount), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-emerald-200 block"
  }, "Before & After Checked")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 rounded-xl p-3.5 border border-white/10 space-y-0.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block"
  }, t?.hero?.statsSla || 'Avg Turnaround'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-semibold text-sky-300 block"
  }, "18.4h"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-sky-200 block"
  }, "MoHUA SLA Standard")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white/5 rounded-xl p-3.5 border border-white/10 space-y-0.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-300 block"
  }, t?.hero?.statsQuality || 'Citizen Satisfaction'), /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-semibold text-amber-300 block"
  }, "94.8%"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-amber-200 block"
  }, "4.8 / 5.0 Verified")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
  }, tiles.map(tile => /*#__PURE__*/React.createElement("button", {
    key: tile.id,
    type: "button",
    onClick: tile.onClick,
    title: tile.tip,
    "aria-label": tile.title,
    className: `text-left p-5 rounded-xl border transition shadow-sm flex flex-col justify-between gap-4 min-h-[156px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B3B60] ${tile.cardCls}`
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${tile.iconBgCls}`
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: tile.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-[#0B3B60] leading-snug"
  }, tile.title), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-slate-600 leading-relaxed"
  }, tile.desc))))), /*#__PURE__*/React.createElement("section", {
    className: "bg-gradient-to-r from-orange-50/90 via-white to-amber-50/70 rounded-2xl p-5 sm:p-6 border border-orange-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-14 h-14 rounded-2xl bg-[#FF671F] text-white flex items-center justify-center shadow-md shrink-0"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Award",
    size: 26
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-block bg-[#0B3B60] text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
  }, t?.civicImpact?.badgeName || 'Level 3 Civic Champion'), /*#__PURE__*/React.createElement("h2", {
    className: "text-base sm:text-lg font-semibold text-[#0B3B60]"
  }, t?.civicImpact?.title || 'Your Citizen Civic Impact'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, t?.civicImpact?.subtitle || 'Active contributions to municipal infrastructure health across your linked ward.'))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white px-4 py-3 rounded-xl border border-orange-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-semibold text-[#FF671F] block"
  }, "3"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-semibold text-slate-600"
  }, t?.civicImpact?.reported || 'Reported')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white px-4 py-3 rounded-xl border border-emerald-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-semibold text-[#138808] block"
  }, "2"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-semibold text-slate-600"
  }, t?.civicImpact?.resolved || 'Resolved')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white px-4 py-3 rounded-xl border border-blue-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-semibold text-[#0B3B60] block"
  }, "186"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-semibold text-slate-600"
  }, t?.civicImpact?.citizensBenefited || 'Benefited')), /*#__PURE__*/React.createElement("div", {
    className: "bg-white px-4 py-3 rounded-xl border border-amber-100 shadow-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-semibold text-amber-700 block"
  }, "18.4h"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-semibold text-slate-600"
  }, t?.civicImpact?.avgTurnaround || 'Avg SLA')))), /*#__PURE__*/React.createElement("section", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D9E2EC] pb-2.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-semibold text-[#0B3B60]"
  }, t?.sectors?.title || 'Civic Infrastructure Categories (DG-03)'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, t?.sectors?.subtitle || 'Choose any infrastructure category below to raise a tagged grievance in one tap.')), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#FF671F] font-semibold shrink-0"
  }, t?.sectors?.tapTip || 'Select a category')), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3"
  }, CIVIC_CATEGORIES.map(cat => {
    const countText = lang === 'hi' ? cat.countHi : lang === 'pa' ? cat.countPa : cat.countEn;
    const catName = t?.categories?.[cat.id] || cat.id;
    return /*#__PURE__*/React.createElement("button", {
      key: cat.id,
      type: "button",
      onClick: () => onSelectCategoryReport ? onSelectCategoryReport(cat.id) : onNavigate('report'),
      className: "bg-white hover:bg-blue-50/50 border border-[#D9E2EC] hover:border-[#0B3B60] rounded-xl p-4 text-center shadow-sm transition flex flex-col items-center justify-between gap-2.5 min-h-[146px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B3B60]",
      title: `Report issue under ${catName}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-11 h-11 rounded-full bg-[#F4F7FA] border border-slate-200 flex items-center justify-center text-xl shrink-0"
    }, cat.icon), /*#__PURE__*/React.createElement("div", {
      className: "space-y-1 w-full"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xs font-semibold text-[#0B3B60] block leading-snug"
    }, catName), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-semibold text-[#FF671F] block"
    }, countText)));
  }))), /*#__PURE__*/React.createElement("section", {
    className: "space-y-3 pt-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-semibold text-[#0B3B60]"
  }, ht.recentTitle || 'Recently checked'), recentIssues.length > 0 && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('track'),
    className: "text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
  }, navT.checkStatus || 'Check status')), recentIssues.length === 0 ? /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "Clock",
    title: "No recently checked tickets",
    description: ht.recentEmpty || 'Search a ticket ID in Track Grievance ID to keep quick access to recent updates here.',
    actionLabel: navT.checkStatus || 'Check status',
    onAction: () => onNavigate('track')
  }) : /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-[#D9E2EC] rounded-xl shadow-sm divide-y divide-slate-200"
  }, recentIssues.map(issue => /*#__PURE__*/React.createElement("button", {
    key: issue.id,
    type: "button",
    onClick: () => onSelectTrackedTicket(issue.id),
    className: "w-full text-left p-4 hover:bg-slate-50 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer",
    title: `Check latest status of ${issue.id}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-xs font-semibold text-[#2563EB]"
  }, issue.id), /*#__PURE__*/React.createElement(StatusBadge, {
    status: issue.status,
    t: t
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-semibold text-slate-900 truncate"
  }, getLoc(issue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600 truncate"
  }, getLoc(issue, 'location', lang))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 shrink-0"
  }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: issue.severityTier || issue.severity,
    t: t
  }), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ChevronRight",
    size: 16,
    className: "text-slate-400"
  })))))));
}

// 2. REPORT A PROBLEM PAGE (3-STEP FLOW WITH EMBEDDED LOCATION MAP)
function ReportProblemFlow({
  onSubmitIssue,
  onToggleUpvote,
  issues,
  initialTag,
  initialCategory = null,
  prepickedLocation,
  draftFromDrishti,
  jurisdiction,
  voiceLangPref = 'en-IN',
  isOffline = false,
  onNavigate,
  t,
  lang
}) {
  const DRAFT_KEY = 'nagardrishti_citizen_draft';
  const [step, setStep] = useState(prepickedLocation ? 3 : 1);
  const [submittedIssue, setSubmittedIssue] = useState(null);

  // Step 1: Photos & Asset QR
  const [photos, setPhotos] = useState([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const [qrInput, setQrInput] = useState(initialTag?.tag_id || '');
  const [activeTagMeta, setActiveTagMeta] = useState(initialTag || null);
  const [qrError, setQrError] = useState('');

  // Step 2: Location Pin + Sensitive Zone + Nearby 30m (Jurisdiction-aware across India)
  const [coords, setCoords] = useState(initialTag ? {
    lat: initialTag.lat,
    lng: initialTag.lng
  } : prepickedLocation ? {
    lat: prepickedLocation.lat,
    lng: prepickedLocation.lng
  } : jurisdiction?.lat ? {
    lat: jurisdiction.lat,
    lng: jurisdiction.lng
  } : {
    lat: 31.2536,
    lng: 75.7037
  });
  const [locationText, setLocationText] = useState(initialTag ? initialTag.landmark || initialTag.asset_name : prepickedLocation ? prepickedLocation.areaName : jurisdiction ? `${jurisdiction.district}, ${jurisdiction.state} (${jurisdiction.pincode})` : 'GT Road Corridor, Phagwara');
  const [ward, setWard] = useState(initialTag?.ward || (jurisdiction?.municipalCorp ? `${jurisdiction.municipalCorp}` : 'Ward 12 (North Corridor / LPU)'));
  const [isPinConfirmed, setIsPinConfirmed] = useState(Boolean(initialTag || prepickedLocation));
  const [nearbyApiIssues, setNearbyApiIssues] = useState([]);

  // Step 3: Category, Hazards, Voice, Title & Description
  const [category, setCategory] = useState(initialTag?.category || initialCategory || draftFromDrishti?.category || 'Roads');
  const [severity, setSeverity] = useState(draftFromDrishti?.severity || 'High');
  const [title, setTitle] = useState(initialTag ? `Defect reported on ${initialTag.asset_name}` : draftFromDrishti?.title || '');
  const [description, setDescription] = useState(draftFromDrishti?.description || '');
  const [selectedHazards, setSelectedHazards] = useState([]);
  const [stepError, setStepError] = useState('');

  // Web Speech API voice input
  const [voiceLang, setVoiceLang] = useState(voiceLangPref || (lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-IN'));
  const [isRecording, setIsRecording] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const recognitionRef = useRef(null);
  const speechSupported = typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  // Sync external initialTag / prepickedLocation / draftFromDrishti updates cleanly
  useEffect(() => {
    if (initialTag) {
      setActiveTagMeta(initialTag);
      setQrInput(initialTag.tag_id || '');
      setCategory(initialTag.category || 'Roads');
      setCoords({
        lat: initialTag.lat,
        lng: initialTag.lng
      });
      setWard(initialTag.ward || 'Ward 4');
      setLocationText(initialTag.landmark || initialTag.asset_name);
      setTitle(`Defect reported on ${initialTag.asset_name}`);
      setIsPinConfirmed(true);
    }
  }, [initialTag]);
  useEffect(() => {
    if (prepickedLocation) {
      setCoords({
        lat: prepickedLocation.lat,
        lng: prepickedLocation.lng
      });
      setLocationText(prepickedLocation.areaName || '');
      setIsPinConfirmed(true);
    }
  }, [prepickedLocation]);
  useEffect(() => {
    if (draftFromDrishti) {
      if (draftFromDrishti.category) setCategory(draftFromDrishti.category);
      if (draftFromDrishti.severity) setSeverity(draftFromDrishti.severity);
      if (draftFromDrishti.title) setTitle(draftFromDrishti.title);
      if (draftFromDrishti.description) setDescription(draftFromDrishti.description);
      setStep(3);
    }
  }, [draftFromDrishti]);
  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  // Restore saved draft on mount if blank
  useEffect(() => {
    if (initialTag || initialCategory || prepickedLocation || draftFromDrishti) return;
    try {
      const raw = safeStorageGet(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d.title) setTitle(d.title);
        if (d.description) setDescription(d.description);
        if (d.category) setCategory(d.category);
      }
    } catch (e) {}
  }, []);
  useEffect(() => {
    safeStorageSet(DRAFT_KEY, JSON.stringify({
      title,
      description,
      category
    }));
  }, [title, description, category]);

  // Live nearby check & AI preview
  useEffect(() => {
    fetch(`/api/nearby?lat=${coords.lat}&lng=${coords.lng}`).then(r => r.ok ? r.json() : null).then(d => {
      if (d && Array.isArray(d.issues)) setNearbyApiIssues(d.issues);
    }).catch(() => {});
  }, [coords]);
  const sensitiveZoneAlert = useMemo(() => checkSensitiveZoneProximity(coords.lat, coords.lng), [coords]);
  const aiInference = useMemo(() => inferIssueFromInput(`${title} ${description}`, category, lang), [title, description, category, lang]);
  const nearbyIssue = useMemo(() => {
    if (nearbyApiIssues.length > 0) return nearbyApiIssues[0];
    return issues.find(i => {
      if (i.status === 'Resolved') return false;
      if (i.coordinates) {
        const d = calculateDistanceMeters(coords.lat, coords.lng, i.coordinates.lat, i.coordinates.lng);
        if (d <= 30) return true;
      }
      return false;
    });
  }, [nearbyApiIssues, issues, coords]);
  const handlePhotoUpload = async e => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setIsCompressing(true);
    const out = [];
    for (const file of files) {
      const compressed = await compressImage(file, 1600, 1600, 0.8);
      if (compressed) out.push(compressed);
    }
    setPhotos(prev => [...prev, ...out].slice(0, 4));
    setIsCompressing(false);
  };
  const handleApplyQr = async tagVal => {
    setQrError('');
    const clean = String(tagVal !== undefined ? tagVal : qrInput).trim().toUpperCase();
    if (!clean) return;
    try {
      const r = await fetch(`/api/tags/${encodeURIComponent(clean)}`);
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
          setWard(d.tag.ward || ward);
          setLocationText(d.tag.landmark || d.tag.asset_name);
          setIsPinConfirmed(true);
          return;
        }
      }
    } catch (err) {}
    const localTag = ASSET_TAGS_DATA.find(item => item.tag_id.toUpperCase() === clean);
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
    } else {
      setQrError(`Tag "${clean}" not found. Try TAG-SL-402 or TAG-RD-204.`);
    }
  };
  const handleToggleVoice = () => {
    setSpeechError('');
    if (!speechSupported) {
      setSpeechError('Voice input needs Chrome or Edge');
      return;
    }
    if (isRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsRecording(false);
      return;
    }
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRec();
    recognition.lang = voiceLang;
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onresult = event => {
      let chunk = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) chunk += event.results[i][0].transcript + ' ';
      }
      if (chunk.trim()) {
        setDescription(prev => prev ? `${prev.trim()} ${chunk.trim()}` : chunk.trim());
      }
    };
    recognition.onerror = () => {
      setSpeechError('Could not access microphone. Check browser permission.');
      setIsRecording(false);
    };
    recognition.onend = () => setIsRecording(false);
    recognitionRef.current = recognition;
    try {
      recognition.start();
      setIsRecording(true);
    } catch (e) {
      setSpeechError('Voice input unavailable right now.');
    }
  };
  const handleFinalSubmit = e => {
    e.preventDefault();
    setStepError('');
    if (!isPinConfirmed) {
      setStepError('Please confirm a location pin in Step 2 before submitting.');
      setStep(2);
      return;
    }
    if (!title.trim() || !description.trim()) {
      setStepError('Please enter both a short headline and problem details.');
      return;
    }
    const effectiveTier = sensitiveZoneAlert ? 'Critical' : aiInference.severity || severity || 'High';
    const score = effectiveTier === 'Critical' ? 95 : effectiveTier === 'High' ? 84 : 68;
    const newId = `ND-2026-${Math.floor(10000 + Math.random() * 89999)}`;
    const primaryImg = photos[0] || FALLBACK_ISSUE_IMAGE;
    const newIssue = {
      id: newId,
      category,
      severity: effectiveTier,
      severityTier: effectiveTier,
      status: 'Submitted',
      title_en: title.trim(),
      title_hi: title.trim(),
      title_pa: title.trim(),
      damageSummary_en: description.trim(),
      damageSummary_hi: description.trim(),
      damageSummary_pa: description.trim(),
      location_en: locationText.trim(),
      location_hi: locationText.trim(),
      location_pa: locationText.trim(),
      ward_en: ward,
      ward_hi: ward,
      ward_pa: ward,
      state: jurisdiction?.state || 'Punjab',
      district: jurisdiction?.district || 'Kapurthala (Phagwara)',
      pincode: jurisdiction?.pincode || '144401',
      municipalCorp: jurisdiction?.municipalCorp || 'Municipal Corporation Phagwara (MCP)',
      coordinates: coords,
      imageUrl: primaryImg,
      beforeUrl: primaryImg,
      afterUrl: primaryImg,
      photos,
      aiPriorityScore: score,
      aiConfidence: aiInference.confidence || 94,
      aiDamageScore: effectiveTier === 'Critical' ? 94 : 80,
      realWorldRiskScore: sensitiveZoneAlert ? 98 : 76,
      duplicateBoostScore: 28,
      slaAgeScore: 28,
      slaHoursRemaining: effectiveTier === 'Critical' ? 24 : effectiveTier === 'High' ? 24 : 168,
      affectedCount: 1,
      nearSensitiveZone: Boolean(sensitiveZoneAlert),
      sensitiveZoneName: sensitiveZoneAlert?.name || null,
      assetTagId: activeTagMeta?.tag_id || null,
      hazards: selectedHazards,
      assignedDept_en: jurisdiction?.municipalCorp ? `${jurisdiction.municipalCorp} — Engineering Wing` : 'Municipal Rapid Engineering Cell',
      assignedCrew_en: 'Zonal Rapid Action Squad',
      estCostINR: effectiveTier === 'Critical' ? 18500 : 9500,
      estDays: effectiveTier === 'Critical' ? 1 : 3,
      reportedAt_en: 'Just now',
      contextReason_en: sensitiveZoneAlert ? `Escalated to Critical: within ${sensitiveZoneAlert.distance_m}m of ${sensitiveZoneAlert.name}.` : 'Categorized using Citizen Report telemetry and map coordinates.'
    };
    safeStorageRemove(DRAFT_KEY);
    onSubmitIssue(newIssue, {
      isOffline
    });
    setSubmittedIssue(newIssue);
  };
  if (submittedIssue) {
    return /*#__PURE__*/React.createElement("div", {
      className: "max-w-2xl mx-auto space-y-6 animate-fadeIn"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start gap-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "CheckCircle2",
      size: 22
    })), /*#__PURE__*/React.createElement("div", {
      className: "space-y-1"
    }, /*#__PURE__*/React.createElement("h1", {
      className: "text-[1.375rem] font-semibold text-slate-900"
    }, "Report submitted"), /*#__PURE__*/React.createElement("p", {
      className: "text-sm text-slate-600"
    }, "Use the ticket ID below to follow inspection and repair progress."))), /*#__PURE__*/React.createElement("div", {
      className: "bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-slate-500 block"
    }, "Ticket ID"), /*#__PURE__*/React.createElement("span", {
      className: "text-xl font-mono font-semibold text-slate-900"
    }, submittedIssue.id)), /*#__PURE__*/React.createElement(SeverityTierBadge, {
      tier: submittedIssue.severityTier || submittedIssue.severity,
      showSla: true,
      t: t
    })), /*#__PURE__*/React.createElement(MiniReportPinMap, {
      lat: submittedIssue.coordinates.lat,
      lng: submittedIssue.coordinates.lng,
      tier: submittedIssue.severityTier || submittedIssue.severity,
      areaName: submittedIssue.location_en,
      height: "200px"
    }), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center justify-between gap-3 pt-2"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => {
        setSubmittedIssue(null);
        setStep(1);
        setTitle('');
        setDescription('');
        setPhotos([]);
        setIsPinConfirmed(false);
      },
      className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
    }, "Report another problem"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => onNavigate('track', submittedIssue.id),
      className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-5 py-2.5 rounded-lg text-sm cursor-pointer flex items-center gap-2"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "Search",
      size: 16
    }), /*#__PURE__*/React.createElement("span", null, "Check status")))));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900 leading-tight"
  }, t?.nav?.reportProblem || 'Report a problem'), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Complete the three steps below to send photos, an exact map spot, and details to municipal teams.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, [{
    num: 1,
    title: '1. Photo'
  }, {
    num: 2,
    title: '2. Location'
  }, {
    num: 3,
    title: '3. Describe and submit'
  }].map(s => {
    const current = step === s.num;
    const done = step > s.num;
    return /*#__PURE__*/React.createElement("button", {
      key: s.num,
      type: "button",
      onClick: () => {
        if (s.num < step || s.num === 3 && isPinConfirmed) setStep(s.num);
      },
      className: `text-left p-2.5 rounded-lg border transition flex items-center gap-2 cursor-pointer ${current ? 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB] font-semibold' : done ? 'bg-slate-50 border-slate-200 text-slate-800 font-semibold' : 'bg-white border-slate-200 text-slate-500 font-normal'}`
    }, /*#__PURE__*/React.createElement("span", {
      className: `w-6 h-6 rounded-full text-xs flex items-center justify-center shrink-0 ${current ? 'bg-[#2563EB] text-white' : done ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-600'}`
    }, done ? /*#__PURE__*/React.createElement(LucideIcon, {
      name: "Check",
      size: 13
    }) : s.num), /*#__PURE__*/React.createElement("span", {
      className: "text-xs sm:text-sm truncate"
    }, s.title));
  }))), stepError && /*#__PURE__*/React.createElement("div", {
    className: "bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 text-sm font-semibold"
  }, stepError), step === 1 && /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.125rem] font-semibold text-slate-900"
  }, "Step 1: Add site photo or QR tag"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Upload up to 4 photos (automatically compressed) or enter a street QR tag ID.")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-3"
  }, photos.map((src, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-100"
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: `Site ${i + 1}`,
    className: "w-full h-full object-cover"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setPhotos(prev => prev.filter((_, idx) => idx !== i)),
    className: "absolute top-1 right-1 bg-slate-900/80 text-white rounded-md w-6 h-6 flex items-center justify-center cursor-pointer",
    "aria-label": "Remove photo",
    title: "Remove photo"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 13
  })))), /*#__PURE__*/React.createElement("label", {
    className: "w-28 h-24 rounded-xl border border-dashed border-slate-300 hover:border-[#2563EB] hover:bg-[#EFF6FF] flex flex-col items-center justify-center gap-1 text-slate-700 cursor-pointer transition"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Upload",
    size: 20,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold"
  }, isCompressing ? 'Working...' : 'Add photo'), /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    multiple: true,
    onChange: handlePhotoUpload,
    className: "hidden"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-semibold text-slate-900 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "QrCode",
    size: 16,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", null, "Have a municipal QR tag?")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('qr_scan'),
    className: "text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer",
    title: "Open camera or upload QR image scanner"
  }, "Scan with camera")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: qrInput,
    onChange: e => setQrInput(e.target.value),
    placeholder: "Enter tag ID (e.g. TAG-SL-402)",
    className: "flex-1 min-w-0 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleApplyQr(),
    className: "bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 px-3.5 sm:px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer shrink-0 whitespace-nowrap",
    title: "Pre-fill asset coordinates and sector"
  }, "Apply tag")), qrError && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-red-700"
  }, qrError), activeTagMeta && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-700"
  }, "Matched asset (", activeTagMeta.tag_id, "): ", /*#__PURE__*/React.createElement("strong", null, activeTagMeta.asset_name), " (", activeTagMeta.ward, ")")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-3 pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStep(2),
    className: "text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer"
  }, "Skip photo"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStep(2),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition cursor-pointer flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", null, "Next: Location"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ArrowRight",
    size: 16
  })))), step === 2 && /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.125rem] font-semibold text-slate-900"
  }, "Step 2: Pick a spot"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Move the pin, search a landmark, or use GPS. A spot is required before submit.")), /*#__PURE__*/React.createElement(LocationPickerCanvas, {
    initialCoords: coords,
    initialArea: locationText,
    onLocationChange: loc => {
      setCoords({
        lat: loc.lat,
        lng: loc.lng
      });
      setLocationText(loc.areaName);
      setIsPinConfirmed(true);
    },
    confirmLabel: isPinConfirmed ? 'Spot confirmed' : 'Confirm this spot',
    onConfirmPin: loc => {
      setCoords({
        lat: loc.lat,
        lng: loc.lng
      });
      setLocationText(loc.areaName);
      setIsPinConfirmed(true);
    },
    height: "300px",
    lang: lang
  }), sensitiveZoneAlert && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-xs text-slate-800 flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "AlertTriangle",
    size: 16,
    className: "text-[#DC2626] mt-0.5"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "Sensitive zone nearby:"), " Within ", sensitiveZoneAlert.distance_m, "m of ", sensitiveZoneAlert.name, ". Priority tier will escalate to Critical.")), nearbyIssue && /*#__PURE__*/React.createElement("div", {
    className: "bg-[#EFF6FF] border border-blue-200 rounded-xl p-4 space-y-2.5"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-semibold text-slate-900"
  }, "Similar open issue reported nearby"), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-xs font-semibold text-[#2563EB]"
  }, nearbyIssue.id), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-semibold text-slate-900 truncate"
  }, getLoc(nearbyIssue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600 truncate"
  }, getLoc(nearbyIssue, 'location', lang))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onToggleUpvote(nearbyIssue.id);
      onNavigate('track', nearbyIssue.id);
    },
    className: "bg-white hover:bg-slate-50 text-[#2563EB] border border-blue-300 font-semibold px-3 py-1.5 rounded-lg text-xs cursor-pointer"
  }, "Me Too (+1)"))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-3 pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStep(1),
    className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
  }, "Back"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setIsPinConfirmed(true);
      setStep(3);
    },
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition cursor-pointer flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", null, "Next: Describe and submit"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ArrowRight",
    size: 16
  })))), step === 3 && /*#__PURE__*/React.createElement("form", {
    onSubmit: handleFinalSubmit,
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.125rem] font-semibold text-slate-900"
  }, "Step 3: Describe and submit"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Select the sector, speak or type what happened, and submit your report.")), isOffline && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-100 border border-slate-300 rounded-lg p-3 text-xs text-slate-800"
  }, "Offline mode active. Your report will save locally and sync automatically when connection returns."), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-700 truncate flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "MapPin",
    size: 14,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("strong", {
    className: "truncate"
  }, locationText)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStep(2),
    className: "text-[#2563EB] font-semibold hover:underline cursor-pointer shrink-0"
  }, "Change spot")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-sm font-semibold text-slate-900 block"
  }, "Infrastructure category"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-2"
  }, CIVIC_CATEGORIES.map(cat => {
    const selected = category === cat.id;
    const label = t?.categories?.[cat.id] || cat.id;
    return /*#__PURE__*/React.createElement("button", {
      key: cat.id,
      type: "button",
      onClick: () => setCategory(cat.id),
      className: `p-3 rounded-xl border text-left transition flex items-start gap-2 cursor-pointer ${selected ? 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB] font-semibold' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: CATEGORY_LUCIDE_MAP[cat.id] || 'AlertCircle',
      size: 16,
      className: "mt-0.5"
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-xs leading-snug"
    }, label));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-semibold text-slate-900 block"
  }, "Safety hazards present (optional)"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2"
  }, [{
    key: 'caveIn',
    label: t?.reportModal?.hazardCaveIn || 'Deep pothole or road cave-in'
  }, {
    key: 'shock',
    label: t?.reportModal?.hazardShock || 'Exposed electrical wire'
  }, {
    key: 'waterlog',
    label: t?.reportModal?.hazardWaterlog || 'Sewage overflow or flooding'
  }, {
    key: 'contam',
    label: t?.reportModal?.hazardContam || 'Drinking water pipe leak'
  }, {
    key: 'bioWaste',
    label: t?.reportModal?.hazardBioWaste || 'Overflowing waste pile'
  }, {
    key: 'collapse',
    label: t?.reportModal?.hazardCollapse || 'Structural wall or pole lean'
  }].map(hz => {
    const checked = selectedHazards.includes(hz.label);
    return /*#__PURE__*/React.createElement("label", {
      key: hz.key,
      className: "flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 text-xs text-slate-700 cursor-pointer hover:bg-slate-50"
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: checked,
      onChange: () => {
        setSelectedHazards(prev => checked ? prev.filter(x => x !== hz.label) : [...prev, hz.label]);
      },
      className: "rounded text-[#2563EB]"
    }), /*#__PURE__*/React.createElement("span", null, hz.label));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "nd-report-title",
    className: "text-sm font-semibold text-slate-900 block"
  }, "Short headline"), /*#__PURE__*/React.createElement("input", {
    id: "nd-report-title",
    type: "text",
    required: true,
    value: title,
    onChange: e => setTitle(e.target.value),
    placeholder: "e.g., Deep pothole near bus stand gate",
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "nd-report-desc",
    className: "text-sm font-semibold text-slate-900"
  }, "Description"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("select", {
    value: voiceLang,
    onChange: e => setVoiceLang(e.target.value),
    className: "bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs font-semibold text-slate-700",
    "aria-label": "Voice dictation language",
    title: "Select voice dictation language"
  }, /*#__PURE__*/React.createElement("option", {
    value: "en-IN"
  }, "English (en-IN)"), /*#__PURE__*/React.createElement("option", {
    value: "hi-IN"
  }, "\u0939\u093F\u0928\u094D\u0926\u0940 (hi-IN)"), /*#__PURE__*/React.createElement("option", {
    value: "pa-IN"
  }, "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40 (pa-IN)")), speechSupported ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleToggleVoice,
    className: `px-3 py-1 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${isRecording ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'}`,
    title: "Speak: dictate description in English, Hindi, or Punjabi",
    "data-tooltip": "Speak description",
    "aria-label": "Voice input"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: isRecording ? 'Square' : 'Mic',
    size: 13
  }), /*#__PURE__*/React.createElement("span", null, isRecording ? 'Listening... Stop' : 'Speak')) : /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-500"
  }, "Voice input needs Chrome or Edge"))), speechError && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-red-700"
  }, speechError), /*#__PURE__*/React.createElement("textarea", {
    id: "nd-report-desc",
    rows: "4",
    required: true,
    value: description,
    onChange: e => setDescription(e.target.value),
    placeholder: "Explain what is damaged, nearby landmarks, and any safety risk...",
    className: "w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-3 pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStep(2),
    className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
  }, "Back"), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    "aria-label": "Submit Grievance",
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition cursor-pointer flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Send",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, "Submit report")))));
}

// 3. CHECK STATUS PAGE (SINGLE SEARCH BAR -> RESULT CARD + TIMELINE + PIN MAP)
function CheckStatusView({
  issues,
  trackedTicketId,
  onRecordLookup,
  onToggleUpvote,
  onRateFix,
  t,
  lang
}) {
  const [query, setQuery] = useState(trackedTicketId || '');
  const [resultIssue, setResultIssue] = useState(() => {
    if (!trackedTicketId) return null;
    return issues.find(i => i.id.toUpperCase() === String(trackedTicketId).trim().toUpperCase()) || null;
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [userStars, setUserStars] = useState(5);
  const [userComment, setUserComment] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const handleLookup = async rawVal => {
    setErrorMsg('');
    const raw = String(rawVal !== undefined ? rawVal : query).trim();
    if (!raw) {
      setErrorMsg('Enter a ticket ID to check status.');
      return;
    }
    const cleaned = raw.replace(/[\s#_]/g, '-').replace(/-+/g, '-').toUpperCase();
    const core = cleaned.replace(/^(CIV|NGD|INF|ND|TKT)-?/, '').replace(/^-+|-+$/g, '');
    const localMatch = issues.find(i => {
      const iId = i.id.toUpperCase();
      if (iId === cleaned) return true;
      const iCore = iId.replace(/^(CIV|NGD|INF|ND|TKT)-?/, '').replace(/^-+|-+$/g, '');
      return core && (core === iCore || iCore.endsWith(core) || core.endsWith(iCore));
    });
    if (localMatch) {
      setResultIssue(localMatch);
      if (onRecordLookup) onRecordLookup(localMatch.id);
      return;
    }
    setLoading(true);
    try {
      const resp = await fetch(`/api/issues/${encodeURIComponent(cleaned)}`);
      if (resp.status === 404) {
        setResultIssue(null);
        setErrorMsg('No grievance found for this ID. Check the ID and try again.');
        setLoading(false);
        return;
      }
      if (!resp.ok) {
        setResultIssue(null);
        setErrorMsg('Could not reach the server. Try again.');
        setLoading(false);
        return;
      }
      const data = await resp.json();
      if (data.issue) {
        setResultIssue(data.issue);
        if (onRecordLookup) onRecordLookup(data.issue.id);
      } else {
        setResultIssue(null);
        setErrorMsg('No grievance found for this ID. Check the ID and try again.');
      }
    } catch (e) {
      setResultIssue(null);
      setErrorMsg('No grievance found for this ID. Check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (trackedTicketId) {
      setQuery(trackedTicketId);
      handleLookup(trackedTicketId);
    }
  }, [trackedTicketId]);
  useEffect(() => {
    if (resultIssue) {
      const updated = issues.find(i => i.id === resultIssue.id);
      if (updated) setResultIssue(updated);
    }
  }, [issues]);
  const stages = [{
    key: 'Submitted',
    label: 'Submitted'
  }, {
    key: 'Verified',
    label: 'AI Verified'
  }, {
    key: 'Assigned',
    label: 'Crew Assigned'
  }, {
    key: 'In Progress',
    label: 'In Progress'
  }, {
    key: 'Resolved',
    label: 'Resolved'
  }, {
    key: 'Closed',
    label: 'Closed'
  }];
  const stageIdxMap = {
    Pending: 0,
    Submitted: 0,
    Verified: 1,
    Assigned: 2,
    'In Progress': 3,
    Resolved: 4,
    Closed: 5
  };
  const activeStageIdx = resultIssue ? stageIdxMap[resultIssue.status] ?? 1 : 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900 leading-tight"
  }, t?.nav?.checkStatus || 'Check status'), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Enter any ticket ID (such as ND-2026-84920 or CIV-84920) to view live progress and pinned location.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: query,
    onChange: e => {
      setQuery(e.target.value);
      setErrorMsg('');
    },
    onKeyDown: e => {
      if (e.key === 'Enter') handleLookup(query);
    },
    placeholder: "e.g. CIV-84920 or ND-2026-84920",
    "aria-label": "Ticket ID",
    className: "flex-1 bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleLookup(query),
    disabled: loading,
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition cursor-pointer shrink-0"
  }, loading ? 'Checking...' : 'Check status')), errorMsg && /*#__PURE__*/React.createElement("p", {
    className: "mt-3 text-sm font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
  }, errorMsg)), loading && /*#__PURE__*/React.createElement(SkeletonCardList, {
    count: 2
  }), !loading && !resultIssue && /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "Search",
    title: "Search a ticket ID above",
    description: "Supports CIV-, NGD-, ND-, and INF- ticket IDs in any letter case.",
    actionLabel: "Try sample CIV-84920",
    onAction: () => {
      setQuery('CIV-84920');
      handleLookup('CIV-84920');
    }
  }), !loading && resultIssue && /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-0.5 rounded"
  }, resultIssue.id), /*#__PURE__*/React.createElement(StatusBadge, {
    status: resultIssue.status,
    t: t
  })), /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.375rem] font-semibold text-slate-900"
  }, getLoc(resultIssue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, getLoc(resultIssue, 'location', lang))), /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: resultIssue.severityTier || resultIssue.severity,
    showSla: true,
    t: t
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-500 uppercase tracking-wider block"
  }, "Progress timeline"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 sm:grid-cols-6 gap-2"
  }, stages.map((st, idx) => {
    const done = idx <= activeStageIdx;
    return /*#__PURE__*/React.createElement("div", {
      key: st.key,
      className: `p-2 rounded-lg border text-center text-xs ${done ? 'bg-[#EFF6FF] border-blue-200 text-[#2563EB] font-semibold' : 'bg-slate-50 border-slate-200 text-slate-500'}`
    }, st.label);
  }))), resultIssue.coordinates && /*#__PURE__*/React.createElement(MiniReportPinMap, {
    lat: resultIssue.coordinates.lat,
    lng: resultIssue.coordinates.lng,
    tier: resultIssue.severityTier || resultIssue.severity,
    areaName: getLoc(resultIssue, 'location', lang),
    height: "200px"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-600 space-y-0.5"
  }, /*#__PURE__*/React.createElement("div", null, "Team: ", /*#__PURE__*/React.createElement("strong", null, getLoc(resultIssue, 'assignedCrew', lang) || 'Municipal Squad')), /*#__PURE__*/React.createElement("div", null, "SLA timer: ", /*#__PURE__*/React.createElement("strong", null, resultIssue.slaHoursRemaining ?? 24, "h left"))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onToggleUpvote(resultIssue.id),
    className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ThumbsUp",
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, "Me Too (", resultIssue.affectedCount || 1, ")")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      const url = `${window.location.origin}/?track=${resultIssue.id}`;
      if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    },
    className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Share2",
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, copiedLink ? 'Copied' : 'Share')))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-semibold text-slate-900 block"
  }, "Rate this repair / update"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1"
  }, [1, 2, 3, 4, 5].map(star => /*#__PURE__*/React.createElement("button", {
    key: star,
    type: "button",
    onClick: () => setUserStars(star),
    className: `p-1 rounded cursor-pointer ${star <= userStars ? 'text-[#2563EB]' : 'text-slate-300'}`,
    "aria-label": `Rate ${star} stars`
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Star",
    size: 18
  })))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: userComment,
    onChange: e => setUserComment(e.target.value),
    placeholder: "Optional note on repair quality...",
    className: "flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      if (onRateFix) onRateFix(resultIssue.id, userStars, userComment);
      setUserComment('');
    },
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-xs cursor-pointer shrink-0"
  }, "Submit rating")))));
}

// 4. MY REPORTS PAGE (VISIBLE IN SIDEBAR AFTER LOGIN)
function MyReportsView({
  issues,
  currentUser,
  onOpenTicket,
  onNavigate,
  t,
  lang
}) {
  const myList = useMemo(() => {
    if (!currentUser) return [];
    const flagged = issues.filter(i => i.userUpvoted || i.id && i.id.startsWith('ND-'));
    return flagged.length > 0 ? flagged : issues.slice(0, 4);
  }, [issues, currentUser]);
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-4xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "My reports"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Reports submitted or endorsed under your signed-in account.")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('report'),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Plus",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, "Report a problem"))), myList.length === 0 ? /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "FolderOpen",
    title: "No reports yet",
    description: "Problems you report or support will appear here for quick tracking.",
    actionLabel: "Report a problem",
    onAction: () => onNavigate('report')
  }) : /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl shadow-sm divide-y divide-slate-200"
  }, myList.map(issue => /*#__PURE__*/React.createElement("button", {
    key: issue.id,
    type: "button",
    onClick: () => onOpenTicket(issue.id),
    className: "w-full text-left p-4 hover:bg-slate-50 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-xs font-semibold text-[#2563EB]"
  }, issue.id), /*#__PURE__*/React.createElement(StatusBadge, {
    status: issue.status,
    t: t
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-semibold text-slate-900 truncate"
  }, getLoc(issue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600 truncate"
  }, getLoc(issue, 'location', lang))), /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: issue.severityTier || issue.severity,
    t: t
  })))));
}

// 5. MAP OF ISSUES PAGE (FULL-WIDTH MAP + TAP PIN INFO DRAWER + LEGEND)
function MapOfIssuesView({
  issues,
  jurisdiction,
  onOpenTicket,
  onPickSpotForReport,
  t,
  lang
}) {
  const [tierFilter, setTierFilter] = useState('ALL');
  const [showZones, setShowZones] = useState(true);
  const [selectedPinIssue, setSelectedPinIssue] = useState(null);
  const mapRef = useRef(null);
  const mapInst = useRef(null);
  const mapCenterLat = jurisdiction?.lat || 31.2536;
  const mapCenterLng = jurisdiction?.lng || 75.7037;
  const visibleIssues = useMemo(() => {
    return issues.filter(i => tierFilter === 'ALL' || (i.severityTier || i.severity) === tierFilter);
  }, [issues, tierFilter]);
  useEffect(() => {
    if (!mapRef.current || typeof L === 'undefined') return;
    if (mapInst.current) {
      try {
        mapInst.current.remove();
      } catch (e) {}
      mapInst.current = null;
    }
    let timer = null;
    try {
      const map = L.map(mapRef.current, {
        center: [mapCenterLat, mapCenterLng],
        zoom: 13
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: 'OpenStreetMap'
      }).addTo(map);
      const tierColors = {
        Critical: '#DC2626',
        High: '#EA580C',
        Medium: '#D97706',
        Low: '#0D9488'
      };
      const tierShapes = {
        Critical: '!',
        High: '▲',
        Medium: '●',
        Low: '▼'
      };
      if (showZones && SENSITIVE_ZONES_LIST) {
        SENSITIVE_ZONES_LIST.forEach(z => {
          L.circle([z.lat, z.lng], {
            color: '#2563EB',
            fillColor: '#2563EB',
            fillOpacity: 0.08,
            weight: 1.5,
            dashArray: '4,4',
            radius: z.radius_m || 200
          }).addTo(map);
        });
        // Add a local 200m jurisdiction hub buffer if outside Phagwara
        if (Math.abs(mapCenterLat - 31.2536) > 0.1 || Math.abs(mapCenterLng - 75.7037) > 0.1) {
          L.circle([mapCenterLat, mapCenterLng], {
            color: '#2563EB',
            fillColor: '#2563EB',
            fillOpacity: 0.10,
            weight: 1.5,
            dashArray: '4,4',
            radius: 200
          }).addTo(map);
        }
      }
      visibleIssues.forEach(issue => {
        if (!issue.coordinates) return;
        const tier = issue.severityTier || issue.severity || 'Medium';
        const color = tierColors[tier] || '#D97706';
        const sym = tierShapes[tier] || '●';
        const icon = L.divIcon({
          className: 'nd-tier-pin',
          html: `<div style="background:${color}; color:#FFF; border:2px solid #FFF; width:28px; height:28px; border-radius:999px; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; box-shadow:0 2px 6px rgba(0,0,0,0.35); cursor:pointer;">${sym}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });
        const marker = L.marker([issue.coordinates.lat, issue.coordinates.lng], {
          icon
        }).addTo(map);
        marker.on('click', () => setSelectedPinIssue(issue));
      });
      mapInst.current = map;
      timer = setTimeout(() => {
        if (mapInst.current) mapInst.current.invalidateSize();
      }, 250);
    } catch (e) {}
    return () => {
      if (timer) clearTimeout(timer);
      if (mapInst.current) {
        try {
          mapInst.current.remove();
        } catch (e) {}
        mapInst.current = null;
      }
    };
  }, [visibleIssues, showZones, mapCenterLat, mapCenterLng]);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-0.5"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Map of issues"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Tap any tier pin to view status details or sensitive 200m buffer zones.")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("select", {
    value: tierFilter,
    onChange: e => setTierFilter(e.target.value),
    className: "bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer",
    "aria-label": "Filter map by tier"
  }, /*#__PURE__*/React.createElement("option", {
    value: "ALL"
  }, "All severity tiers"), /*#__PURE__*/React.createElement("option", {
    value: "Critical"
  }, "Critical only"), /*#__PURE__*/React.createElement("option", {
    value: "High"
  }, "High only"), /*#__PURE__*/React.createElement("option", {
    value: "Medium"
  }, "Medium only"), /*#__PURE__*/React.createElement("option", {
    value: "Low"
  }, "Low only")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowZones(prev => !prev),
    className: `px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${showZones ? 'bg-[#EFF6FF] text-[#2563EB] border-blue-200' : 'bg-white text-slate-700 border-slate-300'}`
  }, showZones ? 'Hide 200m zones' : 'Show 200m zones'))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
  }, /*#__PURE__*/React.createElement("div", {
    className: `${selectedPinIssue ? 'lg:col-span-8' : 'lg:col-span-12'} relative bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm`
  }, /*#__PURE__*/React.createElement("div", {
    ref: mapRef,
    className: "w-full h-[460px] sm:h-[520px] z-0"
  }), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border-t border-slate-200 px-4 py-2.5 flex flex-wrap items-center gap-4 text-xs text-slate-700"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, "Severity tiers:"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3 h-3 rounded-full bg-[#DC2626] inline-block"
  }), " ! Critical (24h)"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3 h-3 rounded-full bg-[#EA580C] inline-block"
  }), " \u25B2 High (24h)"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3 h-3 rounded-full bg-[#D97706] inline-block"
  }), " \u25CF Medium (7d)"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-3 h-3 rounded-full bg-[#0D9488] inline-block"
  }), " \u25BC Low (14d)")), visibleIssues.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 bg-white/90 flex items-center justify-center p-6 z-20"
  }, /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "MapPinOff",
    title: "No issues in this view",
    description: "No reported issues match the active tier filter.",
    actionLabel: "Reset filter",
    onAction: () => setTierFilter('ALL')
  }))), selectedPinIssue && /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-xs font-semibold text-[#2563EB]"
  }, selectedPinIssue.id), /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-slate-900 leading-snug"
  }, getLoc(selectedPinIssue, 'title', lang))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setSelectedPinIssue(null),
    className: "p-1 text-slate-500 hover:text-slate-900 cursor-pointer",
    "aria-label": "Close pin info"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: selectedPinIssue.severityTier || selectedPinIssue.severity,
    t: t
  }), /*#__PURE__*/React.createElement(StatusBadge, {
    status: selectedPinIssue.status,
    t: t
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, getLoc(selectedPinIssue, 'location', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-700 leading-relaxed"
  }, getLoc(selectedPinIssue, 'damageSummary', lang)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-2 pt-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenTicket(selectedPinIssue.id),
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-2 px-4 rounded-lg text-sm cursor-pointer"
  }, "Check full status"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onPickSpotForReport({
      lat: selectedPinIssue.coordinates?.lat || 31.2536,
      lng: selectedPinIssue.coordinates?.lng || 75.7037,
      areaName: getLoc(selectedPinIssue, 'location', lang)
    }),
    className: "w-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold py-2 px-4 rounded-lg text-sm cursor-pointer"
  }, "Report problem near here")))));
}

// 6. PICK A SPOT VIEW (DEDICATED PIN TOOL PAGE)
function PickASpotView({
  onUsePickedSpot,
  jurisdiction,
  lang
}) {
  const [picked, setPicked] = useState({
    lat: jurisdiction?.lat || 31.2536,
    lng: jurisdiction?.lng || 75.7037,
    areaName: jurisdiction ? `${jurisdiction.district}, ${jurisdiction.state}` : 'GT Road Corridor, Phagwara'
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-[#0B3B60]"
  }, "Pick Location Pin"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Select exact coordinates on OpenStreetMap (", jurisdiction?.municipalCorp || 'All India Grid', ") to auto-fill a new grievance.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-[#D9E2EC] rounded-xl p-6 shadow-sm"
  }, /*#__PURE__*/React.createElement(LocationPickerCanvas, {
    initialCoords: {
      lat: picked.lat,
      lng: picked.lng
    },
    initialArea: picked.areaName,
    onLocationChange: setPicked,
    confirmLabel: "Report a problem here",
    onConfirmPin: onUsePickedSpot,
    height: "380px",
    lang: lang
  })));
}

// 7. SCAN A QR TAG VIEW
function ScanQrTagView({
  onTagFound,
  lang
}) {
  const [qrInput, setQrInput] = useState('');
  const [scanError, setScanError] = useState('');
  const [cameraBlocked, setCameraBlocked] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const scannerRef = useRef(null);
  const resolveTag = async rawText => {
    setScanError('');
    let clean = String(rawText || '').trim();
    if (clean.includes('tag=')) {
      const m = clean.match(/[?&]tag=([^&#]+)/i);
      if (m && m[1]) clean = decodeURIComponent(m[1]);
    }
    clean = clean.trim().toUpperCase();
    if (!clean) {
      setScanError('Enter or scan a valid asset QR code.');
      return;
    }
    try {
      const r = await fetch(`/api/tags/${encodeURIComponent(clean)}`);
      if (r.ok) {
        const d = await r.json();
        if (d.tag) {
          onTagFound(d.tag);
          return;
        }
      }
    } catch (e) {}
    const localTag = ASSET_TAGS_DATA.find(item => item.tag_id.toUpperCase() === clean);
    if (localTag) {
      onTagFound(localTag);
    } else {
      setScanError(`Tag "${clean}" not recognized. Try TAG-SL-402 or TAG-RD-204.`);
    }
  };
  useEffect(() => {
    if (!cameraActive) {
      if (scannerRef.current) {
        try {
          scannerRef.current.stop().catch(() => {});
        } catch (e) {}
        scannerRef.current = null;
      }
      return;
    }
    if (typeof window.Html5Qrcode === 'undefined') {
      setCameraBlocked(true);
      setScanError('Camera scanner library unavailable; upload a QR image photo below.');
      return;
    }
    const scanner = new window.Html5Qrcode('nd-page-qr-region');
    scannerRef.current = scanner;
    scanner.start({
      facingMode: 'environment'
    }, {
      fps: 10,
      qrbox: {
        width: 200,
        height: 200
      }
    }, txt => resolveTag(txt), () => {}).catch(() => {
      setCameraBlocked(true);
      setScanError('Camera access blocked. Upload a QR code photo below or enter the tag ID.');
    });
    return () => {
      try {
        scanner.stop().catch(() => {});
      } catch (e) {}
    };
  }, [cameraActive]);
  const handleFileUpload = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanError('');
    if (typeof window.Html5Qrcode === 'undefined') {
      setScanError('Upload decoder unavailable; enter tag ID manually.');
      return;
    }
    try {
      const sc = new window.Html5Qrcode('nd-page-qr-file-tmp', {
        verbose: false
      });
      const decoded = await sc.scanFile(file, false);
      resolveTag(decoded);
    } catch (err) {
      setScanError('Could not read QR code from photo. Check focus or enter ID.');
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-2xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Scan a QR tag"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Scan municipal pole, bin, or toilet stickers to pre-fill your report automatically.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setCameraActive(prev => !prev),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2.5 rounded-lg text-sm cursor-pointer flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Camera",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, cameraActive ? 'Stop camera' : 'Open camera scanner')), /*#__PURE__*/React.createElement("label", {
    className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-4 py-2.5 rounded-lg text-sm cursor-pointer flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Upload",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, "Upload QR photo"), /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    onChange: handleFileUpload,
    className: "hidden"
  }))), cameraActive && !cameraBlocked && /*#__PURE__*/React.createElement("div", {
    id: "nd-page-qr-region",
    className: "w-full min-h-[220px] rounded-xl overflow-hidden bg-slate-900 border border-slate-200"
  }), /*#__PURE__*/React.createElement("div", {
    id: "nd-page-qr-file-tmp",
    className: "hidden"
  }), scanError && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3 font-semibold"
  }, scanError), /*#__PURE__*/React.createElement("div", {
    className: "border-t border-slate-200 pt-4 space-y-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-sm font-semibold text-slate-900 block"
  }, "Or enter Asset Tag ID manually"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: qrInput,
    onChange: e => setQrInput(e.target.value),
    placeholder: "e.g. TAG-SL-402, TAG-RD-204",
    className: "flex-1 min-w-0 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => resolveTag(qrInput),
    className: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-3.5 sm:px-4 py-2 rounded-lg text-sm cursor-pointer shrink-0 whitespace-nowrap"
  }, "Open report")))));
}

// 8. TUTORIAL, HELP & VOICE INPUT SETTINGS (LEFT TOC + RIGHT CONTENT)
function HelpAndVoiceView({
  voiceLangPref,
  setVoiceLangPref,
  onOpenTourModal,
  onNavigate,
  t
}) {
  const [section, setSection] = useState('tour');
  const toc = [{
    id: 'tour',
    label: 'Quick tutorial'
  }, {
    id: 'voice',
    label: 'Voice input settings'
  }, {
    id: 'qr',
    label: 'QR & map pinning'
  }, {
    id: 'tiers',
    label: 'Priority tiers & SLA'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-5xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Tutorial and help"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Step-by-step guide, voice input language preferences, and SLA priority tiers.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "md:col-span-4 bg-white border border-slate-200 rounded-xl p-2 shadow-sm space-y-1",
    "aria-label": "Help table of contents"
  }, toc.map(item => /*#__PURE__*/React.createElement("button", {
    key: item.id,
    type: "button",
    onClick: () => setSection(item.id),
    className: `w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition cursor-pointer ${section === item.id ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold' : 'text-slate-700 hover:bg-slate-50'}`
  }, item.label))), /*#__PURE__*/React.createElement("div", {
    className: "md:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4"
  }, section === 'tour' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.125rem] font-semibold text-slate-900"
  }, "How NagarDrishti works"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Take the interactive walkthrough or jump straight into any core task."), /*#__PURE__*/React.createElement("ol", {
    className: "list-decimal pl-5 space-y-2 text-sm text-slate-700"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Report a problem:"), " Upload a site photo, pin the spot on OpenStreetMap, and describe it by typing or speaking."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Check status:"), " Search any ticket ID (even lowercase without dashes) to see live repair stages and pin maps."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", null, "Ask Drishti:"), " Draft a complaint from rough notes or ask for status updates in seconds.")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenTourModal,
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
  }, "Launch interactive tour")), section === 'voice' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.125rem] font-semibold text-slate-900"
  }, "Voice input settings"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Choose the default language for microphone dictation inside the Report form. Works on Chrome and Edge."), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 max-w-sm"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block"
  }, "Preferred dictation language"), /*#__PURE__*/React.createElement("select", {
    value: voiceLangPref,
    onChange: e => setVoiceLangPref(e.target.value),
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold text-slate-800"
  }, /*#__PURE__*/React.createElement("option", {
    value: "en-IN"
  }, "English \u2014 India (en-IN)"), /*#__PURE__*/React.createElement("option", {
    value: "hi-IN"
  }, "\u0939\u093F\u0928\u094D\u0926\u0940 \u2014 Hindi (hi-IN)"), /*#__PURE__*/React.createElement("option", {
    value: "pa-IN"
  }, "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40 \u2014 Punjabi (pa-IN)"))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('report'),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
  }, "Try voice input in Report")), section === 'qr' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.125rem] font-semibold text-slate-900"
  }, "QR tags & Pick a spot"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Public poles, bins, and toilets display Asset QR codes linking to ", /*#__PURE__*/React.createElement("code", null, "/report?tag=TAG-SL-402"), ". Opening or scanning a tag fills sector and GPS automatically."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('qr_scan'),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
  }, "Open Scan a QR tag")), section === 'tiers' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-[1.125rem] font-semibold text-slate-900"
  }, "Priority tiers & SLA targets"), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5 text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 border border-slate-200 rounded-lg flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: "Critical",
    t: t
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-600"
  }, "Hazard + school/hospital within 200m \xB7 24h SLA")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border border-slate-200 rounded-lg flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: "High",
    t: t
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-600"
  }, "Major defect or safety hazard \xB7 Same-day / 24h SLA")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border border-slate-200 rounded-lg flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: "Medium",
    t: t
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-600"
  }, "Moderate municipal wear \xB7 7-day zone batch")), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border border-slate-200 rounded-lg flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: "Low",
    t: t
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-600"
  }, "Routine maintenance \xB7 14-day schedule")))))));
}

// 9. SHARE FEEDBACK VIEW (CENTERED SINGLE CARD)
function ShareFeedbackView({
  onNavigate
}) {
  const CONTACT_EMAIL = 'support@nagardrishti.gov.in';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Bug');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [err, setErr] = useState('');
  const handleSubmit = async e => {
    e.preventDefault();
    setErr('');
    if (message.trim().length < 10 || message.trim().length > 1000) {
      setErr('Message must be between 10 and 1000 characters.');
      return;
    }
    setSubmitting(true);
    try {
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          message: message.trim()
        })
      });
      if (resp.ok) {
        setSubmittedOk(true);
      } else {
        setErr('Could not submit feedback. Check your inputs and try again.');
      }
    } catch (error) {
      setErr('Network error while submitting feedback.');
    } finally {
      setSubmitting(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-lg mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Share feedback"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Direct support email:", ' ', /*#__PURE__*/React.createElement("a", {
    href: `mailto:${CONTACT_EMAIL}`,
    className: "text-[#2563EB] font-semibold hover:underline"
  }, CONTACT_EMAIL))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
  }, submittedOk ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-4 text-center py-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 mx-auto rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "CheckCircle2",
    size: 24
  })), /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-semibold text-slate-900"
  }, "Thank you, we have received your feedback."), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Your note has been logged with the portal support desk."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('home'),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-5 py-2 rounded-lg text-sm cursor-pointer"
  }, "Return home")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit,
    className: "space-y-4"
  }, err && /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-red-50 border border-red-200 text-red-800 rounded-lg text-xs font-semibold"
  }, err), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block mb-1"
  }, "Your name (optional)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: name,
    onChange: e => setName(e.target.value),
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block mb-1"
  }, "Email (optional)"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    value: email,
    onChange: e => setEmail(e.target.value),
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block mb-1"
  }, "Category"), /*#__PURE__*/React.createElement("select", {
    value: category,
    onChange: e => setCategory(e.target.value),
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Bug"
  }, "Bug"), /*#__PURE__*/React.createElement("option", {
    value: "Suggestion"
  }, "Suggestion"), /*#__PURE__*/React.createElement("option", {
    value: "Complaint about a report"
  }, "Complaint about a report"), /*#__PURE__*/React.createElement("option", {
    value: "Other"
  }, "Other"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-xs mb-1"
  }, /*#__PURE__*/React.createElement("label", {
    className: "font-semibold text-slate-700"
  }, "Message *"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-500"
  }, message.length, " / 1000")), /*#__PURE__*/React.createElement("textarea", {
    rows: "4",
    required: true,
    value: message,
    onChange: e => setMessage(e.target.value),
    placeholder: "Share your feedback, bug details, or suggestion (10 to 1000 characters)...",
    className: "w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: submitting,
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white font-semibold py-2.5 rounded-lg text-sm transition cursor-pointer"
  }, submitting ? 'Sending...' : 'Submit feedback'))));
}

// ========================================================
// OFFICER VIEWS: OFFICER DASHBOARD (COMMAND & CONTROL),
// FIELD WORK (PATROL), ANALYTICS, DRISHTI INSIGHTS & PRINT QR
// ========================================================

// 1. OFFICER DASHBOARD (LEFT FILTER COLUMN + CENTER LIST/MAP/SPLIT + RIGHT DETAIL PANEL)
function OfficerCommandDashboard({
  issues,
  selectedIssue,
  onSelectIssue,
  onAssignCrew,
  onUpdateStatus,
  onBulkUpdateStatus,
  onSimulateFix,
  onReopenIssue,
  onOpenExplainModal,
  onUpdateIssue,
  initialFilterChip = 'all',
  jurisdiction,
  t,
  lang
}) {
  const [centerTab, setCenterTab] = useState('list'); // 'list' | 'map' | 'split'
  const [activeChip, setActiveChip] = useState(initialFilterChip || 'all');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('priority');
  const [selectedIds, setSelectedIds] = useState([]);
  const [aiQueryText, setAiQueryText] = useState('');
  const [aiAppliedBanner, setAiAppliedBanner] = useState('');

  // Editable Work Order state for active ticket
  const [showWorkOrder, setShowWorkOrder] = useState(false);
  const [woCost, setWoCost] = useState(14500);
  const [woDays, setWoDays] = useState(2);
  const [woCrew, setWoCrew] = useState('');
  useEffect(() => {
    if (initialFilterChip) setActiveChip(initialFilterChip);
  }, [initialFilterChip]);
  useEffect(() => {
    if (selectedIssue) {
      setWoCost(selectedIssue.estCostINR || 14500);
      setWoDays(selectedIssue.estDays || 2);
      setWoCrew(selectedIssue.assignedCrew_en || 'Jalandhar Highway Squad 3');
    }
  }, [selectedIssue?.id]);
  const filteredIssues = useMemo(() => {
    let base = issues || [];
    if (aiQueryText.trim()) {
      const res = executeOfficerAiQuery(aiQueryText, base, lang);
      base = res.filteredIssues;
    }
    const filtered = base.filter(issue => {
      if (activeChip === 'critical' && (issue.severityTier || issue.severity) !== 'Critical') return false;
      if (activeChip === 'sla' && ((issue.slaHoursRemaining ?? 24) > 12 || issue.status === 'Resolved')) return false;
      if (activeChip === 'zone' && !issue.nearSensitiveZone) return false;
      if (activeChip === 'misuse' && !issue.isMisuseFlagged && (issue.authenticityScore || 99) >= 95) return false;
      if (searchText.trim()) {
        const q = searchText.toLowerCase();
        const txt = `${issue.id} ${getLoc(issue, 'title', lang)} ${getLoc(issue, 'ward', lang)} ${getLoc(issue, 'location', lang)}`.toLowerCase();
        if (!txt.includes(q)) return false;
      }
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sortBy === 'sla') return (a.slaHoursRemaining ?? 99) - (b.slaHoursRemaining ?? 99);
      if (sortBy === 'crowd') return (b.affectedCount || 0) - (a.affectedCount || 0);
      if (sortBy === 'newest') return String(b.id).localeCompare(String(a.id));
      return (b.aiPriorityScore || 0) - (a.aiPriorityScore || 0);
    });
  }, [issues, aiQueryText, activeChip, searchText, sortBy, lang]);
  const currentIssue = selectedIssue || filteredIssues[0] || null;
  const handleRunCopilotFilter = e => {
    if (e) e.preventDefault();
    if (!aiQueryText.trim()) {
      setAiAppliedBanner('');
      return;
    }
    const res = executeOfficerAiQuery(aiQueryText, issues, lang);
    setAiAppliedBanner(res.aiSummary);
  };
  const toggleSelectId = id => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const resetAllFilters = () => {
    setActiveChip('all');
    setSearchText('');
    setAiQueryText('');
    setAiAppliedBanner('');
  };
  const renderIssueList = (compact = false) => {
    if (filteredIssues.length === 0) {
      return /*#__PURE__*/React.createElement(EmptyStateCard, {
        icon: "FilterX",
        title: "No matching issues",
        description: "Try clearing the active filter chip or search term.",
        actionLabel: "Reset filters",
        onAction: resetAllFilters
      });
    }
    return /*#__PURE__*/React.createElement("div", {
      className: `space-y-2.5 overflow-y-auto custom-scrollbar ${compact ? 'max-h-[300px]' : 'max-h-[680px]'} pr-1`
    }, filteredIssues.map(issue => {
      const isSel = currentIssue && currentIssue.id === issue.id;
      const tier = issue.severityTier || issue.severity || 'Medium';
      return /*#__PURE__*/React.createElement("div", {
        key: issue.id,
        className: `bg-white rounded-xl border p-3.5 transition shadow-sm flex items-start gap-2.5 ${isSel ? 'border-[#2563EB] ring-1 ring-[#2563EB]' : 'border-slate-200 hover:border-slate-300'}`
      }, /*#__PURE__*/React.createElement("input", {
        type: "checkbox",
        checked: selectedIds.includes(issue.id),
        onChange: () => toggleSelectId(issue.id),
        className: "mt-1 rounded text-[#2563EB] cursor-pointer",
        "aria-label": `Select ${issue.id}`
      }), /*#__PURE__*/React.createElement("button", {
        type: "button",
        onClick: () => onSelectIssue(issue),
        className: "flex-1 text-left min-w-0 space-y-1.5 cursor-pointer"
      }, /*#__PURE__*/React.createElement("div", {
        className: "flex items-center justify-between gap-2 flex-wrap"
      }, /*#__PURE__*/React.createElement("span", {
        className: "font-mono text-xs font-semibold text-[#2563EB]"
      }, issue.id), /*#__PURE__*/React.createElement("span", {
        className: "font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded"
      }, "Score ", issue.aiPriorityScore || 88)), /*#__PURE__*/React.createElement("p", {
        className: "text-sm font-semibold text-slate-900 leading-snug line-clamp-2"
      }, getLoc(issue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
        className: "text-xs text-slate-600 truncate"
      }, getLoc(issue, 'ward', lang), " \xB7 SLA ", issue.slaHoursRemaining ?? 24, "h left"), /*#__PURE__*/React.createElement("div", {
        className: "flex items-center justify-between gap-2 pt-0.5 flex-wrap"
      }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
        tier: tier,
        t: t
      }), /*#__PURE__*/React.createElement(StatusBadge, {
        status: issue.status,
        t: t
      }))));
    }));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3 bg-white border border-[#D9E2EC] rounded-xl p-4 sm:p-5 shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-xl sm:text-2xl font-semibold text-[#0B3B60]"
  }, "Municipal Command & Triage"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-semibold bg-[#EFF6FF] text-[#0B3B60] border border-blue-200 px-2.5 py-0.5 rounded-full"
  }, jurisdiction?.municipalCorp || 'Municipal Corporation Phagwara (MCP)')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-slate-600"
  }, "Command & Control \u2014 Prioritized triage queue, live issue map, and Before/After verification audit")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => exportIssuesToCsv(filteredIssues),
    className: "bg-[#0B3B60] hover:bg-[#082842] text-white font-semibold px-4 py-2 rounded-lg text-xs flex items-center gap-2 cursor-pointer",
    title: "Download current filtered list as CSV"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Download",
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, "Export CSV"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block"
  }, "Filter list"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: searchText,
    onChange: e => setSearchText(e.target.value),
    placeholder: "Search ID, ward, title...",
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  })), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleRunCopilotFilter,
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block"
  }, "AI search filter"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: aiQueryText,
    onChange: e => setAiQueryText(e.target.value),
    placeholder: "e.g. Ward 4 streetlights",
    className: "flex-1 min-w-0 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shrink-0",
    title: "Apply semantic filter"
  }, "Go")), aiAppliedBanner && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-700 bg-[#EFF6FF] border border-blue-200 rounded-lg p-2"
  }, aiAppliedBanner)), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-700 block"
  }, "Quick filters"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-1"
  }, [{
    key: 'all',
    label: `All active (${issues.length})`
  }, {
    key: 'critical',
    label: 'Critical tier'
  }, {
    key: 'sla',
    label: 'SLA under 12 hours'
  }, {
    key: 'zone',
    label: 'Near school / hospital (200m)'
  }, {
    key: 'misuse',
    label: 'Misuse audit review'
  }].map(chip => /*#__PURE__*/React.createElement("button", {
    key: chip.key,
    type: "button",
    onClick: () => setActiveChip(chip.key),
    className: `w-full text-left px-3 py-2 rounded-lg text-xs transition cursor-pointer ${activeChip === chip.key ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold border border-blue-200' : 'text-slate-700 hover:bg-slate-50 border border-transparent'}`
  }, chip.label)))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5 pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block"
  }, "Sort order"), /*#__PURE__*/React.createElement("select", {
    value: sortBy,
    onChange: e => setSortBy(e.target.value),
    className: "w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-800"
  }, /*#__PURE__*/React.createElement("option", {
    value: "priority"
  }, "Highest priority score"), /*#__PURE__*/React.createElement("option", {
    value: "sla"
  }, "Shortest SLA remaining"), /*#__PURE__*/React.createElement("option", {
    value: "crowd"
  }, "Most citizen support"), /*#__PURE__*/React.createElement("option", {
    value: "newest"
  }, "Newest ticket ID"))), selectedIds.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-semibold text-slate-900"
  }, selectedIds.length, " selected"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-1.5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onBulkUpdateStatus(selectedIds, 'In Progress');
      setSelectedIds([]);
    },
    className: "bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 py-1.5 rounded text-xs font-semibold cursor-pointer"
  }, "Mark In Progress"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onBulkUpdateStatus(selectedIds, 'Resolved');
      setSelectedIds([]);
    },
    className: "bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 py-1.5 rounded text-xs font-semibold cursor-pointer"
  }, "Mark Resolved")))), /*#__PURE__*/React.createElement("section", {
    className: "lg:col-span-5 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-1.5 shadow-sm flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1",
    role: "tablist",
    "aria-label": "Dashboard view mode"
  }, [{
    id: 'list',
    icon: 'List',
    label: 'List'
  }, {
    id: 'map',
    icon: 'Map',
    label: 'Map'
  }, {
    id: 'split',
    icon: 'Columns2',
    label: 'Split'
  }].map(tab => /*#__PURE__*/React.createElement("button", {
    key: tab.id,
    type: "button",
    onClick: () => setCenterTab(tab.id),
    className: `px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${centerTab === tab.id ? 'bg-[#2563EB] text-white' : 'text-slate-600 hover:bg-slate-100'}`
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: tab.icon,
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, tab.label)))), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-500 px-2"
  }, filteredIssues.length, " issues")), centerTab === 'list' && renderIssueList(false), centerTab === 'map' && /*#__PURE__*/React.createElement(LeafletGovMap, {
    issues: filteredIssues,
    selectedIssue: currentIssue,
    onSelectIssue: onSelectIssue,
    center: jurisdiction?.lat ? [jurisdiction.lat, jurisdiction.lng] : undefined,
    t: t,
    lang: lang
  }), centerTab === 'split' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement(LeafletGovMap, {
    issues: filteredIssues,
    selectedIssue: currentIssue,
    onSelectIssue: onSelectIssue,
    center: jurisdiction?.lat ? [jurisdiction.lat, jurisdiction.lng] : undefined,
    t: t,
    lang: lang,
    mapHeight: "280px"
  }), renderIssueList(true))), /*#__PURE__*/React.createElement("aside", {
    className: "lg:col-span-4 space-y-4"
  }, !currentIssue ? /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "FileSearch",
    title: "No issue selected",
    description: "Select an issue from the list or map to view full inspection telemetry."
  }) : /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-2 border-b border-slate-200 pb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 flex-wrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-xs font-semibold text-[#2563EB]"
  }, currentIssue.id), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: currentIssue.severityTier || currentIssue.severity,
    t: t
  }), /*#__PURE__*/React.createElement(StatusBadge, {
    status: currentIssue.status,
    t: t
  }))), /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-slate-900 leading-snug"
  }, getLoc(currentIssue, 'title', lang)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600"
  }, getLoc(currentIssue, 'location', lang), " \xB7 ", getLoc(currentIssue, 'ward', lang), " \xB7 SLA ", currentIssue.slaHoursRemaining ?? 24, "h left")), /*#__PURE__*/React.createElement(ContextScoringCard, {
    issue: currentIssue,
    onOpenExplainModal: onOpenExplainModal,
    t: t,
    lang: lang
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-700 block"
  }, "Before & After Inspection"), /*#__PURE__*/React.createElement(BeforeAfterSlider, {
    beforeUrl: currentIssue.beforeUrl || currentIssue.imageUrl,
    afterUrl: currentIssue.afterUrl || currentIssue.imageUrl
  })), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-slate-900 flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "GitBranch",
    size: 14,
    className: "text-[#2563EB]"
  }), /*#__PURE__*/React.createElement("span", null, "Cluster root-cause telemetry")), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 leading-relaxed"
  }, currentIssue.clusterRootCause_en || `${currentIssue.affectedCount || 1} citizen reports within this sector. Preventive ward inspection recommended.`), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-700 font-semibold"
  }, currentIssue.isMisuseFlagged ? 'Flagged for misuse review' : 'Verification check: Passed'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onUpdateIssue(currentIssue.id, {
      isMisuseFlagged: !currentIssue.isMisuseFlagged
    }),
    className: "text-[#2563EB] font-semibold hover:underline cursor-pointer"
  }, currentIssue.isMisuseFlagged ? 'Clear flag' : 'Flag for audit'))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, "Work Order (MoHUA WO-4)"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowWorkOrder(prev => !prev),
    className: "text-[#2563EB] font-semibold hover:underline cursor-pointer"
  }, showWorkOrder ? 'Hide' : 'Edit work order')), showWorkOrder && /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5 pt-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[11px] text-slate-600 block mb-0.5"
  }, "Budget (INR)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: woCost,
    onChange: e => setWoCost(Number(e.target.value)),
    className: "w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[11px] text-slate-600 block mb-0.5"
  }, "Est. days"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: woDays,
    onChange: e => setWoDays(Number(e.target.value)),
    className: "w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs"
  }))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onUpdateIssue(currentIssue.id, {
        estCostINR: woCost,
        estDays: woDays,
        assignedCrew_en: woCrew,
        workOrderIssued: true
      });
      setShowWorkOrder(false);
    },
    className: "w-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 py-1.5 rounded-lg font-semibold cursor-pointer"
  }, "Save work order"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[11px] font-semibold text-slate-600 block mb-1"
  }, "Assigned crew"), /*#__PURE__*/React.createElement("select", {
    value: currentIssue.assignedCrew_en || 'Jalandhar Highway Squad 3',
    onChange: e => onAssignCrew(currentIssue.id, e.target.value),
    className: "w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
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
    className: "text-[11px] font-semibold text-slate-600 block mb-1"
  }, "Status"), /*#__PURE__*/React.createElement("select", {
    value: currentIssue.status,
    onChange: e => onUpdateStatus(currentIssue.id, e.target.value),
    className: "w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
  }, /*#__PURE__*/React.createElement("option", {
    value: "Submitted"
  }, "Submitted"), /*#__PURE__*/React.createElement("option", {
    value: "Verified"
  }, "Verified"), /*#__PURE__*/React.createElement("option", {
    value: "Assigned"
  }, "Assigned"), /*#__PURE__*/React.createElement("option", {
    value: "In Progress"
  }, "In Progress"), /*#__PURE__*/React.createElement("option", {
    value: "Resolved"
  }, "Resolved")))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-2 pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onSimulateFix(currentIssue.id),
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 rounded-lg text-sm cursor-pointer"
  }, "Verify & close fix"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onReopenIssue(currentIssue.id),
    className: "w-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold py-2 rounded-lg text-xs cursor-pointer"
  }, "Reopen / escalate"))))));
}

// 2. ANALYTICS VIEW (KPI ROW + CLEAN CHARTS + WORKLOAD)
function AnalyticsView({
  issues = [],
  t
}) {
  const openCount = issues.filter(i => i.status !== 'Resolved').length;
  const critCount = issues.filter(i => (i.severityTier || i.severity) === 'Critical').length;
  const slaRisk = issues.filter(i => (i.slaHoursRemaining ?? 24) <= 12 && i.status !== 'Resolved').length;
  const resolvedCount = issues.filter(i => i.status === 'Resolved').length;
  const byCategory = useMemo(() => {
    const counts = {};
    CIVIC_CATEGORIES.forEach(c => {
      counts[c.id] = 0;
    });
    issues.forEach(i => {
      counts[i.category] = (counts[i.category] || 0) + 1;
    });
    const maxVal = Math.max(1, ...Object.values(counts));
    return CIVIC_CATEGORIES.map(c => ({
      id: c.id,
      label: t?.categories?.[c.id] || c.id,
      count: counts[c.id] || 0,
      pct: Math.round((counts[c.id] || 0) / maxVal * 100)
    }));
  }, [issues, t]);
  const teamStats = useMemo(() => calculateTeamWorkload(issues), [issues]);
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-6xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Analytics"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Ward performance metrics, category volume, and squad workloads.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 md:grid-cols-4 gap-4"
  }, [{
    label: 'Open issues',
    val: openCount,
    sub: 'Active across wards'
  }, {
    label: 'Critical tier',
    val: critCount,
    sub: '24h immediate dispatch'
  }, {
    label: 'SLA under 12h',
    val: slaRisk,
    sub: 'Approaching deadline'
  }, {
    label: 'Resolved',
    val: resolvedCount,
    sub: 'Avg turnaround 18.4h'
  }].map((kpi, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    className: "bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-slate-500 block"
  }, kpi.label), /*#__PURE__*/React.createElement("span", {
    className: "text-[1.75rem] font-semibold text-slate-900 block font-mono"
  }, kpi.val), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-500 block"
  }, kpi.sub)))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-slate-900"
  }, "Issues by category"), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, byCategory.map(row => /*#__PURE__*/React.createElement("div", {
    key: row.id,
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-xs text-slate-700"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold"
  }, row.label), /*#__PURE__*/React.createElement("span", {
    className: "font-mono"
  }, row.count)), /*#__PURE__*/React.createElement("div", {
    className: "w-full bg-slate-100 h-2 rounded-full overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#2563EB] h-full rounded-full transition-all",
    style: {
      width: `${row.pct}%`
    }
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-slate-900"
  }, "Crew workload summary"), teamStats.length === 0 ? /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "Users",
    title: "No crews assigned yet",
    description: "Assign squads from the Officer dashboard to track workload."
  }) : /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-left text-xs border-collapse"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "border-b border-slate-200 text-slate-500"
  }, /*#__PURE__*/React.createElement("th", {
    className: "py-2 font-semibold"
  }, "Crew unit"), /*#__PURE__*/React.createElement("th", {
    className: "py-2 font-semibold text-right"
  }, "Active"), /*#__PURE__*/React.createElement("th", {
    className: "py-2 font-semibold text-right"
  }, "Critical"), /*#__PURE__*/React.createElement("th", {
    className: "py-2 font-semibold text-right"
  }, "Resolved"))), /*#__PURE__*/React.createElement("tbody", {
    className: "divide-y divide-slate-200"
  }, teamStats.map((row, idx) => /*#__PURE__*/React.createElement("tr", {
    key: idx
  }, /*#__PURE__*/React.createElement("td", {
    className: "py-2.5 font-semibold text-slate-800"
  }, row.crew), /*#__PURE__*/React.createElement("td", {
    className: "py-2.5 text-right font-mono"
  }, row.active), /*#__PURE__*/React.createElement("td", {
    className: "py-2.5 text-right font-mono text-red-700"
  }, row.critical), /*#__PURE__*/React.createElement("td", {
    className: "py-2.5 text-right font-mono text-slate-600"
  }, row.resolved)))))))));
}

// 3. DRISHTI INSIGHTS VIEW (OFFICER AI INSIGHTS + LIVE NLP QUERY)
function DrishtiInsightsView({
  issues,
  onJumpWithFilter,
  lang,
  t
}) {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const insightsList = [{
    title: 'GT Road monsoon runoff cluster',
    desc: '4 open pothole and drainage defects within 350m corridor. Batch repair recommended before next rainfall.',
    chip: 'critical'
  }, {
    title: 'Sensitive 200m school & hospital perimeter alerts',
    desc: `${issues.filter(i => i.nearSensitiveZone).length} active reports sit inside 200m buffer zones requiring 24h turnaround.`,
    chip: 'zone'
  }, {
    title: 'Audit & authenticity review queue',
    desc: `${issues.filter(i => i.isMisuseFlagged || (i.authenticityScore || 99) < 95).length} tickets flagged for secondary photo and GPS verification.`,
    chip: 'misuse'
  }];
  const handleAsk = async preset => {
    const q = preset || query;
    if (!q.trim()) return;
    setLoading(true);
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
        const d = await resp.json();
        setAnswer(d);
        setLoading(false);
        return;
      }
    } catch (e) {}
    const res = executeOfficerAiQuery(q, issues, lang);
    setAnswer({
      answer: res.aiSummary,
      data_points: res.filteredIssues.slice(0, 4).map(i => ({
        id: i.id,
        title: getLoc(i, 'title', lang),
        severity: i.severity
      }))
    });
    setLoading(false);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-5xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Drishti insights"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Pattern synthesis across corridors, sensitive zones, and live officer queries.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-4"
  }, insightsList.map((card, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 text-[#2563EB]"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Sparkles",
    size: 16
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold"
  }, "Insight ", i + 1)), /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-slate-900"
  }, card.title), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-600 leading-relaxed"
  }, card.desc)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onJumpWithFilter(card.chip),
    className: "text-left text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer flex items-center gap-1"
  }, /*#__PURE__*/React.createElement("span", null, "Inspect in Officer dashboard"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "ArrowRight",
    size: 13
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-slate-900"
  }, "Ask Drishti over live grievances"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, ['Which critical issues are in the triage queue?', 'Show streetlight defect reports', 'Summarize Ward 4 complaints and sensitive zones'].map((preset, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    type: "button",
    onClick: () => {
      setQuery(preset);
      handleAsk(preset);
    },
    className: "bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 px-3 py-1.5 rounded-lg cursor-pointer"
  }, preset))), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      handleAsk();
    },
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: query,
    onChange: e => setQuery(e.target.value),
    placeholder: "Ask a question about wards, SLAs, or categories...",
    className: "flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: loading || !query.trim(),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-5 py-2 rounded-lg text-sm cursor-pointer shrink-0"
  }, loading ? 'Analyzing...' : 'Ask')), loading && /*#__PURE__*/React.createElement(SkeletonCardList, {
    count: 2
  }), !loading && answer && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-semibold text-slate-900"
  }, answer.answer), answer.data_points && answer.data_points.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, answer.data_points.map((dp, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    className: "bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-mono font-semibold text-[#2563EB]"
  }, dp.id || dp.metric), /*#__PURE__*/React.createElement("span", {
    className: "truncate text-slate-700"
  }, dp.title || dp.value), dp.severity && /*#__PURE__*/React.createElement(SeverityTierBadge, {
    tier: dp.severity,
    t: t
  })))))));
}

// 4. PRINT QR TAGS PAGE (OFFICER PRINTABLE A4 SHEET)
function PrintQrTagsView() {
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-5xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3 no-print"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Print QR tags"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Mount printed QR tags on poles, bins, and public toilets for 1-scan citizen reporting.")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => window.print(),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-5 py-2.5 rounded-lg text-sm cursor-pointer flex items-center gap-2",
    "aria-label": "Print QR Tags A4"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Printer",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, "Print A4 sheet"))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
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
      className: "border border-slate-300 rounded-xl p-4 text-center space-y-2.5 bg-slate-50"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between border-b border-slate-200 pb-1.5 text-xs font-semibold text-slate-800"
    }, /*#__PURE__*/React.createElement("span", null, "NagarDrishti Asset"), /*#__PURE__*/React.createElement("span", {
      className: "font-mono text-[#2563EB]"
    }, tag.tag_id)), /*#__PURE__*/React.createElement("div", {
      className: "w-28 h-28 mx-auto border border-slate-300 bg-white p-1.5 rounded-lg flex items-center justify-center"
    }, qrImgSrc ? /*#__PURE__*/React.createElement("img", {
      src: qrImgSrc,
      alt: `QR code for ${tag.tag_id}`,
      className: "w-full h-full object-contain"
    }) : /*#__PURE__*/React.createElement(LucideIcon, {
      name: "QrCode",
      size: 48,
      className: "text-slate-700"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "text-sm font-semibold text-slate-900"
    }, tag.asset_name), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-600"
    }, tag.category, " \xB7 ", tag.ward), /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-mono text-slate-500 mt-0.5"
    }, tag.lat, ", ", tag.lng)));
  }))));
}

// ========================================================
// NATIONWIDE LOCATION LINKER, UNIFIED LOGIN, PATROL, FOOTER & APP SHELL
// ========================================================

// Shared Nationwide India Location Permission + State / District / Pincode -> Auto-Linked ULB Component
function NationwideLocationPickerPanel({
  draftLoc,
  onChangeDraftLoc,
  compact = false
}) {
  const [gpsStatus, setGpsStatus] = useState('');
  const [showMapStep, setShowMapStep] = useState(false);
  const statesList = Object.keys(INDIA_JURISDICTION_CATALOG);
  const stateDistricts = INDIA_JURISDICTION_CATALOG[draftLoc.state] || [];
  const applyAndLink = async patch => {
    const merged = {
      ...draftLoc,
      ...patch
    };
    const localResolved = resolvePanIndiaJurisdiction(merged);
    onChangeDraftLoc(localResolved);
    try {
      const resp = await fetch('/api/jurisdiction/resolve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(merged)
      });
      if (resp.ok) {
        const d = await resp.json();
        if (d && d.municipalCorp) {
          onChangeDraftLoc({
            state: d.state,
            district: d.district,
            pincode: d.pincode,
            lat: d.lat,
            lng: d.lng,
            municipalCorp: d.municipalCorp,
            department: d.department,
            autoLinked: true
          });
        }
      }
    } catch (e) {}
  };
  const handleRequestGps = () => {
    setGpsStatus('Requesting location permission...');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('Browser GPS unavailable; select State, District & Pincode below.');
      return;
    }
    navigator.geolocation.getCurrentPosition(async pos => {
      const lat = Number(pos.coords.latitude.toFixed(5));
      const lng = Number(pos.coords.longitude.toFixed(5));
      setGpsStatus(`Location granted (${lat}°N, ${lng}°E)`);
      const localResolved = resolvePanIndiaJurisdiction({
        lat,
        lng
      });
      onChangeDraftLoc(localResolved);
      try {
        const resp = await fetch('/api/jurisdiction/resolve', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            lat,
            lng
          })
        });
        if (resp.ok) {
          const d = await resp.json();
          if (d && d.municipalCorp) {
            onChangeDraftLoc(d);
          }
        }
      } catch (e) {}
    }, () => {
      setGpsStatus('Location permission denied — set State, District & Pincode manually below.');
    }, {
      timeout: 6000
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-[#F4F7FA] border border-[#D9E2EC] rounded-xl p-4 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-0.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-[#0B3B60] flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Globe2",
    size: 14,
    className: "text-[#FF671F]"
  }), /*#__PURE__*/React.createElement("span", null, "Nationwide India Jurisdiction & Auto-Link")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-600"
  }, "Set GPS or State, District & Pincode anywhere in India.")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleRequestGps,
    className: "bg-white hover:bg-blue-50 text-[#0B3B60] border border-[#0B3B60]/30 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition shrink-0"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "LocateFixed",
    size: 13,
    className: "text-[#FF671F]"
  }), /*#__PURE__*/React.createElement("span", null, "Allow GPS Location"))), gpsStatus && /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] font-semibold text-[#0B3B60] bg-blue-50 border border-blue-200 rounded-lg px-3 py-1.5"
  }, gpsStatus), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[11px] font-semibold text-slate-700 block mb-1"
  }, "State / UT"), /*#__PURE__*/React.createElement("select", {
    value: draftLoc.state || 'Punjab',
    onChange: e => {
      const st = e.target.value;
      const firstDist = (INDIA_JURISDICTION_CATALOG[st] || [])[0];
      applyAndLink({
        state: st,
        district: firstDist ? firstDist.district : '',
        pincode: firstDist ? firstDist.pincode : '',
        lat: firstDist?.lat,
        lng: firstDist?.lng
      });
    },
    "aria-label": "Select Indian State",
    className: "w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }, statesList.map(st => /*#__PURE__*/React.createElement("option", {
    key: st,
    value: st
  }, st)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[11px] font-semibold text-slate-700 block mb-1"
  }, "District / City"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    list: "nd-district-options",
    value: draftLoc.district || '',
    onChange: e => {
      const val = e.target.value;
      const match = stateDistricts.find(d => d.district.toLowerCase() === val.toLowerCase());
      applyAndLink({
        state: draftLoc.state,
        district: val,
        pincode: match ? match.pincode : draftLoc.pincode,
        lat: match ? match.lat : undefined,
        lng: match ? match.lng : undefined
      });
    },
    placeholder: "District or City name",
    "aria-label": "Enter Indian District or City",
    className: "w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }), /*#__PURE__*/React.createElement("datalist", {
    id: "nd-district-options"
  }, stateDistricts.map(d => /*#__PURE__*/React.createElement("option", {
    key: d.district,
    value: d.district
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-[11px] font-semibold text-slate-700 block mb-1"
  }, "Pincode (6 digits)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    maxLength: 6,
    value: draftLoc.pincode || '',
    onChange: e => {
      const pin = e.target.value.replace(/\D/g, '').slice(0, 6);
      if (pin.length === 6) {
        applyAndLink({
          state: draftLoc.state,
          district: draftLoc.district,
          pincode: pin,
          lat: undefined,
          lng: undefined
        });
      } else {
        onChangeDraftLoc({
          ...draftLoc,
          pincode: pin
        });
      }
    },
    placeholder: "e.g. 400001",
    "aria-label": "Enter 6-digit Pincode",
    className: "w-full bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-mono font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B3B60]"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-emerald-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-0.5 min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-semibold uppercase tracking-wider text-[#138808] block"
  }, "Automatically Linked Municipal Corporation"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-semibold text-[#0B3B60] truncate"
  }, draftLoc.municipalCorp || 'Municipal Corporation Phagwara (MCP)'), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-600 truncate"
  }, draftLoc.department || 'Department of Local Government')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowMapStep(m => !m),
    className: "px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#0B3B60] text-xs font-semibold border border-blue-200 cursor-pointer shrink-0"
  }, showMapStep ? 'Hide map pin' : 'Adjust on Map')), showMapStep && /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl p-3"
  }, /*#__PURE__*/React.createElement(LocationPickerCanvas, {
    initialCoords: {
      lat: draftLoc.lat || 31.2536,
      lng: draftLoc.lng || 75.7037
    },
    initialArea: `${draftLoc.district || 'Phagwara'}, ${draftLoc.state || 'Punjab'}`,
    onLocationChange: loc => {
      onChangeDraftLoc({
        ...draftLoc,
        lat: loc.lat,
        lng: loc.lng
      });
    },
    confirmLabel: "Confirm Map Spot",
    onConfirmPin: loc => {
      onChangeDraftLoc({
        ...draftLoc,
        lat: loc.lat,
        lng: loc.lng
      });
      setShowMapStep(false);
    },
    height: compact ? '180px' : '220px'
  })));
}

// Standalone Jurisdiction Picker Modal (accessible anytime from Header, Home, Sidebar, Search)
function JurisdictionModal({
  isOpen,
  onClose,
  jurisdiction,
  onSaveJurisdiction
}) {
  const [draftLoc, setDraftLoc] = useState(jurisdiction);
  useEffect(() => {
    if (isOpen && jurisdiction) setDraftLoc(jurisdiction);
  }, [isOpen, jurisdiction]);
  if (!isOpen) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl shadow-xl max-w-xl w-full border border-[#D9E2EC] overflow-hidden max-h-[90vh] flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#082842] text-white p-5 border-b-2 border-[#FF671F] flex items-center justify-between shrink-0"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold"
  }, "Select City, District & Municipal Corporation"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-300"
  }, "Pan-India Automatic Municipal Department Routing")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 cursor-pointer",
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 space-y-4 overflow-y-auto"
  }, /*#__PURE__*/React.createElement(NationwideLocationPickerPanel, {
    draftLoc: draftLoc,
    onChangeDraftLoc: setDraftLoc
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end gap-3 pt-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onSaveJurisdiction(draftLoc);
      onClose();
    },
    className: "px-5 py-2 rounded-lg bg-[#0B3B60] hover:bg-[#082842] text-white text-xs font-semibold cursor-pointer"
  }, "Link Municipal Department & Center Map")))));
}

// 1. UNIFIED LOGIN + OFFICER INTEGRATED LOGIN + NATIONWIDE LOCATION PERMISSION MODAL
function IntroLoginModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(IntroLoginModalInner, props);
}
function IntroLoginModalInner({
  onClose,
  onLogin,
  initialTab = 'citizen',
  jurisdiction,
  lang,
  t
}) {
  const [loginTab, setLoginTab] = useState(initialTab);
  const [step, setStep] = useState(1);
  const [mobileInput, setMobileInput] = useState('');
  const [formattedPhone, setFormattedPhone] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [resendCount, setResendCount] = useState(0);
  const [officerIdInput, setOfficerIdInput] = useState('NIC-MOHUA-84920');
  const [draftLoc, setDraftLoc] = useState(jurisdiction || resolvePanIndiaJurisdiction({}));
  useEffect(() => {
    setLoginTab(initialTab || 'citizen');
  }, [initialTab]);
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown(c => c > 0 ? c - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, [countdown]);
  const handleSendOtp = async (e, overridePhone = null) => {
    if (e) e.preventDefault();
    setErrorMsg('');
    const digits = (overridePhone || mobileInput).replace(/\D/g, '').slice(-10);
    if (digits.length !== 10) {
      setErrorMsg('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    const e164 = `+91${digits}`;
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
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setErrorMsg(data.detail || 'Could not dispatch OTP. Please try again.');
        setLoading(false);
        return;
      }
      setDevOtp(data.dev_otp || '');
      setResendCount(data.resends_used || 1);
      setCountdown(30);
      setStep(2);
    } catch (err) {
      setErrorMsg('Network error reaching authentication service.');
    } finally {
      setLoading(false);
    }
  };
  const handleVerifyOtp = async e => {
    e.preventDefault();
    setErrorMsg('');
    if (!otpInput || otpInput.length < 4) {
      setErrorMsg('Enter the verification code sent to your phone.');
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
          otp: otpInput.trim()
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setErrorMsg(data.detail || 'Incorrect verification code.');
        setLoading(false);
        return;
      }
      onLogin({
        name: `Citizen (${formattedPhone.slice(-4)})`,
        phone: formattedPhone,
        role: 'citizen'
      }, draftLoc);
      onClose();
    } catch (err) {
      setErrorMsg('Network error during verification.');
    } finally {
      setLoading(false);
    }
  };
  const handleOfficerSignIn = e => {
    e.preventDefault();
    const idClean = officerIdInput.trim() || 'NIC-MOHUA-84920';
    onLogin({
      name: `Officer (${idClean})`,
      employeeId: idClean,
      role: 'officer'
    }, draftLoc);
    onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl shadow-xl max-w-xl w-full border border-[#D9E2EC] overflow-hidden max-h-[92vh] flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#082842] text-white p-5 border-b-2 border-[#FF671F] flex items-center justify-between shrink-0"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold"
  }, "Sign in to NagarDrishti"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-300"
  }, "Unified Citizen OTP & Municipal Officer Login \xB7 Pan-India Location Link")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/10 cursor-pointer",
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 space-y-4 overflow-y-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex bg-slate-100 p-1 rounded-xl border border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setLoginTab('citizen');
      setErrorMsg('');
    },
    className: `flex-1 py-2 text-xs font-semibold rounded-lg cursor-pointer transition ${loginTab === 'citizen' ? 'bg-[#0B3B60] text-white shadow-sm' : 'text-slate-700'}`
  }, "Citizen OTP Login"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setLoginTab('officer');
      setErrorMsg('');
    },
    className: `flex-1 py-2 text-xs font-semibold rounded-lg cursor-pointer transition ${loginTab === 'officer' ? 'bg-[#FF671F] text-white shadow-sm' : 'text-slate-700'}`
  }, "Officer / Engineer Login")), /*#__PURE__*/React.createElement(NationwideLocationPickerPanel, {
    draftLoc: draftLoc,
    onChangeDraftLoc: setDraftLoc,
    compact: true
  }), errorMsg && /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-red-50 border border-red-200 text-red-800 rounded-lg text-xs font-semibold"
  }, errorMsg), devOtp && step === 2 && /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-[#EFF6FF] border border-blue-200 rounded-lg text-xs text-slate-800 flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", null, "DEV MODE OTP: ", /*#__PURE__*/React.createElement("strong", {
    className: "font-mono text-[#2563EB]"
  }, devOtp)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOtpInput(devOtp),
    className: "bg-white border border-blue-300 text-[#2563EB] px-2.5 py-1 rounded text-xs font-semibold cursor-pointer"
  }, "Auto-fill")), loginTab === 'citizen' ? step === 1 ? /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSendOtp,
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block mb-1"
  }, "Indian mobile number (+91)"), /*#__PURE__*/React.createElement("div", {
    className: "flex"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bg-slate-100 border border-r-0 border-slate-300 rounded-l-lg px-3 py-2 text-xs font-mono font-semibold text-slate-700"
  }, "+91"), /*#__PURE__*/React.createElement("input", {
    type: "tel",
    value: mobileInput,
    onChange: e => setMobileInput(e.target.value),
    placeholder: "9876543210",
    maxLength: 10,
    className: "flex-1 bg-white border border-slate-300 rounded-r-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }))), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: loading,
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 rounded-lg text-sm cursor-pointer disabled:opacity-50"
  }, loading ? 'Sending OTP...' : 'Send OTP')) : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleVerifyOtp,
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs text-slate-600"
  }, /*#__PURE__*/React.createElement("span", null, "Sent to ", /*#__PURE__*/React.createElement("strong", {
    className: "font-mono"
  }, formattedPhone)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStep(1),
    className: "text-[#2563EB] font-semibold hover:underline cursor-pointer"
  }, "Change number")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: otpInput,
    onChange: e => setOtpInput(e.target.value),
    placeholder: "Enter 6-digit OTP",
    maxLength: 6,
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-center text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: loading,
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 rounded-lg text-sm cursor-pointer"
  }, loading ? 'Verifying...' : 'Verify OTP'), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs text-slate-500"
  }, /*#__PURE__*/React.createElement("span", null, "Resend ", resendCount, "/3 (10m)"), countdown > 0 ? /*#__PURE__*/React.createElement("span", null, "Wait ", countdown, "s") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: resendCount >= 3,
    onClick: () => handleSendOtp(null, formattedPhone),
    className: "text-[#2563EB] font-semibold hover:underline cursor-pointer disabled:opacity-40"
  }, "Resend OTP"))) : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleOfficerSignIn,
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-semibold text-slate-700 block mb-1"
  }, "Officer Employee ID / Parichay SSO"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: officerIdInput,
    onChange: e => setOfficerIdInput(e.target.value),
    placeholder: "NIC-MOHUA-84920",
    className: "w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-2.5 rounded-lg text-sm cursor-pointer"
  }, "Sign in to Officer workspace")))));
}

// 2. INTERACTIVE TOUR MODAL (HOOK-SAFE WRAPPER)
function TourGuideModal(props) {
  if (!props.isOpen) return null;
  return /*#__PURE__*/React.createElement(TourGuideModalInner, props);
}
function TourGuideModalInner({
  onClose
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const steps = [{
    title: '1. Clean navigation',
    desc: 'Use the left sidebar or the 4 tiles on Home to pick one task at a time without crowding.'
  }, {
    title: '2. Report a problem in 3 steps',
    desc: 'Step 1 adds photos or QR tags, Step 2 picks an exact map spot, Step 3 lets you type or speak details.'
  }, {
    title: '3. Check status & Ask Drishti',
    desc: 'Search any ticket ID for its live progress stepper and pin map, or ask Drishti for writing or status help.'
  }, {
    title: '4. Officer dashboard & Field work',
    desc: 'Signed-in officers unlock Command & Control triage, Analytics, Insights, Print QR tags, and 300m Field work batches.'
  }];
  const current = steps[stepIdx] || steps[0];
  const finish = () => {
    safeStorageSet('nagardrishti_tour_completed', 'true');
    onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-xl shadow-lg max-w-md w-full border border-slate-200 p-6 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between border-b border-slate-200 pb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-mono font-semibold text-slate-500"
  }, "Step ", stepIdx + 1, " of ", steps.length), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: finish,
    className: "text-slate-500 hover:text-slate-900 cursor-pointer",
    "aria-label": "Skip tour"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-semibold text-slate-900"
  }, current.title), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600 leading-relaxed"
  }, current.desc)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between pt-2 border-t border-slate-200"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: stepIdx === 0,
    onClick: () => setStepIdx(i => Math.max(0, i - 1)),
    className: "text-sm font-semibold text-slate-600 disabled:opacity-30 cursor-pointer"
  }, "Previous"), stepIdx < steps.length - 1 ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setStepIdx(i => i + 1),
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
  }, "Next") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: finish,
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer"
  }, "Done"))));
}

// 3. FIELD WORK VIEW (ZONE GRID + STOP LIST + INTERACTIVE ZONE MAP)
function FieldPatrolView({
  onSimulateFix,
  t,
  lang
}) {
  const [zones, setZones] = useState([]);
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
  const zoneMapRef = useRef(null);
  const zoneMapInst = useRef(null);
  useEffect(() => {
    fetch('/api/patrol/zones').then(r => r.json()).then(d => {
      if (d.zones && d.zones.length) {
        setZones(d.zones);
        setSelectedZone(d.zones[0]);
      }
    }).catch(() => {
      const fb = [{
        zone_id: 'PZ-WARD-04-A',
        name: 'Ward 4 — GT Road & Hospital Corridor',
        highest_tier: 'Critical',
        issues_count: 2,
        recommended_crew: '2 Electrical Linemen + 1 Jetting Tanker',
        stops: [{
          stop_number: 1,
          issue_id: 'INF-2026-00101',
          title: 'Uncovered Deep Drainage Pit',
          category: 'Drainage',
          severity_tier: 'Critical',
          lat: 31.2528,
          lng: 75.7032,
          address: 'Model Town Crossing',
          google_maps_url: 'https://maps.google.com/?q=31.2528,75.7032',
          osm_url: 'https://www.openstreetmap.org/?mlat=31.2528&mlon=75.7032'
        }, {
          stop_number: 2,
          issue_id: 'INF-2026-00102',
          title: 'Exposed High-Voltage Cable',
          category: 'Streetlights',
          severity_tier: 'Critical',
          lat: 31.2548,
          lng: 75.7042,
          address: 'Opp. Civil Hospital Gate 2',
          google_maps_url: 'https://maps.google.com/?q=31.2548,75.7042',
          osm_url: 'https://www.openstreetmap.org/?mlat=31.2548&mlon=75.7042'
        }]
      }];
      setZones(fb);
      setSelectedZone(fb[0]);
    }).finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    if (!zoneMapRef.current || !selectedZone || typeof L === 'undefined') return;
    if (zoneMapInst.current) {
      try {
        zoneMapInst.current.remove();
      } catch (e) {}
      zoneMapInst.current = null;
    }
    let timer = null;
    try {
      const center = selectedZone.stops?.[0] ? [selectedZone.stops[0].lat, selectedZone.stops[0].lng] : [31.2536, 75.7037];
      const map = L.map(zoneMapRef.current, {
        center,
        zoom: 15
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: 'OpenStreetMap'
      }).addTo(map);
      const latlngs = [];
      (selectedZone.stops || []).forEach(st => {
        if (!st.lat || !st.lng) return;
        latlngs.push([st.lat, st.lng]);
        const icon = L.divIcon({
          className: 'patrol-pin',
          html: `<div style="background:#2563EB;color:#fff;border:2px solid #fff;width:26px;height:26px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;box-shadow:0 2px 6px rgba(0,0,0,0.35);">${st.stop_number}</div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13]
        });
        L.marker([st.lat, st.lng], {
          icon
        }).bindPopup(`${st.stop_number}. ${st.title}`).addTo(map);
      });
      if (latlngs.length > 1) {
        L.polyline(latlngs, {
          color: '#2563EB',
          weight: 3,
          dashArray: '6,6'
        }).addTo(map);
      }
      zoneMapInst.current = map;
      timer = setTimeout(() => {
        if (zoneMapInst.current) zoneMapInst.current.invalidateSize();
      }, 250);
    } catch (e) {}
    return () => {
      if (timer) clearTimeout(timer);
      if (zoneMapInst.current) {
        try {
          zoneMapInst.current.remove();
        } catch (e) {}
        zoneMapInst.current = null;
      }
    };
  }, [selectedZone]);
  const markStopDone = issueId => {
    setCompletedStops(prev => {
      const next = prev.includes(issueId) ? prev : [...prev, issueId];
      safeStorageSet('nagardrishti_patrol_offline_sync', JSON.stringify(next));
      return next;
    });
    if (onSimulateFix) onSimulateFix(issueId);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-6xl mx-auto space-y-6 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-[1.75rem] font-semibold text-slate-900"
  }, "Field work"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "Group nearby issues into ~300m route batches for repair crews (saved offline automatically).")), loading ? /*#__PURE__*/React.createElement(SkeletonCardList, {
    count: 2
  }) : zones.length === 0 ? /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "Route",
    title: "No active patrol batches",
    description: "Nearby open reports will group into 300m crew routes automatically."
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
  }, zones.map(z => {
    const active = selectedZone && selectedZone.zone_id === z.zone_id;
    return /*#__PURE__*/React.createElement("button", {
      key: z.zone_id,
      type: "button",
      onClick: () => setSelectedZone(z),
      className: `text-left bg-white rounded-xl border p-4 shadow-sm transition space-y-2 cursor-pointer ${active ? 'border-[#2563EB] ring-1 ring-[#2563EB]' : 'border-slate-200 hover:border-slate-300'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-mono text-xs font-semibold text-[#2563EB]"
    }, z.zone_id), /*#__PURE__*/React.createElement(SeverityTierBadge, {
      tier: z.highest_tier,
      t: t
    })), /*#__PURE__*/React.createElement("h2", {
      className: "text-sm font-semibold text-slate-900"
    }, z[`name_${lang}`] || z.name), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-600"
    }, z.stops?.length || z.issues_count, " grouped stops \xB7 ", z[`recommended_crew_${lang}`] || z.recommended_crew));
  })), selectedZone && /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-base font-semibold text-slate-900"
  }, "Ordered stops \u2014 ", selectedZone.zone_id), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, (selectedZone.stops || []).map(st => {
    const done = completedStops.includes(st.issue_id);
    return /*#__PURE__*/React.createElement("div", {
      key: st.issue_id,
      className: "p-3.5 border border-slate-200 rounded-xl space-y-2 bg-slate-50"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xs font-mono font-semibold text-slate-900"
    }, "Stop #", st.stop_number, " \xB7 ", st.issue_id), /*#__PURE__*/React.createElement(SeverityTierBadge, {
      tier: st.severity_tier,
      t: t
    })), /*#__PURE__*/React.createElement("p", {
      className: "text-sm font-semibold text-slate-900"
    }, st.title), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-600"
    }, st.address), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center justify-between gap-2 pt-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-3 text-xs font-semibold text-[#2563EB]"
    }, /*#__PURE__*/React.createElement("a", {
      href: st.google_maps_url,
      target: "_blank",
      rel: "noreferrer",
      className: "hover:underline"
    }, "Navigate (Google)"), /*#__PURE__*/React.createElement("a", {
      href: st.osm_url,
      target: "_blank",
      rel: "noreferrer",
      className: "hover:underline"
    }, "Navigate (OSM)")), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => markStopDone(st.issue_id),
      className: `px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${done ? 'bg-slate-200 text-slate-700 border-slate-300' : 'bg-[#2563EB] text-white border-[#2563EB] hover:bg-[#1D4ED8]'}`
    }, done ? 'Completed (synced)' : 'Mark complete')));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    ref: zoneMapRef,
    className: "w-full h-[380px] z-0"
  }), /*#__PURE__*/React.createElement("div", {
    className: "p-3 border-t border-slate-200 text-xs text-slate-600"
  }, "Route line connects grouped repairs within the ~300m sector corridor.")))));
}

// 4. INTERACTIVE LEAFLET GIS MAP FOR COMMAND & CONTROL
function LeafletGovMap({
  issues,
  selectedIssue,
  onSelectIssue,
  center: propCenter,
  t,
  lang,
  mapHeight = '440px'
}) {
  const mapRef = useRef(null);
  const mapInst = useRef(null);
  const [mapMode, setMapMode] = useState('pins'); // 'pins' | 'heatmap'
  const [showZones, setShowZones] = useState(true);
  const [dayRange, setDayRange] = useState(45);
  const visibleIssues = useMemo(() => {
    return (issues || []).filter(i => (i.reportedDaysAgo ?? 0) <= dayRange);
  }, [issues, dayRange]);
  useEffect(() => {
    if (!mapRef.current || typeof L === 'undefined') return;
    if (mapInst.current) {
      try {
        mapInst.current.remove();
      } catch (e) {}
      mapInst.current = null;
    }
    let timer = null;
    try {
      const center = propCenter ? propCenter : selectedIssue?.coordinates ? [selectedIssue.coordinates.lat, selectedIssue.coordinates.lng] : [31.2536, 75.7037];
      const map = L.map(mapRef.current, {
        center,
        zoom: 13
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: 'OpenStreetMap'
      }).addTo(map);
      const tierColors = {
        Critical: '#DC2626',
        High: '#EA580C',
        Medium: '#D97706',
        Low: '#0D9488'
      };
      const tierShapes = {
        Critical: '!',
        High: '▲',
        Medium: '●',
        Low: '▼'
      };
      if (showZones && SENSITIVE_ZONES_LIST) {
        SENSITIVE_ZONES_LIST.forEach(z => {
          L.circle([z.lat, z.lng], {
            color: '#2563EB',
            fillColor: '#2563EB',
            fillOpacity: 0.08,
            weight: 1.5,
            dashArray: '4,4',
            radius: z.radius_m || 200
          }).addTo(map);
        });
      }
      visibleIssues.forEach(issue => {
        if (!issue.coordinates) return;
        const tier = issue.severityTier || issue.severity || 'Medium';
        const color = tierColors[tier] || '#D97706';
        if (mapMode === 'heatmap') {
          L.circle([issue.coordinates.lat, issue.coordinates.lng], {
            color,
            fillColor: color,
            fillOpacity: 0.3,
            weight: 1,
            radius: Math.max(70, (issue.affectedCount || 5) * 4)
          }).addTo(map).on('click', () => onSelectIssue && onSelectIssue(issue));
        } else {
          const isSel = selectedIssue && selectedIssue.id === issue.id;
          const icon = L.divIcon({
            className: 'cmd-pin',
            html: `<div style="background:${color}; color:#FFF; border:${isSel ? '3px solid #2563EB' : '2px solid #FFF'}; width:26px; height:26px; border-radius:999px; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:600; box-shadow:0 2px 6px rgba(0,0,0,0.35); cursor:pointer;">${tierShapes[tier] || '●'}</div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
          });
          L.marker([issue.coordinates.lat, issue.coordinates.lng], {
            icon
          }).addTo(map).on('click', () => onSelectIssue && onSelectIssue(issue));
        }
      });
      mapInst.current = map;
      timer = setTimeout(() => {
        if (mapInst.current) mapInst.current.invalidateSize();
      }, 250);
    } catch (e) {}
    return () => {
      if (timer) clearTimeout(timer);
      if (mapInst.current) {
        try {
          mapInst.current.remove();
        } catch (e) {}
        mapInst.current = null;
      }
    };
  }, [visibleIssues, selectedIssue?.id, mapMode, showZones, propCenter?.[0], propCenter?.[1]]);
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMapMode('pins'),
    className: `px-2.5 py-1 rounded-md font-semibold cursor-pointer ${mapMode === 'pins' ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700'}`
  }, "Pins"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMapMode('heatmap'),
    className: `px-2.5 py-1 rounded-md font-semibold cursor-pointer ${mapMode === 'heatmap' ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700'}`
  }, "Density"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowZones(z => !z),
    className: `px-2.5 py-1 rounded-md font-semibold cursor-pointer border ${showZones ? 'bg-[#EFF6FF] text-[#2563EB] border-blue-200' : 'bg-white text-slate-700 border-slate-200'}`
  }, "200m Zones")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-slate-600"
  }, "Last ", dayRange, "d"), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "1",
    max: "45",
    value: dayRange,
    onChange: e => setDayRange(Number(e.target.value)),
    className: "w-20",
    "aria-label": "45-day heatmap timeline"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "relative"
  }, /*#__PURE__*/React.createElement("div", {
    ref: mapRef,
    style: {
      width: '100%',
      height: mapHeight
    },
    className: "z-0"
  }), visibleIssues.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 bg-white/90 flex items-center justify-center p-4 z-10"
  }, /*#__PURE__*/React.createElement(EmptyStateCard, {
    icon: "MapPinOff",
    title: "No map pins in timeline",
    description: "Widen the day slider or clear queue filters."
  }))), /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 border-t border-slate-200 px-3 py-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-700"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-900"
  }, "Tiers:"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-[#DC2626] inline-block"
  }), " ! Critical (24h)"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-[#EA580C] inline-block"
  }), " \u25B2 High (24h)"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-[#D97706] inline-block"
  }), " \u25CF Medium (7d)"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-full bg-[#0D9488] inline-block"
  }), " \u25BC Low (14d)")));
}

// 5. AI EXPLAINABILITY MATRIX MODAL (5-FACTOR SCORE / 100)
function AiExplainabilityModal({
  issue,
  onClose,
  t,
  lang
}) {
  if (!issue) return null;
  const breakdown = calculateScoreBreakdown(issue);
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-xl shadow-lg max-w-lg w-full border border-slate-200 overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#14213D] text-white p-4 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-semibold"
  }, "Priority score calculation"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-300"
  }, issue.id, " \xB7 Score ", issue.aiPriorityScore || breakdown.totalScore, "/100")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "text-slate-300 hover:text-white p-1 cursor-pointer",
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "X",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 space-y-3 text-xs"
  }, [{
    name: '1. Visual & structural hazard',
    score: breakdown.hazardScore,
    max: 40,
    detail: getLoc(issue, 'damageSummary', lang)
  }, {
    name: '2. Safety & 200m sensitive zone risk',
    score: breakdown.safetyScore,
    max: 25,
    detail: getLoc(issue, 'location', lang)
  }, {
    name: '3. Community Me Too endorsements',
    score: breakdown.crowdScore,
    max: 15,
    detail: `${issue.affectedCount || 1} citizen supports`
  }, {
    name: '4. SLA age escalation',
    score: breakdown.slaScore,
    max: 10,
    detail: `${issue.slaHoursRemaining ?? 24}h left`
  }, {
    name: '5. Critical asset importance',
    score: breakdown.assetScore,
    max: 10,
    detail: getLoc(issue, 'assignedDept', lang)
  }].map((row, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between font-semibold text-slate-900"
  }, /*#__PURE__*/React.createElement("span", null, row.name), /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-[#2563EB]"
  }, row.score, "/", row.max)), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600"
  }, row.detail))), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 text-right"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-lg text-xs cursor-pointer"
  }, "Close")))));
}

// 5B. OFFICIAL INDIAN GOVERNMENT MULTI-COLUMN PORTAL FOOTER
function PortalFooter({
  onNavigate,
  onSelectCategoryReport,
  jurisdiction,
  t
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "bg-[#082842] text-white pt-10 pb-8 border-t-4 border-[#FF671F] mt-12 text-xs no-print"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-1 rounded-lg shadow-sm shrink-0"
  }, /*#__PURE__*/React.createElement(NationalEmblemLogo, {
    className: "w-7 h-9",
    showMotto: false
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm tracking-tight block"
  }, "Nagar Drishti (\u0928\u0917\u0930 \u0926\u0943\u0937\u094D\u091F\u093F)"), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] text-slate-300 block"
  }, "MoHUA \xB7 Digital India \xB7 All India ULB Grid"))), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-300 text-[11px] leading-relaxed"
  }, t?.footer?.portalDesc || 'National Smart Public Infrastructure Monitoring Portal built with Context-Aware Priority Scoring & AI Proof Verification.'), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-emerald-300 font-semibold"
  }, "Active ULB: ", jurisdiction?.municipalCorp || 'Municipal Corporation Phagwara (MCP)')), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm text-[#FF671F] block"
  }, t?.footer?.categoriesHeading || 'DG-03 Civic Sectors'), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-1.5 text-slate-300 text-[11px]"
  }, ['Roads', 'Streetlights', 'Drainage', 'Public Toilets', 'Water Facilities', 'Waste Management'].map(cat => /*#__PURE__*/React.createElement("li", {
    key: cat
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onSelectCategoryReport(cat),
    className: "hover:text-white hover:underline cursor-pointer text-left"
  }, t?.categories?.[cat] || cat))))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm text-[#FF671F] block"
  }, t?.footer?.quickLinksHeading || 'Quick Navigation Desks'), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-1.5 text-slate-300 text-[11px]"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('report'),
    className: "hover:text-white hover:underline cursor-pointer"
  }, "Citizen & Field Report Desk")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('officer'),
    className: "hover:text-white hover:underline cursor-pointer"
  }, "Municipal Command & Triage")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('patrol'),
    className: "hover:text-white hover:underline cursor-pointer"
  }, "Field Patrol Route Batches")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('qr_scan'),
    className: "hover:text-white hover:underline cursor-pointer"
  }, "Asset QR Scanner Hub")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onNavigate('feedback'),
    className: "hover:text-white hover:underline cursor-pointer"
  }, "Citizen Feedback & Help")))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm text-[#FF671F] block"
  }, t?.footer?.helplineHeading || 'National Municipal Helpline'), /*#__PURE__*/React.createElement("p", {
    className: "text-lg font-semibold text-emerald-400 font-mono"
  }, "1800-11-2026"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-300 text-[11px]"
  }, "24\xD77 Toll-Free Control Room \xB7", ' ', /*#__PURE__*/React.createElement("a", {
    href: "mailto:support@nagardrishti.gov.in",
    className: "text-blue-300 hover:text-white underline"
  }, "support@nagardrishti.gov.in")), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-400 text-[10px] pt-1"
  }, "Pan-India Registry Sync \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-slate-300"
  }, "2026 Live")))), /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 pt-4 border-t border-white/10 text-center text-slate-400 text-[11px]"
  }, t?.footer?.attribution || '© 2026 Ministry of Housing and Urban Affairs (MoHUA), Government of India · NagarDrishti Final Showcase'));
}

// 6. ROOT APP COORDINATOR WITH GOVERNMENT SIDEBAR SHELL
function App() {
  const [lang, setLang] = useState(() => safeStorageGet('nagardrishti_lang', 'en'));
  const [voiceLangPref, setVoiceLangPref] = useState(() => safeStorageGet('nagardrishti_voice_lang', 'en-IN'));
  const [fontSize, setFontSize] = useState(() => {
    const saved = safeStorageGet('nagardrishti_font_size');
    const parsed = saved ? parseInt(saved, 10) : 16;
    return parsed >= 14 && parsed <= 22 ? parsed : 16;
  });
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState(() => {
    try {
      const p = window.location.pathname;
      if (p === '/report') return 'report';
      if (p === '/tracker') return 'track';
      if (p === '/feedback') return 'feedback';
      if (p === '/dashboard') return 'officer';
      if (p === '/patrol') return 'patrol';
    } catch (e) {}
    return 'home';
  });
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [selectedIssue, setSelectedIssue] = useState(INITIAL_ISSUES[0]);
  const [recentlyChecked, setRecentlyChecked] = useState(() => {
    try {
      const s = safeStorageGet('nagardrishti_recent_tickets', '["ND-2026-84920"]');
      const parsed = JSON.parse(s);
      return Array.isArray(parsed) ? parsed : ['ND-2026-84920'];
    } catch (e) {
      return ['ND-2026-84920'];
    }
  });
  const [isOffline, setIsOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false);
  const [offlineQueue, setOfflineQueue] = useState(() => {
    try {
      const saved = safeStorageGet('nagardrishti_offline_queue', '[]');
      return JSON.parse(saved) || [];
    } catch (e) {
      return [];
    }
  });
  const [currentUser, setCurrentUser] = useState(null);
  const [jurisdiction, setJurisdiction] = useState(() => {
    try {
      const saved = safeStorageGet('nagardrishti_jurisdiction');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return resolvePanIndiaJurisdiction({
      state: 'Punjab',
      district: 'Kapurthala (Phagwara)',
      pincode: '144401'
    });
  });
  const [showLoginModal, setShowLoginModal] = useState(() => {
    try {
      return window.location.pathname === '/login';
    } catch (e) {
      return false;
    }
  });
  const [showJurisdictionModal, setShowJurisdictionModal] = useState(false);
  const [loginInitialTab, setLoginInitialTab] = useState('citizen');
  const [pendingOfficerView, setPendingOfficerView] = useState(null);
  const [showTourModal, setShowTourModal] = useState(false);
  const [showDrishtiPanel, setShowDrishtiPanel] = useState(false);
  const [explainModalIssue, setExplainModalIssue] = useState(null);
  const [initialAssetTag, setInitialAssetTag] = useState(null);
  const [initialReportCategory, setInitialReportCategory] = useState(null);
  const [prepickedLocation, setPrepickedLocation] = useState(null);
  const [draftFromDrishti, setDraftFromDrishti] = useState(null);
  const [trackedTicketId, setTrackedTicketId] = useState(null);
  const [officerFilterChip, setOfficerFilterChip] = useState('all');
  const [toastMsg, setToastMsg] = useState('');
  const handleSaveJurisdiction = nextLoc => {
    const resolved = nextLoc?.municipalCorp ? nextLoc : resolvePanIndiaJurisdiction(nextLoc || {});
    setJurisdiction(resolved);
    try {
      safeStorageSet('nagardrishti_jurisdiction', JSON.stringify(resolved));
    } catch (e) {}
    showToast(`Linked automatically to ${resolved.municipalCorp} (${resolved.pincode})`);
  };
  const t = I18N[lang] || I18N.en;
  const isOfficer = Boolean(currentUser && currentUser.role === 'officer');
  const showToast = msg => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    document.documentElement.style.setProperty('--gov-font-size', `${fontSize}px`);
    safeStorageSet('nagardrishti_font_size', fontSize.toString());
  }, [fontSize]);
  useEffect(() => {
    if (highContrast) document.body.classList.add('high-contrast');else document.body.classList.remove('high-contrast');
    if (darkMode) document.body.classList.add('dark-mode');else document.body.classList.remove('dark-mode');
  }, [highContrast, darkMode]);
  useEffect(() => {
    safeStorageSet('nagardrishti_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    safeStorageSet('nagardrishti_voice_lang', voiceLangPref);
  }, [voiceLangPref]);

  // Offline auto-sync listener
  useEffect(() => {
    const syncQueue = async () => {
      let currentQ = [];
      try {
        currentQ = JSON.parse(safeStorageGet('nagardrishti_offline_queue', '[]') || '[]');
      } catch (e) {}
      if (!currentQ.length || !navigator.onLine) return;
      const remaining = [];
      let synced = 0;
      for (const item of currentQ) {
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
          if (resp.ok) synced += 1;else remaining.push(item);
        } catch (err) {
          remaining.push(item);
        }
      }
      safeStorageSet('nagardrishti_offline_queue', JSON.stringify(remaining));
      setOfflineQueue(remaining);
      if (synced > 0) showToast(`Synced ${synced} queued report(s).`);
    };
    const onOnline = () => {
      setIsOffline(false);
      syncQueue();
    };
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    if (navigator.onLine) syncQueue();
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Load initial backend data + Live Real-Time SSE Sync (/api/stream) + URL params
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
          if (msg && msg.type === 'refresh') refreshFromServer(true);
        } catch (e) {}
      };
      es.onerror = () => { sseOk = false; };
    } catch (e) {}

    const fallbackTimer = setInterval(() => {
      if (!sseOk && document.visibilityState === 'visible') refreshFromServer(false);
    }, 8000);
    try {
      const params = new URLSearchParams(window.location.search);
      const tagId = params.get('tag') || params.get('tag_id');
      const trackId = params.get('track');
      if (tagId) {
        fetch(`/api/tags/${encodeURIComponent(tagId)}`).then(r => r.json()).then(d => {
          if (d.tag) {
            setInitialAssetTag(d.tag);
            setActiveView('report');
            showToast(`Asset tag loaded: ${d.tag.asset_name}`);
          }
        }).catch(() => {
          const found = ASSET_TAGS_DATA.find(x => x.tag_id.toUpperCase() === tagId.toUpperCase());
          if (found) {
            setInitialAssetTag(found);
            setActiveView('report');
          }
        });
      }
      if (trackId) {
        setTrackedTicketId(trackId);
        setActiveView('track');
      }
    } catch (e) {}
    return () => {
      if (es) es.close();
      clearInterval(fallbackTimer);
    };
  }, []);
  const OFFICER_ONLY_VIEWS = ['officer', 'patrol', 'print_qr', 'analytics', 'insights'];
  const handleNavigate = (viewId, extraParam = null) => {
    if (OFFICER_ONLY_VIEWS.includes(viewId) && !isOfficer) {
      setPendingOfficerView(viewId);
      setLoginInitialTab('officer');
      setShowLoginModal(true);
      showToast('Sign in on Officer tab to access Municipal Command & Field Patrol.');
      return;
    }
    if (viewId === 'track' && typeof extraParam === 'string') {
      setTrackedTicketId(extraParam);
    }
    if (activeView === 'report' && viewId !== 'report') {
      setPrepickedLocation(null);
      setInitialAssetTag(null);
      setInitialReportCategory(null);
      setDraftFromDrishti(null);
    }
    setActiveView(viewId);
    try {
      const pathMap = {
        home: '/',
        report: '/report',
        track: '/tracker',
        feedback: '/feedback',
        officer: '/dashboard',
        patrol: '/patrol'
      };
      if (pathMap[viewId] && window.location.pathname !== pathMap[viewId]) {
        window.history.pushState({}, '', pathMap[viewId]);
      }
    } catch (e) {}
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  const recordLookup = ticketId => {
    setRecentlyChecked(prev => {
      const next = [ticketId, ...prev.filter(x => x.toUpperCase() !== ticketId.toUpperCase())].slice(0, 6);
      safeStorageSet('nagardrishti_recent_tickets', JSON.stringify(next));
      return next;
    });
  };
  const handleCreateReport = (newIssue, opts = {}) => {
    setIssues(prev => [newIssue, ...prev]);
    setSelectedIssue(newIssue);
    recordLookup(newIssue.id);
    if (opts.isOffline || !navigator.onLine) {
      const nextQ = [...offlineQueue, newIssue];
      setOfflineQueue(nextQ);
      safeStorageSet('nagardrishti_offline_queue', JSON.stringify(nextQ));
      showToast(`Saved offline (${newIssue.id}).`);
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
        state: newIssue.state || jurisdiction?.state,
        district: newIssue.district || jurisdiction?.district,
        pincode: newIssue.pincode || jurisdiction?.pincode,
        municipalCorp: newIssue.municipalCorp || jurisdiction?.municipalCorp
      })
    }).catch(() => {});
    showToast(`Report submitted: ${newIssue.id}`);
  };
  const handleToggleUpvote = issueId => {
    setIssues(prev => prev.map(i => {
      if (i.id !== issueId) return i;
      const up = !i.userUpvoted;
      const delta = up ? 1 : -1;
      fetch(`/api/issues/${encodeURIComponent(issueId)}/upvote?delta=${delta}`, {
        method: 'POST'
      }).catch(() => {});
      return {
        ...i,
        userUpvoted: up,
        affectedCount: Math.max(1, (i.affectedCount || 1) + delta)
      };
    }));
    showToast(`Recorded support for ${issueId}.`);
  };
  const handleRateFix = (issueId, stars, comment) => {
    setIssues(prev => prev.map(i => i.id === issueId ? {
      ...i,
      citizenRating: stars,
      citizenRatingComment: comment
    } : i));
    fetch(`/api/issues/${encodeURIComponent(issueId)}/rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        stars,
        comment
      })
    }).catch(() => {});
    showToast('Rating saved.');
  };
  const handleUpdateIssue = (issueId, patch) => {
    setIssues(prev => prev.map(i => i.id === issueId ? {
      ...i,
      ...patch
    } : i));
    setSelectedIssue(prev => prev && prev.id === issueId ? {
      ...prev,
      ...patch
    } : prev);
    fetch(`/api/issues/${encodeURIComponent(issueId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(patch)
    }).catch(() => {});
  };
  const handleLoginSuccess = (user, nextJurisdiction = null) => {
    setCurrentUser(user);
    if (nextJurisdiction && nextJurisdiction.municipalCorp) {
      handleSaveJurisdiction(nextJurisdiction);
      showToast(`Signed in as ${user.name} · Linked: ${nextJurisdiction.municipalCorp}`);
    } else {
      showToast(`Signed in as ${user.name}`);
    }
    if (user.role === 'officer') {
      setActiveView(pendingOfficerView || 'officer');
      setPendingOfficerView(null);
    }
  };
  const handleLogout = () => {
    setCurrentUser(null);
    setPendingOfficerView(null);
    if (OFFICER_ONLY_VIEWS.includes(activeView)) setActiveView('home');
    showToast('Logged out.');
  };

  // Fallback safely if activeView requires Officer
  const resolvedView = OFFICER_ONLY_VIEWS.includes(activeView) && !isOfficer ? 'home' : activeView;
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen bg-[#F4F7FA] text-slate-900 flex flex-col"
  }, /*#__PURE__*/React.createElement(TopBar, {
    lang: lang,
    setLang: setLang,
    fontSize: fontSize,
    onIncreaseFontSize: () => setFontSize(f => Math.min(22, f + 2)),
    onDecreaseFontSize: () => setFontSize(f => Math.max(14, f - 2)),
    onResetFontSize: () => setFontSize(16),
    highContrast: highContrast,
    setHighContrast: setHighContrast,
    darkMode: darkMode,
    setDarkMode: setDarkMode,
    currentUser: currentUser,
    jurisdiction: jurisdiction,
    onOpenJurisdiction: preset => {
      if (preset && preset.state) {
        handleSaveJurisdiction(resolvePanIndiaJurisdiction(preset));
      } else {
        setShowJurisdictionModal(true);
      }
    },
    onOpenLogin: (tab = 'citizen') => {
      setPendingOfficerView(null);
      setLoginInitialTab(tab);
      setShowLoginModal(true);
    },
    onNavigate: handleNavigate,
    onOpenDrishti: () => setShowDrishtiPanel(true),
    onOpenMobileMenu: () => setMobileMenuOpen(o => !o),
    mobileMenuOpen: mobileMenuOpen,
    issues: issues,
    t: t
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-1 pt-[92px]"
  }, /*#__PURE__*/React.createElement(SidebarNav, {
    activeView: resolvedView,
    onNavigate: handleNavigate,
    onOpenDrishti: () => setShowDrishtiPanel(true),
    onOpenJurisdiction: () => setShowJurisdictionModal(true),
    collapsed: sidebarCollapsed,
    setCollapsed: setSidebarCollapsed,
    mobileMenuOpen: mobileMenuOpen,
    setMobileMenuOpen: setMobileMenuOpen,
    currentUser: currentUser,
    jurisdiction: jurisdiction,
    onLogout: handleLogout,
    t: t
  }), /*#__PURE__*/React.createElement("main", {
    className: `flex-1 min-w-0 flex flex-col justify-between pb-20 md:pb-0 transition-all duration-200 ${sidebarCollapsed ? 'md:pl-16' : 'md:pl-[268px]'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1"
  }, resolvedView === 'home' && /*#__PURE__*/React.createElement(CitizenHomeTileView, {
    onNavigate: handleNavigate,
    onSelectCategoryReport: cat => {
      setPrepickedLocation(null);
      setInitialAssetTag(null);
      setDraftFromDrishti(null);
      setInitialReportCategory(cat);
      handleNavigate('report');
    },
    onOpenDrishti: () => setShowDrishtiPanel(true),
    onOpenJurisdiction: () => setShowJurisdictionModal(true),
    jurisdiction: jurisdiction,
    recentlyChecked: recentlyChecked,
    issues: issues,
    onSelectTrackedTicket: id => handleNavigate('track', id),
    t: t,
    lang: lang
  }), resolvedView === 'report' && /*#__PURE__*/React.createElement(ReportProblemFlow, {
    onSubmitIssue: handleCreateReport,
    onToggleUpvote: handleToggleUpvote,
    issues: issues,
    initialTag: initialAssetTag,
    initialCategory: initialReportCategory,
    prepickedLocation: prepickedLocation,
    draftFromDrishti: draftFromDrishti,
    jurisdiction: jurisdiction,
    voiceLangPref: voiceLangPref,
    isOffline: isOffline,
    onNavigate: handleNavigate,
    t: t,
    lang: lang
  }), resolvedView === 'track' && /*#__PURE__*/React.createElement(CheckStatusView, {
    issues: issues,
    trackedTicketId: trackedTicketId,
    onRecordLookup: recordLookup,
    onToggleUpvote: handleToggleUpvote,
    onRateFix: handleRateFix,
    t: t,
    lang: lang
  }), resolvedView === 'my_reports' && /*#__PURE__*/React.createElement(MyReportsView, {
    issues: issues,
    currentUser: currentUser,
    onOpenTicket: id => handleNavigate('track', id),
    onNavigate: handleNavigate,
    t: t,
    lang: lang
  }), resolvedView === 'map' && /*#__PURE__*/React.createElement(MapOfIssuesView, {
    issues: issues,
    jurisdiction: jurisdiction,
    onOpenTicket: id => handleNavigate('track', id),
    onPickSpotForReport: spot => {
      setInitialAssetTag(null);
      setDraftFromDrishti(null);
      setPrepickedLocation(spot);
      handleNavigate('report');
    },
    t: t,
    lang: lang
  }), resolvedView === 'pick_spot' && /*#__PURE__*/React.createElement(PickASpotView, {
    jurisdiction: jurisdiction,
    onUsePickedSpot: spot => {
      setInitialAssetTag(null);
      setDraftFromDrishti(null);
      setPrepickedLocation(spot);
      handleNavigate('report');
    },
    lang: lang
  }), resolvedView === 'qr_scan' && /*#__PURE__*/React.createElement(ScanQrTagView, {
    onTagFound: tag => {
      setPrepickedLocation(null);
      setDraftFromDrishti(null);
      setInitialAssetTag(tag);
      handleNavigate('report');
    },
    lang: lang
  }), resolvedView === 'help' && /*#__PURE__*/React.createElement(HelpAndVoiceView, {
    voiceLangPref: voiceLangPref,
    setVoiceLangPref: setVoiceLangPref,
    onOpenTourModal: () => setShowTourModal(true),
    onNavigate: handleNavigate,
    t: t
  }), resolvedView === 'feedback' && /*#__PURE__*/React.createElement(ShareFeedbackView, {
    onNavigate: handleNavigate
  }), resolvedView === 'officer' && /*#__PURE__*/React.createElement(OfficerCommandDashboard, {
    issues: issues,
    selectedIssue: selectedIssue,
    onSelectIssue: setSelectedIssue,
    onAssignCrew: (id, crew) => handleUpdateIssue(id, {
      assignedCrew_en: crew,
      status: 'Assigned'
    }),
    onUpdateStatus: (id, status) => handleUpdateIssue(id, {
      status
    }),
    onBulkUpdateStatus: (ids, status) => {
      ids.forEach(id => handleUpdateIssue(id, {
        status
      }));
      showToast(`Updated ${ids.length} ticket(s).`);
    },
    onSimulateFix: id => {
      handleUpdateIssue(id, {
        status: 'Resolved',
        slaHoursRemaining: 0
      });
      showToast(`Verified and closed ${id}.`);
    },
    onReopenIssue: id => {
      handleUpdateIssue(id, {
        status: 'In Progress',
        auditStatus: 'Citizen Reopened'
      });
      showToast(`Reopened ${id}.`);
    },
    onOpenExplainModal: setExplainModalIssue,
    onUpdateIssue: handleUpdateIssue,
    initialFilterChip: officerFilterChip,
    jurisdiction: jurisdiction,
    t: t,
    lang: lang
  }), resolvedView === 'patrol' && /*#__PURE__*/React.createElement(FieldPatrolView, {
    onSimulateFix: id => handleUpdateIssue(id, {
      status: 'Resolved'
    }),
    t: t,
    lang: lang
  }), resolvedView === 'analytics' && /*#__PURE__*/React.createElement(AnalyticsView, {
    issues: issues,
    t: t
  }), resolvedView === 'insights' && /*#__PURE__*/React.createElement(DrishtiInsightsView, {
    issues: issues,
    onJumpWithFilter: chip => {
      setOfficerFilterChip(chip || 'all');
      handleNavigate('officer');
    },
    lang: lang,
    t: t
  }), resolvedView === 'print_qr' && /*#__PURE__*/React.createElement(PrintQrTagsView, null)), /*#__PURE__*/React.createElement(PortalFooter, {
    onNavigate: handleNavigate,
    onSelectCategoryReport: cat => {
      setPrepickedLocation(null);
      setInitialAssetTag(null);
      setDraftFromDrishti(null);
      setInitialReportCategory(cat);
      handleNavigate('report');
    },
    jurisdiction: jurisdiction,
    t: t
  }))), /*#__PURE__*/React.createElement("div", {
    className: "fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 flex flex-col items-end gap-2.5 no-print"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowDrishtiPanel(true),
    className: "bg-[#082842] hover:bg-[#0B3B60] text-white px-3.5 sm:px-4 py-2.5 rounded-full shadow-xl border-2 border-[#FF671F] flex items-center gap-2 text-xs font-semibold transition transform hover:scale-105 cursor-pointer",
    title: "Ask Drishti AI Assistant (Draft complaint, track or officer insights)",
    "aria-label": "Floating Ask Drishti AI"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Sparkles",
    size: 16,
    className: "text-[#FF671F]"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, "Ask Drishti AI")), resolvedView !== 'report' && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleNavigate('report'),
    className: "bg-[#FF671F] hover:bg-[#E05514] text-white px-4 sm:px-5 py-3 rounded-full shadow-xl border-2 border-white flex items-center gap-2 text-xs font-semibold tracking-wide uppercase transition transform hover:scale-105 cursor-pointer",
    title: "Open Citizen & Field Report Desk",
    "aria-label": "Floating Report Grievance"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "Camera",
    size: 16
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, "Report Grievance"))), /*#__PURE__*/React.createElement(MobileBottomNav, {
    activeView: resolvedView,
    onNavigate: handleNavigate,
    onOpenDrishti: () => setShowDrishtiPanel(true),
    t: t
  }), /*#__PURE__*/React.createElement(IntroLoginModal, {
    isOpen: showLoginModal,
    onClose: () => {
      setShowLoginModal(false);
      setPendingOfficerView(null);
    },
    onLogin: handleLoginSuccess,
    initialTab: loginInitialTab,
    jurisdiction: jurisdiction,
    lang: lang,
    t: t
  }), /*#__PURE__*/React.createElement(JurisdictionModal, {
    isOpen: showJurisdictionModal,
    onClose: () => setShowJurisdictionModal(false),
    jurisdiction: jurisdiction,
    onSaveJurisdiction: handleSaveJurisdiction
  }), /*#__PURE__*/React.createElement(TourGuideModal, {
    isOpen: showTourModal,
    onClose: () => setShowTourModal(false)
  }), /*#__PURE__*/React.createElement(DrishtiAiPanel, {
    isOpen: showDrishtiPanel,
    onClose: () => setShowDrishtiPanel(false),
    onApplyPolishedDraft: draft => {
      setDraftFromDrishti(draft);
      handleNavigate('report');
    },
    issues: issues,
    activeRole: currentUser?.role || 'citizen',
    lang: lang,
    t: t
  }), /*#__PURE__*/React.createElement(AiExplainabilityModal, {
    issue: explainModalIssue,
    onClose: () => setExplainModalIssue(null),
    t: t,
    lang: lang
  }), toastMsg && /*#__PURE__*/React.createElement("div", {
    className: "fixed top-[98px] right-4 left-4 sm:left-auto sm:max-w-md z-50 bg-[#082842] text-white px-4 py-2.5 rounded-xl shadow-2xl text-xs font-semibold border border-[#FF671F] animate-fadeIn"
  }, toastMsg));
}

// Mount React Root
const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render( /*#__PURE__*/React.createElement(PortalErrorBoundary, null, /*#__PURE__*/React.createElement(App, null)));
}