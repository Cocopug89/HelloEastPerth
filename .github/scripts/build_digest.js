#!/usr/bin/env node
/* East Perth Hub weekly digest (16 Nov 2026).
 *
 * Reads the Live Site data files and writes Live Site/digest.json: a short plain-text summary of
 * what is on in East Perth this week. The website's /epcg-hub page fetches it in Velo page code,
 * which runs server-side on first load, so the summary is in the HTML that search engines and AI
 * assistants read. The Hub itself is an iframe and gives them nothing.
 *
 * Built by hub_deploy.deploy() before every push, fail-open: a failure here never stops a deploy.
 *
 *   node build_digest.js "<Live Site dir>" [YYYY-MM-DD]
 */
const fs = require("fs");
const path = require("path");

const LIVE = process.argv[2];
const TODAY = process.argv[3] ? new Date(process.argv[3] + "T00:00:00") : new Date(new Date().toDateString());
const DAY = 864e5;
const WEEK_END = new Date(TODAY.getTime() + 7 * DAY);
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WD_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MON_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September",
  "October", "November", "December"];

function load(file, names) {
  const window = {};
  new Function("window", fs.readFileSync(path.join(LIVE, file), "utf8"))(window);
  return names.map(n => window[n]);
}

// Hub text comes from City notices and event sites. House style: no em or en dashes as punctuation.
// A spaced hyphen between numbers is a range ("11 Sep 2026 - 4 May 2027"); anywhere else it is a dash.
const clean = s => String(s || "").replace(/(\d)\s+[-–—]\s+(\d)/g, "$1 to $2")
  .replace(/\s+[-–—]\s+|\s*[—–]\s*/g, ", ").replace(/\s+/g, " ").trim();
