/* EAST PERTH HUB - City of Perth public-holiday changes to kerbside bin collections.
 *
 * CURATED, like bulk-collection.js. No scrape produces this: the City announces holiday changes
 * in a social post and a graphic, once a year, with no feed. The scrapers must never write here.
 *
 * SOURCE for the 2026-27 entries: City of Perth Facebook post, Thu 17 Dec 2026, "It's wheelie
 *   important to remember your bin days this Christmas", and its graphic "Christmas and New Year
 *   bin collections". Screenshots filed at 00 Start Here/_INBOX - Captures/ (17 Dec 2026).
 *   Follow the GRAPHIC: the caption says "All scheduled bin collections will move", but the graphic
 *   says "All Friday bin collections", and only Friday collections fall on these days.
 *
 * FIELDS, all dates ISO and rendered by the page and by bulletin.py, so no date is typed twice:
 *   date        the public holiday, which is a normal collection day for `day`
 *   day         0=Sun ... 5=Fri, the collection day it hits (matches the bins tab's data-day)
 *   holiday     its name
 *   moves       lid -> the date that bin is collected instead. A lid not listed is collected as
 *               normal on `date`. Lids: fogo (lime), recy (yellow), gen (red).
 *   show_from / show_until   when the notice card shows on the Hub's bins tab.
 *
 * Wednesday collections (East Perth, Northbridge, West Perth) are NOT affected by either
 * 2026-27 holiday. The card says so, because the City's caption reads as if every day moves.
 *
 * The weekly community bulletin reads THIS FILE too (bulletin.py, load_bin_holidays), and adds a
 * caption line in any bulletin week that contains a listed holiday. One source, two surfaces.
 */
window.BIN_HOLIDAYS = {
  source:  "City of Perth Facebook, 17 Dec 2026",
  checked: "2026-12-17",
  changes: [
    { date: "2026-12-25", day: 5, holiday: "Christmas Day",
      moves: { fogo: "2026-12-26", recy: "2026-12-26", gen: "2026-12-26" },
      show_from: "2026-12-14", show_until: "2026-12-26" },
    { date: "2027-01-01", day: 5, holiday: "New Year's Day",
      moves: { fogo: "2027-01-02" },
      show_from: "2026-12-14", show_until: "2027-01-02" }
  ]
};
