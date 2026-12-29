/* EAST PERTH HUB - Business Spotlight, per zone.
 *
 * WHY THIS FILE EXISTS
 * The spotlight used to be hardcoded into all three board HTML files, which meant (a) a West Perth
 * resident was shown an East Perth cafe, and (b) selling the slot meant hand-editing three pages
 * per advertiser. It is now data: pick a business per zone, and the board renders whichever one
 * matches its own zone (HZ). Revenue goes to EPCG regardless of which zone the business sits in.
 *
 * TO CHANGE AN ADVERTISER: edit this file only. Add the image to the Live Site folder (the deploy
 * enumerates the folder, so new images are picked up automatically). No HTML changes, ever.
 *
 * Fields:
 *   img       image filename in the Live Site folder            (required)
 *   alt       alt text for the image                            (required)
 *   name      business name                                     (required)
 *   blurb     one paragraph. Inline <b> is allowed - this file is ours, not user input.
 *   highlight optional callout line (the green bar)
 *   meta      address / hours line
 *   ctas      [{label, href, style:"b1"|"b2"}]  b1 = solid blue, b2 = outline
 *   offer     optional partner/member deal, rendered as a coupon block:
 *               { headline:  "20% off your initial consult",
 *                 how:       "Show this page at reception",      <- the redemption instruction
 *                 code:      "EPCG-JUL",                          <- OPTIONAL. See the warning below.
 *                 terms:     "EPCG members only. One per person.",
 *                 expires:   "2026-09-30" }                       <- REQUIRED. Auto-hides after this date.
 *
 *   *** MEMBERS-ONLY DEALS: READ THIS ***
 *   This board is PUBLIC. "Show this page to get the member price" gates nothing - anyone can open
 *   it. If a deal is genuinely members-only, the gate must be something only members hold: put a
 *   `code` in the newsletter (the push channel) and have the business ask for it. Leave `code` out
 *   and the offer is, in practice, open to everyone - which is fine, just be honest with the
 *   business about it. An offer the partner thinks is gated but isn't will sour the relationship.
 *
 *   `expires` is mandatory so a dead coupon cannot rot on the board the way the old hand-typed
 *   "updated 8 Jul" date did. After that date the offer block disappears; the business stays.
 *   thumbpos  optional CSS object-position for the PHONE view's landscape strip crop (index.html), e.g. "50% 30%".
 *   ribbon    optional override of the corner label. Use "Sponsored" for a PAID placement -
 *             an unlabelled ad is the kind of thing that gets a community group in trouble.
 *   until     "YYYY-MM-DD", Perth date. The card shows THROUGH this day and then drops out on its
 *             own, and its zone falls back. Give every dated card one (event day, closing date).
 *             Added 1 Oct 2026: before this, spotlights only had "RETIRE AFTER" comments, nobody
 *             actioned them, and the pool party, Mercedes and Moon Rising all sat on the board
 *             days past their dates.
 *
 * A zone set to null, or whose card has passed its `until`, falls back to FALLBACK below, so no
 * board is ever empty. FALLBACK itself should be an undated card.
 */
