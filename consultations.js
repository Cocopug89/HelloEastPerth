/* EAST PERTH HUB - consultations from OUTSIDE the City of Perth public-notices feed.
 *
 * GENERATED WEEKLY by the epcg-consultations-weekly task. Do not hand-edit.
 *
 * hub-data.js is rebuilt every weekday from the City's statutory public-notices list only,
 * so anything added there by hand is wiped. State-agency consultations (DPLH, DevelopmentWA)
 * and Your Say Perth items are not on that list and live here instead, like epcg-events.js.
 * The east-perth-disruptions-weekly task must NEVER rewrite this file.
 *
 * SCOPE: City of Perth sources -> everything. State sources -> only inside City of Perth
 * boundaries (Parliament House, Royal Perth Hospital, etc).
 */
/* The board reads this to show a freshness stamp in the header and to WARN when this
   feed has gone stale. A hand-typed date drifted before (the page claimed "8 Jul" while
   the data was from the 12th), so it is generated, never written by hand. */
window.CONSULTATIONS_GENERATED = "2026-12-14";

window.CONSULTATIONS = [
{"typ": "Planning application (City of Perth)", "title": "DA-2026/5335, 77-85 Barrack Street, Perth: internal fitout and refurbishment of an existing restaurant, with signage", "url": "https://perth.wa.gov.au/building-and-planning/planning-and-building-applications/advertised-planning-applications", "pub": "2026-11-03", "close": "2026-12-15", "kind": "consultation", "src": "City of Perth"},
{"typ": "Planning (City of Perth)", "title": "Development Industry Advisory Group Call for Nominations 2026", "url": "https://yoursay.perth.wa.gov.au/development-industry-advisory-group-call-for-nominations-2026", "pub": "2026-12-02", "close": "2026-12-17", "kind": "consultation", "src": "Your Say Perth"},
{"typ": "Planning (City of Perth)", "title": "JH Abrahams Public Toilet Refurbishment", "url": "https://yoursay.perth.wa.gov.au/jh-abrahams-public-toilet-refurbishment", "pub": "2026-12-03", "close": "2026-12-18", "kind": "consultation", "src": "Your Say Perth"},
{"typ": "Planning (DPLH)", "title": "Residential Aged Care Facility and Hospital, Nedlands - Part 11B Application for Significant Development", "url": "https://haveyoursay.dplh.wa.gov.au/monashagedcare-hospital", "pub": "2026-11-25", "close": "2026-12-24", "kind": "consultation", "src": "DPLH"},
{"typ": "Planning application (City of Perth)", "title": "DAP-2026/5324, Units 1-6/20 Mounts Bay Road, Crawley (SOLAI): ten level residential development with 13 apartments and 34 car bays", "url": "https://perth.wa.gov.au/building-and-planning/planning-and-building-applications/advertised-planning-applications", "pub": "2026-10-28", "close": "2027-01-08", "kind": "consultation", "src": "City of Perth"},
{"typ": "Planning (DPLH)", "title": "Draft Station Precincts Improvement Scheme No. 1 (WAPC) - includes the Claisebrook precinct", "url": "https://haveyoursay.dplh.wa.gov.au/stationprecincts-is", "pub": "2026-11-05", "close": "2027-02-12", "kind": "consultation", "src": "DPLH"},
{"typ": "Planning (City of Perth)", "title": "City of Perth Public Art Strategy", "url": "https://yoursay.perth.wa.gov.au/city-of-perth-public-art-strategy", "pub": "2026-12-08", "close": "2027-03-05", "kind": "consultation", "src": "Your Say Perth"}
];

/* Collapse map: City notices that are really ONE consultation published as several
   documents. Key = notice title in HUB.notices, value = the row label. */
window.CONSULT_GROUPS = {
  "Local Planning Scheme No. 3 - Available for Inspection": "Local Planning Scheme No. 3",
  "Local Planning Policies and Designation of Heritage Areas - Available for Inspection": "Local Planning Scheme No. 3"
};
