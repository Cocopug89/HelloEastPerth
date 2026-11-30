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
window.CONSULTATIONS_GENERATED = "2026-11-30";

window.CONSULTATIONS = [
{"typ": "Planning application (City of Perth)", "title": "DA-2026/5301, 131 Newcastle Street, Perth: use application to increase patrons at an approved tavern", "url": "https://perth.wa.gov.au/building-and-planning/planning-and-building-applications/advertised-planning-applications", "pub": "2026-10-14", "close": "2026-11-30", "kind": "consultation", "src": "City of Perth"},
{"typ": "Planning application (City of Perth)", "title": "DA-2026/5302, 14 Outram Street, West Perth: change of use to Education 2 and external works", "url": "https://perth.wa.gov.au/building-and-planning/planning-and-building-applications/advertised-planning-applications", "pub": "2026-10-14", "close": "2026-12-04", "kind": "consultation", "src": "City of Perth"},
{"typ": "Planning application (City of Perth)", "title": "DA-2026/5313, 149-151 Kensington Street, East Perth: change of use to a transport depot, with signage", "url": "https://perth.wa.gov.au/building-and-planning/planning-and-building-applications/advertised-planning-applications", "pub": "2026-10-22", "close": "2026-12-04", "kind": "consultation", "src": "City of Perth"},
{"typ": "Planning application (City of Perth)", "title": "DA-2026/5348, Trinity Arcade, 671-681 Hay Street Mall, Perth: external shopfront alterations and signage", "url": "https://perth.wa.gov.au/building-and-planning/planning-and-building-applications/advertised-planning-applications", "pub": "2026-11-13", "close": "2026-12-04", "kind": "consultation", "src": "City of Perth"},
{"typ": "Planning application (City of Perth)", "title": "DAP-2026/5320, 20 Bronte Street, East Perth: social and affordable housing development (Perth Girls School North)", "url": "https://perth.wa.gov.au/building-and-planning/planning-and-building-applications/advertised-planning-applications", "pub": "2026-10-26", "close": "2026-12-11", "kind": "consultation", "src": "City of Perth"},
{"typ": "Planning (DPLH)", "title": "Residential Aged Care Facility and Hospital, Nedlands - Part 11B Application for Significant Development", "url": "https://haveyoursay.dplh.wa.gov.au/monashagedcare-hospital", "pub": "2026-11-25", "close": "2026-12-24", "kind": "consultation", "src": "DPLH"},
{"typ": "Planning (DPLH)", "title": "Draft Station Precincts Improvement Scheme No. 1 (WAPC) - includes the Claisebrook precinct", "url": "https://haveyoursay.dplh.wa.gov.au/stationprecincts-is", "pub": "2026-11-05", "close": "2027-02-12", "kind": "consultation", "src": "DPLH"}
];

/* Collapse map: City notices that are really ONE consultation published as several
   documents. Key = notice title in HUB.notices, value = the row label. */
window.CONSULT_GROUPS = {
  "Local Planning Scheme No. 3 - Available for Inspection": "Local Planning Scheme No. 3",
  "Local Planning Policies and Designation of Heritage Areas - Available for Inspection": "Local Planning Scheme No. 3"
};