(function(){
  var HANOI = {
    img:   "hanoi-soulmates.jpg",
    alt:   "Hanoi Soulmates rice bowl",
    name:  "Hanoi Soulmates",
    blurb: "Tucked away in Claisebrook opposite the IGA, this small family-run Vietnamese café is a local gem bringing authentic street-food flavours to the neighbourhood. Already a community favourite, especially for its <b>Banh Mi</b> and <b>Vietnamese coffee</b>.",
    highlight: "🍜 New after a recent menu refresh: <b>Bun Cha &amp; Rice Bowls</b>, an absolute must-try for your next lunch break.",
    meta:  "📍 88 Royal Street, East Perth &nbsp;&middot;&nbsp; ⏱ 7am-3pm Mon-Sat, 10am-3pm Sun",
    ctas:  [{label:"Follow @hanoi.soulmates", href:"https://www.instagram.com/hanoi.soulmates/", style:"b1"}]
  };


  /* WIRIN, the cafe at The Pavilion, WACA Ground. Live 1 Oct 2026 on east and as FALLBACK, replacing
     Hanoi Soulmates (Jason: "old news"). Not paid, so the default "Business Spotlight" ribbon, never
     Sponsored. Undated, so no `until`.
     SOURCES, checked 1 Oct 2026: wacaground.com.au/visitors/wirin/ (description, @wirin.cafe, photo);
     the September menu PDF linked from it (26004-wirin-cafe-menu-SEP.pdf: hours, kids menu, lunch from
     11.30); Instagram @wirin.cafe bio (same hours); buggybuddys.com.au review, 5 Mar 2026 (Karvan coffee,
     timber and soft light, shaded outdoor tables, highchairs).
     ⚠ The Aug 2025 announcement and the March review describe a menu "inspired by the six Noongar seasons"
     and dishes like a Korean fried chicken croffle. The September menu has none of that; it is a
     straight all-day breakfast and lunch menu. So the copy here claims the name's meaning, not the
     seasons menu. Re-check before repeating it. Do NOT confuse @restaurant_wirin, a restaurant in The Hague.
     The CTA goes to the WACA's Wirin page rather than the menu PDF, because the PDF is monthly (SEP) and
     would rot; the page links whichever menu is current.
     ARTWORK: wirin-2026.jpg, 720x1200, the WACA's own 1347x540 photo (credited DZuks, Feb 2026, in its
     filename) centred on a blurred copy of itself, built by
     `11 EPCG/East Perth Community Group/Communications/_build/build_hub_card_wirin.py`. Credited in `meta`. */
  var WIRIN = {
    img:   "wirin-2026.jpg",
    alt:   "Pastries on ceramic plates at Wirin, the cafe at The Pavilion, WACA Ground",
    name:  "Wirin, The Pavilion at the WACA",
    blurb: "At the front door of The Pavilion, the WACA Ground's new pool and health club, <b>Wirin</b> takes its name from the Noongar word for spirit and is made for slowing down. Soft light and timber inside, shaded tables outside, coffee by local roaster <b>Karvan</b>, and an all-day breakfast with lunch from 11.30.",
    highlight: "🧒 <b>Family friendly:</b> a kids menu from $10, highchairs, and the Pavilion's splash park right next door.",
    meta:  "📍 The Pavilion, WACA Ground, Nelson Cres, East Perth &nbsp;&middot;&nbsp; ⏱ 6.30am-2pm Mon-Fri, 8am-2pm Sat-Sun &nbsp;&middot;&nbsp; Photo: WACA Ground",
    ctas:  [{label:"See the menu", href:"https://wacaground.com.au/visitors/wirin/", style:"b1"},
            {label:"Follow @wirin.cafe", href:"https://www.instagram.com/wirin.cafe/", style:"b2"}]
  };


  /* MERCEDES COLLEGE - Mercy Scholarship. Live 31 Jul 2026, aligned with the July newsletter's
     Spotlight section. NOT a paid placement and NOT a business: the school approached EPCG and
     asked us to pass the news on, so the ribbon is overridden to "Neighbourhood Spotlight" rather
     than the default "Business Spotlight". Do not label it Sponsored - no money changed hands.
     Set on BOTH east and central: east is where newsletter readers land (that is the whole point
     of the alignment), and central was null, meaning central-zone visitors were being shown an
     East Perth cafe - the exact mismatch this file exists to fix. Mercedes sits on Victoria
     Square, so central is also the geographically honest home for it.
     RETIRE THIS AFTER 25 SEP 2026 - the closing date is baked into the artwork and the blurb, and
     unlike `offer` there is no auto-expiry on a spotlight. Put Hanoi Soulmates back on east. */
  var MERCEDES = {
    img:   "mercedes-scholarship.jpg",
    alt:   "Mercy Scholarship at Mercedes College - applications close 25 September 2026",
    /* ARTWORK: the school's own Mercy Scholarship banner, supplied to EPCG for the newsletter.
       It is 1180x664 LANDSCAPE and .spot-media crops with object-fit:cover into a ~0.84 PORTRAIT
       panel on desktop, which would have cut the student out of frame and clipped the wordmark.
       So it is padded to a square with SOLID bars in the artwork's own flat green, sampled as the
       median of its top and bottom fields - rgb(29,87,66). Artwork untouched, nothing overpainted.
       Do NOT edge-extend the rows to fill instead: that was tried first and smeared the chair in
       the bottom-left photo into a vertical streak. Any future spotlight image should be squarish for the same reason;
       a raw landscape banner will lose its sides. Mobile (<820px) uses a 130px landscape strip,
       where the padding is harmless. */
    name:  "Mercedes College - Mercy Scholarship",
    blurb: "On the edge of Victoria Square, just across the East Perth border, Mercedes College has been teaching girls in the city since the Sisters of Mercy founded it 180 years ago. Applications are open for the <b>Mercy Scholarship</b>, aimed at families who may have assumed a private girls' education was out of reach.",
    highlight: "\ud83c\udf93 Open to students starting <b>Years 8 to 11 in 2027</b>. Applicants show exceptional talent or potential in one of five areas: the arts, sport, academic excellence, community service, or leadership.",
    meta:  "\ud83d\udcc5 Applications close <b>25 September 2026</b> &nbsp;&middot;&nbsp; \ud83d\udccd Victoria Square, Perth",
    ribbon:"\ud83c\udf93 Neighbourhood Spotlight",
    until: "2026-09-25",
    ctas:  [{label:"Scholarship details", href:"https://www.mercedes.wa.edu.au/enrolments-private/scholarships/", style:"b1"}]
  };


  /* ---- TEMPLATE: East Perth Chiropractic (Alan Le) - NOT LIVE. Uncomment once agreed. ----
     Note the ribbon: no money changes hands, so "Sponsored" would be inaccurate. It is a partner
     offer. And note `code` - without it, the deal is open to the public, not to members.
  var CHIRO = {
    img:   "east-perth-chiro.jpg",             // add the image to the Live Site folder
    alt:   "East Perth Chiropractic",
    name:  "East Perth Chiropractic",
    blurb: "...Alan's blurb...",
    meta:  "\ud83d\udccd <address> &nbsp;&middot;&nbsp; \u23f1 <hours>",
    ribbon:"\ud83e\udd1d Member Offer",
    offer: {
      headline: "<the deal>",
      how:      "Quote the code from your EPCG newsletter",
      code:     "EPCG-<MONTH>",                // omit this and the offer is public, not members-only
      terms:    "EPCG members only. One per person.",
      expires:  "2026-12-31"                   // required - the offer auto-hides after this
    },
    ctas:  [{label:"Book an appointment", href:"https://...", style:"b1"}]
  };
  */

  /* EPCG 2026 AGM. Live 30 Aug 2026, aligned with the August newsletter, whose whole front
     half is the AGM - there is no Business Spotlight section this month. This is EPCG's own
     event, not a placement, so the ribbon is overridden and it is never labelled Sponsored.
     ARTWORK: agm-2026.jpg, the house AGM tile rebuilt square at 800x800 from
     `11 EPCG/.../2026 AGM/_build/build_tile_hub.py` with the confirmed venue and the
     post-nomination copy. The nominations-era tile is stale (it says "Location to be advised"
     and quotes the 20 Aug nomination deadline) - do not reuse it.
     RETIRE AFTER 17 SEP 2026: put MERCEDES back on east and central, and note that Mercedes
     itself expires 25 Sep 2026, after which east goes back to HANOI. */
  var AGM = {
    img:   "agm-2026.jpg",
    alt:   "EPCG Annual General Meeting, Thursday 17 September 2026, Common Ground East Perth",
    name:  "EPCG Annual General Meeting",
    blurb: "The group's AGM is on <b>Thursday 17 September</b> at Common Ground, 119 Hill St, from 5.30 pm for a 6 pm start. Hear what has been achieved this year, meet the incoming committee and help shape what the group works on next. Hosted with the support of Mission Australia and Common Ground.",
    highlight: "\ud83d\uddf3\ufe0f <b>Only paid-up Ordinary Members can vote.</b> If your membership is due, renew before the meeting. Nominations have closed, with valid nominations received for all four office bearer positions and five ordinary committee positions.",
    meta:  "\ud83d\udcc5 Thursday 17 September, 5.30 pm for a 6 pm start &nbsp;&middot;&nbsp; \ud83d\udccd Common Ground, 119 Hill St, East Perth",
    ribbon:"\ud83c\udf9f\ufe0f EPCG Event",
    /* CTA order set by the Treasurer, 30 Aug 2026: renewal leads, the ticket follows. Only paid-up
       Ordinary Members can vote, so a renewal is the thing a reader most needs to act on before
       17 Sep. The ticket link is kept as the second button rather than dropped - the AGM is
       capacity managed and this card is the only booking route on the board. The newsletter CTA
       came out to make room; it is already the feature card on newsletters.html. */
    ctas:  [{label:"Renew your membership to vote", href:"https://www.eastperthcommunity.org.au/new-membership-form", style:"b1"},
            {label:"Get your free ticket", href:"https://events.humanitix.com/east-perth-community-group-2026-agm", style:"b2"}]
  };


  /* THE PAVILION WACA GROUND - free community pool party, Sun 27 Sep 2026. Live 19 Sep 2026 as the
     highlight between the August newsletter and the next one (Jason). Someone else's event passed on,
     NOT a placement and NOT paid, so the ribbon is "Community Event" and it is never labelled Sponsored.
     ARTWORK: pool-party-2026-v2.jpg, 720x1200 PORTRAIT: the venue's own banner art (The Pavilion WACA
     Ground / BlueFit) rearranged, wordmark over the kids group, by
     `11 EPCG/East Perth Community Group/Communications/_build/build_hub_card_pool_v2.py`. Used with Jason's
     approval, 19 Sep 2026, credited in `meta`; a courtesy note to the venue was drafted for him to send.
     v1 (pool-party-2026.jpg, a text-only card) was pulled the same day: it only repeated the copy beside it.
     New filename on purpose, so no browser or CDN serves the v1 image from cache.
     The venue page says "Join us this October" above a 27 September date; the date is stated twice
     on that page and 27 Sep 2026 is a Sunday, so the copy here uses 27 Sep only.
     RETIRE AFTER 27 SEP 2026: east goes back to HANOI, FALLBACK back to HANOI. */
  var POOL = {
    img:   "pool-party-2026-v2.jpg",
    alt:   "Free community pool party at The Pavilion WACA Ground, Sunday 27 September 2026, 1 pm to 4 pm",
    name:  "Free Community Pool Party, The Pavilion WACA Ground",
    blurb: "The Pavilion at the WACA Ground is opening its doors for a <b>free</b> community pool party. Bring the family for splash and play in the pool, kids activities, and a look around the centre and its programs, right here in East Perth.",
    highlight: "\ud83c\udfca <b>Free entry</b>, Sunday 27 September, 1 pm to 4 pm. Check the venue's supervision rules for younger swimmers before you go.",
    meta:  "\ud83d\udcc5 Sunday 27 September, 1 pm to 4 pm &nbsp;&middot;&nbsp; \ud83d\udccd The Pavilion, WACA Ground, East Perth &nbsp;&middot;&nbsp; Artwork: The Pavilion WACA Ground",
    ribbon:"\ud83c\udf88 Community Event",
    thumbpos:"50% 60%",  /* phone strip crop: show the kids, not the middle of the wordmark */
    until: "2026-09-27",
    ctas:  [{label:"Event details", href:"https://thepavilionwacaground.com.au/open-day", style:"b1"}]
  };


  /* MOON RISING CEREMONY, Matilda Bay, Mon 28 Sep 2026. Live 20 Sep 2026 on the WEST board only (Jason).
     Passed to Jason by a neighbouring group's counterpart; someone else's event, not a placement, never
     "Sponsored". ARTWORK: moon-rising-2026.jpg, the organisers' square poster at 720px wide, centred on a
     720x1200 portrait with a blurred, darkened copy of itself above and below, so it reads whole at the
     0.6 panel ratio seen at 1440px and loses only the info row's outer edges at 0.45. Source poster (from
     Jason's screenshot) in `11 EPCG/East Perth Community Group/Communications/_build/`. No public event
     link was supplied, so there is no CTA button; the renderer handles an empty ctas list.
     The poster carries the "Save Matilda Bay" campaign line. The card copy describes the event only.
     RETIRE AFTER 28 SEP 2026: set west back to null (falls back). */
  var MOON = {
    img:   "moon-rising-2026.jpg",
    alt:   "Moon Rising Ceremony with Elder Trevor Walley, Matilda Bay, Monday 28 September 2026",
    name:  "Moon Rising Ceremony at Matilda Bay",
    blurb: "Join <b>Elder Trevor Walley</b> for a relaxed evening on Whadjuk Noongar Country at Matilda Bay, watching the sun set and the moon rise over the river. Bring a picnic, a rug or a chair for an evening of Country, community and connection.",
    highlight: "\ud83c\udf15 <b>Monday 28 September.</b> Sunset 6.16 pm, moonrise 8.06 pm. Everyone welcome, bring your family and friends.",
    meta:  "\ud83d\udcc5 Monday 28 September, sunset 6.16 pm &nbsp;&middot;&nbsp; \ud83d\udccd Central Matilda Bay &nbsp;&middot;&nbsp; \ud83e\uddfa BYO picnic",
    ribbon:"\ud83c\udf15 Community Event",
    thumbpos:"50% 30%",  /* phone strip crop: show the title and skyline */
    until: "2026-09-28",
    ctas:  []
  };


  /* CITY OF PERTH COMMUNITY POP-UP ENGAGEMENT, Wellington Square, Sun 1 Nov 2026. Live 21 Oct 2026 on the
     EAST board as this week's spotlight (Jason, interview of 21 Oct). The City asked neighbourhood groups to
     share it (secretary mailbox, Community Groups, 20 Oct 2026 10:27); someone else's event passed on, not a
     placement, never "Sponsored". ARTWORK: popup-wellington-sq-2026.jpg, the City's own poster at 720 wide on
     a 720x1200 portrait over a blurred copy of itself, by
     `11 EPCG/East Perth Community Group/Communications/_build/build_hub_card_popup.py`. No public event page
     was given, so no CTA. Drops off after 1 Nov on its own and east falls back to WIRIN. */
  var POPUP = {
    img:   "popup-wellington-sq-2026.jpg",
    alt:   "City of Perth Community Pop-Up Engagement, Sunday 1 November 2026, 8 to 10am, Wellington Square, East Perth",
    name:  "Meet the City's Teams in Wellington Square",
    blurb: "The City of Perth is bringing its <b>Community Safety Team, Safe City Rangers, Waste and Cleaning Team and Parks Team</b> to Wellington Square. Drop by to ask questions, raise a concern or give feedback on what you see in the neighbourhood, face to face.",
    highlight: "📅 <b>Sunday 1 November, 8 to 10am</b>, next to the children's playground. The first of four pop-ups across the city.",
    meta:  "📅 Sunday 1 November, 8 to 10am &nbsp;&middot;&nbsp; 📍 Wellington Square, East Perth &nbsp;&middot;&nbsp; Poster: City of Perth",
    ribbon:"🏛️ Community Event",
    thumbpos:"50% 35%",  /* phone strip crop: the tent and the ranger ute */
    until: "2026-11-01",
    ctas:  []
  };


  /* EASTSIDE SOCIAL, the restaurant at ibis Styles East Perth: Christmas 2026 offers. Live 8 Nov 2026 on the
     EAST board (Jason: "get the relevant eastside social stuff onto highlights"). A free business spotlight
     Jason offered on 8 Oct; not paid, so the default "Business Spotlight" ribbon, never Sponsored.
     SOURCE: Michela Carandente (Director of Sales and Marketing, ibis Styles East Perth), "Christmas at Eastside
     Social, Offers for Our Local Community", Secretary mailbox, 22 Oct 2026 12:32, and its three flyers, filed
     in `11 EPCG/Neighbours and Partners/ibis Styles East Perth/Received - Eastside Social artwork/`. She asked
     EPCG to share them. Set menu: November and December, no pre-booking for individual diners. Hamper and ham:
     pre-order only, full payment upfront, November to Christmas Day. No order-by date is given anywhere.
     LEFT OUT ON PURPOSE: the "such as 15% off" community offer (8 Oct). It has no terms and no way to redeem it,
     and this board is public, so printing it would send walk-ins asking for a discount the venue never
     defined. Add it as an `offer` with a code once she confirms the terms. Also left out: the "Christmas 2026"
     buffet menu flyer (no price, date or booking terms), the canapes (no flyer, no prices), and the July
     specials still on the venue's own website (expired).
     Hours are from eastsidesocialperth.com.au, read 8 Nov 2026 ("Open daily from 07:00 am through to 9:00 pm").
     ARTWORK: eastside-xmas-2026.jpg, the set menu flyer at 720 wide on a 720x1200 portrait over a blurred copy,
     by `11 EPCG/East Perth Community Group/Communications/_build/build_hub_card_eastside.py`.
     The hamper offer block hides itself after 25 Dec; the whole card drops off after 31 Dec and east falls
     back to WIRIN. */
  var EASTSIDE = {
    img:   "eastside-xmas-2026.jpg",
    alt:   "Eastside Social November and December set menu: starter and main $70, main and dessert $65, three courses $79",
    name:  "Eastside Social, ibis Styles",
    /* Trimmed 8 Nov 2026 (Jason: too much text, cutting off in the framed board). The prices are on the
       flyer, so the highlight box went, and blurb, meta, offer and CTAs were cut to fit. */
    blurb: "The restaurant and bar at ibis Styles on Adelaide Terrace has a <b>Christmas set menu</b> through November and December: two courses from $65, three for $79.",
    meta:  "📍 Level 1, 69 Adelaide Tce &nbsp;&middot;&nbsp; ⏱ 7am to 9pm daily",
    thumbpos:"50% 58%",  /* phone strip crop: the "2 courses from $65" band */
    until: "2026-12-31",
    offer: {
      headline: "🎁 Festive hamper for two $150, glazed ham $75",
      how:      "Pre-order on (08) 7099 3415",
      terms:    "Paid upfront",
      expires:  "2026-12-25"
    },
    ctas:  [{label:"Book a table", href:"https://eastsidesocialperth.com.au/book-a-table/", style:"b1"}]
  };


  /* HUMAN LIBRARY BOOK CAFE, a PRIDEFEST free event, Sat 21 Nov 2026, City of Perth Library. Live 9 Nov 2026 on
     the CENTRAL board (Jason, after his call with Human Library Perth that day: they asked EPCG to promote their
     events). Someone else's event passed on, not paid, so "Community Event", never Sponsored.
     SOURCE: VisitPerth listing, read 9 Nov 2026 (21 Nov, 10am to 12pm, 573 Hay St, free but ticketed, adults
     18+, three 30-minute sessions, up to 5 Readers per Book); the ticket link is the Humanitix page it points to.
     ARTWORK: human-library-pridefest-2026.jpg, the organisers' landscape banner cut in two and stacked on its own
     purple, by `11 EPCG/East Perth Community Group/Communications/_build/build_hub_card_humanlibrary.py`.
     Drops off after 21 Nov and central falls back. */
  var HUMANLIB = {
    img:   "human-library-pridefest-2026.jpg",
    alt:   "PRIDEFEST 2026 Book Cafe by Human Library, Saturday 21 November, 10 am to 12 pm",
    name:  "Human Library Book Cafe, PRIDEFEST",
    blurb: "Sit down with one of Human Library's <b>Books</b>, a volunteer who has faced prejudice or stigma, for a 30-minute conversation. Free for adults 18+, at the City of Perth Library.",
    meta:  "📅 Sat 21 Nov, 10am to 12pm &nbsp;&middot;&nbsp; 📍 573 Hay St &nbsp;&middot;&nbsp; Artwork: Pride WA / Human Library",
    ribbon:"🏳️‍🌈 Community Event",
    thumbpos:"50% 75%",  /* phone strip crop: the Book Cafe date block */
    until: "2026-11-21",
    ctas:  [{label:"Get a free ticket", href:"https://events.humanitix.com/human-library-cafe-pridefest-2026-pride-wa", style:"b1"}]
  };


  /* BRASS ON THE GRASS, Victoria Gardens, Sun 6 Dec 2026. Live 1 Dec 2026 on ALL THREE boards (Graham Bolton, by
     phone to Jason, 1 Dec: feature it more prominently until Sunday, with a picnic-style photo). A City of Perth
     event run with EPCG (epcg-events.js, from the November newsletter), so "Community Event", never Sponsored.
     SOURCES: time 4 to 7 pm and free from the City's approval EVI-2026/187 (hub-data.js); line-up, food trucks and
     Santa from the November 2026 newsletter (epcg-events.js entry).
     ARTWORK: brass-on-the-grass-2026.jpg, a 720x1200 crop of EPCG's own photo of the 2025 event (library file
     "Brass on the Grass Crowd - Day - Credit EPCG"), picnic rug in front, stage behind, by
     `11 EPCG/East Perth Community Group/Communications/_build/build_hub_card_brass.py`.
     Drops off after 6 Dec on its own: east goes back to EASTSIDE, central and west fall back. */
  var BRASS = {
    img:   "brass-on-the-grass-2026.jpg",
    alt:   "Families on picnic rugs and chairs on the lawn at Brass on the Grass in Victoria Gardens, East Perth",
    name:  "Brass on the Grass",
    blurb: "Bring a rug and a picnic to our end-of-year neighbourhood celebration: Christmas favourites from the <b>WA Brass Band</b>, <b>East Perth Community Choir</b> and <b>Highgate Primary School</b>, food trucks and letters to Santa.",
    highlight: "🎺 <b>Free, all ages.</b> Come and say hello at the EPCG table.",
    meta:  "📅 Sun 6 Dec, 4 to 7 pm &nbsp;&middot;&nbsp; 📍 Victoria Gardens, Royal St, East Perth &nbsp;&middot;&nbsp; Photo: EPCG",
    ribbon:"🎺 Community Event",
    thumbpos:"50% 78%",  /* phone strip crop: the picnic rug */
    until: "2026-12-06",
    ctas:  [{label:"Event details", href:"https://www.visitperth.com/events/brass-on-the-grass/", style:"b1"}]
  };


  /* WACA GROUND MUSEUM AND WIRIN, the December 2026 newsletter's Business Spotlight. Live 28 Dec 2026 on the EAST board
     (Jason: "wirin and waca museum should now take spotlight"), ahead of EASTSIDE's own end date. Not paid, so the
     default ribbon. Should have gone up when the newsletter landed on 21 Dec.
     SOURCE: the newsletter text as sent; hours, prices and closures from wacaground.com.au, read 19 Dec 2026.
     ARTWORK: waca-museum-2026.jpg, Jason's own photo of Darren (who asked to be the face of the museum), by
     `11 EPCG/East Perth Community Group/Communications/_build/build_hub_card_waca_museum.py`.
     The holiday closure note drops out after 1 Jan. `until` is only a backstop: the next newsletter's spotlight
     replaces this card. After it, east falls back to WIRIN. */
  var MUSEUM = {
    img:   "waca-museum-2026.jpg",
    alt:   "Darren smiling behind the front desk of the WACA Ground Museum",
    name:  "WACA Ground Museum and Wirin",
    blurb: "Say hello to Darren at the brand-new <b>WACA Ground Museum</b>. See the infamous 1981 underarm ball, take on the pitch in the Howzat?! zone, then grab a coffee at <b>Wirin</b> next door.",
    meta:  "📍 Gate 1, WACA Ground, East Perth &nbsp;&middot;&nbsp; 🎟 $10 adults, $5 children, under-3s free &nbsp;&middot;&nbsp; ⏱ Museum 10am to 3pm, Tue to Sun",
    thumbpos:"50% 14%",  /* phone strip crop: Darren's face */
    until: "2027-01-31",
    ctas:  [{label:"Visit the museum", href:"https://wacaground.com.au/visitors/waca-ground-tour-and-museum/", style:"b1"},
            {label:"See Wirin's menu", href:"https://wacaground.com.au/visitors/wirin/", style:"b2"}]
  };


  /* Perth has no daylight saving, so UTC+8 all year gives today's Perth date. */
  var TODAY = new Date(Date.now() + 8*3600*1000).toISOString().slice(0,10);
  function live(c){ return (c && (!c.until || TODAY <= c.until)) ? c : null; }
  if (TODAY <= "2027-01-01") MUSEUM.meta += " (closed 31 Dec and 1 Jan)";

  /* A zone whose card has passed its `until` resolves to null and the boards fall back to
     FALLBACK. Expired cards can stay in the file; they no longer render. */
  window.SPOTLIGHT = {
    /* The newsletter these cards were last matched to. Set it to the new issue's date when a newsletter lands, even if
       the card does not change: Tools/spotlight_check.py compares it with newsletters.html every morning at 11. */
    NEWSLETTER: "2026-12-21",
    east:    live(MUSEUM),    /* December newsletter spotlight, from 28 Dec 2026; then falls back to WIRIN */
    central: live(BRASS) || live(HUMANLIB),  /* HUMANLIB expired 21 Nov 2026, falls back */
    west:    live(BRASS) || live(MOON),      /* MOON expired 28 Sep 2026, falls back */
    FALLBACK: WIRIN           /* undated. Swap for an "advertise here" card once selling */
  };
})();