const esc = s => clean(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const short = (s, n) => { s = clean(s); return s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "..."; };
const fmt = d => `${WD[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;
// Over six months out: year, no weekday, so "31 Dec 2027" never reads as this December.
const fmtFar = d => (d - TODAY > 180 * DAY ? `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}` : fmt(d));

function dmy(s) {                                   // "25/12/2026"
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s || "");
  return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
}
function dayMonth(s) {                              // "06 Dec", no year: take the year nearest today
  const m = /(\d{1,2})\s+([A-Za-z]{3})/.exec(s || "");
  if (!m) return null;
  const mo = MON.indexOf(m[2].slice(0, 1).toUpperCase() + m[2].slice(1, 3).toLowerCase());
  if (mo < 0) return null;
  let best = null;
  for (const y of [TODAY.getFullYear() - 1, TODAY.getFullYear(), TODAY.getFullYear() + 1]) {
    const d = new Date(y, mo, +m[1]);
    if (!best || Math.abs(d - TODAY) < Math.abs(best - TODAY)) best = d;
  }
  return best;
}
function eventSpan(s) {                             // "05 Aug - 26 May" or "21 Nov"
  const parts = String(s || "").split(/\s+-\s+/);
  const a = dayMonth(parts[0]);
  let b = parts[1] ? dayMonth(parts[1]) : a;
  if (a && b && b < a) b = new Date(b.getFullYear() + 1, b.getMonth(), b.getDate());
  return [a, b];
}
const isoDate = s => (s ? new Date(s + "T00:00:00") : null);

// Manual corrections (epcg-manual.js) are applied here as they are in the browser, so the summary matches
// the Hub. Fail-open: without them the summary is still built from the pulled data, with a warning.
function loadHub() {
  const hub = load("hub-data.js", ["HUB"])[0];
  try {
    const window = { HUB: JSON.parse(JSON.stringify(hub)) };
    new Function("window", fs.readFileSync(path.join(LIVE, "epcg-manual.js"), "utf8"))(window);
    if (window.EPCG_MANUAL_APPLIED) return window.HUB;
    console.warn("build_digest: epcg-manual.js did not apply, manual corrections left out");
  } catch (e) {
    console.warn(`build_digest: manual corrections left out (${e.message})`);
  }
  return hub;
}
const HUB = loadHub();
let CONS = [];
try { [CONS] = load("consultations.js", ["CONSULTATIONS"]); } catch (e) { CONS = []; }

const east = (HUB.disruptions || []).filter(d => d.zone === "east").map(d => ({ ...d, s: dmy(d.start), e: dmy(d.end) }))
  .filter(d => d.s && d.e && d.s < WEEK_END && d.e >= TODAY);
const SEV = { high: 0, major: 0, medium: 1, low: 2, infra: 3 };
const bySev = (a, b) => (SEV[a.sev] ?? 9) - (SEV[b.sev] ?? 9) || a.e - b.e;
const when = d => (d.s > TODAY ? `From ${fmt(d.s)}` : `Until ${fmtFar(d.e)}`);

const roads = east.filter(d => d.cat === "roadclosure" || d.cat === "obstruction").sort(bySev)
  .map(d => ({ t: clean(d.title), d: `${short(d.impact || d.desc, 150)} ${when(d)}.`, url: d.url }));
const works = east.filter(d => d.cat === "infrastructure").sort(bySev)
  .map(d => ({ t: clean(d.title), d: `${short(String(d.desc || "").replace(/\s*\(weekly Program of Works[^)]*\)?/i, ""), 100)} ${when(d)}.`, url: d.url }));
const big = east.filter(d => d.cat === "event" && d.sev === "major").sort((a, b) => a.s - b.s)
  .map(d => ({ t: clean(d.title), d: `${short(d.loc, 80)}. ${short(d.impact || d.desc, 120)}`, url: d.url }));

// What's on: east events happening in the next 7 days; long runs (over 30 days) are left out,
// as on the board's own This Week box.
const seen = new Set();
const events = (HUB.events || []).filter(e => e.zone === "east").map(e => {
  const [a, b] = eventSpan(e.date);
  return { ...e, a, b };
}).filter(e => e.a && e.b && e.a < WEEK_END && e.b >= TODAY && (e.b - e.a) <= 30 * DAY)
  .filter(e => { const k = clean(e.title).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
  .sort((x, y) => Math.max(x.a, TODAY) - Math.max(y.a, TODAY))
  .slice(0, 8)
  .map(e => ({ t: clean(e.title), d: `${clean(e.venue)}, ${e.a < TODAY ? `until ${fmtFar(e.b)}` : fmt(e.a)}${e.free ? ", free" : ""}.`, url: e.href }));

const CP = "https://perth.wa.gov.au/public-notices/";
const say = [
  ...(CONS || []).map(c => ({ t: c.title, close: isoDate(c.close), url: c.url })),
  ...(HUB.notices || []).filter(n => n.kind === "consultation").map(n => ({ t: n.title, close: isoDate(n.close), url: n.slug ? CP + n.slug : null })),
].filter(c => c.close && c.close >= TODAY).sort((a, b) => a.close - b.close)
  .filter((c, i, arr) => arr.findIndex(x => clean(x.t) === clean(c.t)) === i)
  .slice(0, 4).map(c => ({ t: clean(c.t), d: `Closes ${fmtFar(c.close)}.`, url: c.url }));

const sections = [
  { h: "Roads and footpaths", items: roads.slice(0, 6), more: roads.length - 6 },
  { h: "Big events affecting the area", items: big.slice(0, 4), more: big.length - 4 },
  { h: "What's on this week", items: events },
  { h: "Have your say", items: say },
  { h: "Building and park works", items: works.slice(0, 5), more: works.length - 5 },
].filter(s => s.items.length);

const asOf = `${WD_LONG[TODAY.getDay()]} ${TODAY.getDate()} ${MON_LONG[TODAY.getMonth()]} ${TODAY.getFullYear()}`;
const counts = [
  roads.length && `${roads.length} road and footpath notice${roads.length > 1 ? "s" : ""}`,
  events.length && `${events.length} local event${events.length > 1 ? "s" : ""}`,
  say.length && `${say.length} open consultation${say.length > 1 ? "s" : ""}`,
].filter(Boolean);
// The list is rebuilt every day, even when the City data behind it is older. Say so rather than imply it is fresh.
const pulled = isoDate(HUB.generated);
const pulledNote = pulled && pulled < TODAY
  ? ` City notices last fully read ${WD_LONG[pulled.getDay()]} ${pulled.getDate()} ${MON_LONG[pulled.getMonth()]}.` : "";
const summary = `East Perth this week: ${counts.length ? counts.join(", ") : "a quiet week"}. Updated ${asOf}.${pulledNote}`;

// HTML for a Wix text element. Montserrat, Ink body, Petrol headings and links (the only colours
// that may carry type on white).
const F = "font-family:montserrat,sans-serif;";
const INK = "#12303F", PETROL = "#004F71", GREY = "#5E7986";
const link = it => it.url ? `<a href="${esc(it.url)}" target="_blank"><span style="color:${PETROL};text-decoration:underline;">${esc(it.t)}</span></a>` : esc(it.t);
// h1, not h2: the frame above has no text, so this is the page's only main heading (SEO, 28 Nov 2026).
let html = `<h1 class="font_2" style="${F}font-size:28px;line-height:1.3em;"><span style="color:${PETROL};${F}font-weight:700;">East Perth this week</span></h1>`;
html += `<p class="font_8" style="${F}font-size:15px;line-height:1.6em;"><span style="color:${GREY};${F}">Updated ${esc(asOf)}, from City of Perth public notices and local event listings.${pulledNote ? " " + esc(pulledNote) : ""} The Hub above has the map and every detail.</span></p>`;
for (const s of sections) {
  html += `<h3 class="font_5" style="${F}font-size:20px;line-height:1.4em;"><span style="color:${PETROL};${F}font-weight:700;">${esc(s.h)}</span></h3><ul class="font_8">`;
  for (const it of s.items) html += `<li style="${F}font-size:16px;line-height:1.6em;"><p class="font_8" style="${F}font-size:16px;line-height:1.6em;"><span style="color:${INK};${F}"><span style="font-weight:700;">${link(it)}</span>. ${esc(it.d)}</span></p></li>`;
  html += `</ul>`;
  if (s.more > 0) html += `<p class="font_8" style="${F}font-size:15px;line-height:1.6em;"><span style="color:${GREY};${F}">And ${s.more} more on the Hub map.</span></p>`;
}

const pad = n => String(n).padStart(2, "0");
const out = { generated: `${TODAY.getFullYear()}-${pad(TODAY.getMonth() + 1)}-${pad(TODAY.getDate())}`, asOf, summary, sections, html };
fs.writeFileSync(path.join(LIVE, "digest.json"), JSON.stringify(out, null, 1));
console.log(`digest.json: ${sections.map(s => `${s.h} ${s.items.length}`).join("; ")}`);
