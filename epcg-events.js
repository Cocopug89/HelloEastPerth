/* EPCG & East Perth community events - MANUALLY curated from the EPCG newsletter.
   This file is the single source of truth for community events shown on the
   "What's On" page AND surfaced in the "Today" scroller across every board/aux page.
   The weekly scraper does NOT touch this file. Add / retire events here by hand. */
window.EPCG_EVENTS = [
  { d:"2026-07-11", t:"Perth Winter Ceilidh", type:"community", venue:"Perth City Farm",
    note:"With the Perth Pipe Band - bring out your kilts or party frocks!",
    url:"https://events.humanitix.com/2026-perth-winter-ceilidh" },
  { d:"2026-07-29", t:"EPCG Quiz Night", type:"epcg", time:"6 pm",
    venue:"Long Neck, Point Fraser, 306 Riverside Drive, East Perth",
    note:"Brush up on your trivia and gather your mates. Half-price burgers & pizza and $10 pints all night. Financial members go in the members' raffle.",
    url:"https://docs.google.com/forms/d/e/1FAIpQLSfQcsLxPVxv2mOeoZZiHuTmdT0olXqtcwFqJ1kMnh7cV5Zi4Q/viewform" },
  { d:"2026-08-06", t:"Watercolour Society Annual Awards", type:"community", venue:"Perth City Farm",
    note:"Opening Thu 6 Aug, 6.30-8.30 pm; exhibition Fri 7 - Sun 9 Aug. Back in East Perth for a third year.",
    url:"https://watercolourswa.org.au/event/annual-awards-exhibition-2026/" },
  { d:"2026-08-05", t:"Little Italy Festival", type:"community", time:"from 4 pm (noon Sun)",
    venue:"Stadium Park, Optus Stadium precinct, Burswood",
    note:"Free, Wed 5 - Sun 9 Aug. Food trucks, live entertainment and cultural showcases alongside the Calcio Italiano matches. Walkable from East Perth over Matagarup Bridge.",
    url:"https://optusstadium.com.au/whats-on/little-italy-festival" },
  { d:"2026-08-13", t:"EPCG August Social", type:"epcg", time:"from 5 pm",
    venue:"Bowling Club, 2 Plain St, East Perth",
    note:"Timed with the monthly Perth Folk and Roots Club performance - music 6 to 9 pm. First drink on us for paid-up EPCG members (conditions apply). You do not need to be a Bowling Club member. Free ticket please, so the club can plan numbers.",
    url:"https://events.humanitix.com/copy-of-epcg-social-gathering-folk-and-roots-bowling-club-ldnmkzse" },
  /* --- PARTNER SERIES: Perth City Farm, Farm After Five ------------------------
     Second Thursday of every month. Added 8 Aug 2026 from
     https://perthcityfarm.org.au/farm-after-five/ (page modified 23 Jul 2026).
     The line-up, session times and ticket prices change month to month, and the
     Farm's own page and its printed schedule already disagree on the venue-tour
     times. So the notes stay general, no price is restated as fact, and the link
     carries the detail. Same discipline as the fireworks-schedule decision in
     AGENT NOTES: do not take on accuracy risk for data we do not own.
     End time is seasonal, 8 pm winter and 9 pm summer, so no end time is stated.
     Retire or extend this block each December. */
  { d:"2026-08-13", t:"Farm After Five", type:"community", time:"from 5 pm",
    venue:"Perth City Farm, 1 City Farm Place, East Perth",
    note:"Perth City Farm after hours, second Thursday of every month. Farm Shop open, dinner at Be Free Cafe, line dancing with the Cherry Steppers from 6 pm, hatha yoga with Erin Griffin from 5.30 pm, drop-in art with Piece by Peace, and a featured workshop. August is basic breads. Individual sessions are ticketed separately through the Farm. Winter runs to 8 pm, summer to 9 pm.",
    url:"https://perthcityfarm.org.au/farm-after-five/" },
  { d:"2026-09-10", t:"Farm After Five", type:"community", time:"from 5 pm",
    venue:"Perth City Farm, 1 City Farm Place, East Perth",
    note:"Perth City Farm after hours, second Thursday of every month. Farm Shop, dinner at Be Free Cafe, line dancing, hatha yoga, drop-in art with Piece by Peace and a featured workshop that changes each month. Individual sessions are ticketed separately through the Farm.",
    url:"https://perthcityfarm.org.au/farm-after-five/" },
  { d:"2026-10-08", t:"Farm After Five", type:"community", time:"from 5 pm",
    venue:"Perth City Farm, 1 City Farm Place, East Perth",
    note:"Perth City Farm after hours, second Thursday of every month. Farm Shop, dinner at Be Free Cafe, line dancing, hatha yoga, drop-in art with Piece by Peace and a featured workshop that changes each month. Individual sessions are ticketed separately through the Farm.",
    url:"https://perthcityfarm.org.au/farm-after-five/" },
  { d:"2026-11-12", t:"Farm After Five", type:"community", time:"from 5 pm",
    venue:"Perth City Farm, 1 City Farm Place, East Perth",
    note:"Perth City Farm after hours, second Thursday of every month. Farm Shop, dinner at Be Free Cafe, line dancing, hatha yoga, drop-in art with Piece by Peace and a featured workshop that changes each month. Individual sessions are ticketed separately through the Farm.",
    url:"https://perthcityfarm.org.au/farm-after-five/" },
  { d:"2026-12-10", t:"Farm After Five", type:"community", time:"from 5 pm",
    venue:"Perth City Farm, 1 City Farm Place, East Perth",
    note:"Perth City Farm after hours, second Thursday of every month. Farm Shop, dinner at Be Free Cafe, line dancing, hatha yoga, drop-in art with Piece by Peace and a featured workshop that changes each month. Summer evenings run later, to 9 pm. Individual sessions are ticketed separately through the Farm.",
    url:"https://perthcityfarm.org.au/farm-after-five/" },
  /* --- end partner series ---------------------------------------------------- */
  /* Venue, ticketing and nomination outcome updated 30 Aug 2026 from the August newsletter
     (https://mailchi.mp/f7ecf37cae05/epcg-august-2026-newsletter). Nominations closed 20 Aug,
     so the nomination call is gone and the ticket link is the call to action. */
  { d:"2026-09-17", t:"EPCG Annual General Meeting", type:"epcg", time:"5.30 pm for a 6 pm start",
    venue:"Common Ground, 119 Hill St, East Perth",
    note:"Hear what the group has achieved this year and help shape what it works on next. Free tickets, one per order, so guest numbers can be managed. Only paid-up Ordinary Members may vote. Proxy forms to the Secretary by 6 pm Wed 16 September. Hosted with the support of Mission Australia and Common Ground.",
    url:"https://events.humanitix.com/east-perth-community-group-2026-agm" }
  ,
  /* Added 19 Sep 2026: not in the VisitPerth scrape (checked hub-data.js, zero rows for Pavilion or WACA),
     so it is curated here as a community entry. Also the hub Spotlight until 27 Sep. */
  { d:"2026-09-27", t:"Free Community Pool Party", type:"community", time:"1 pm to 4 pm",
    venue:"The Pavilion, WACA Ground, East Perth",
    note:"Free entry. Splash and play in the pool, kids activities, and a look around the centre and its programs. Run by The Pavilion WACA Ground.",
    url:"https://thepavilionwacaground.com.au/open-day" }
  ,
  /* Added 1 Oct 2026 on Jason's instruction, from the Humanitix page. Not in the scrape
     (checked Live Site, zero rows for Doing Co or get-together). Organiser is Doing Co. */
  { d:"2026-11-03", t:"Neighbourhood Get-Together", type:"community", time:"5.30 pm to 7 pm",
    venue:"Perth Mint, 310 Hay St, East Perth",
    note:"A relaxed evening for East Perth residents, local businesses and school communities. No presentations and no long meetings, just food on the house and a chance to meet the people who share the neighbourhood. Drop in when it suits. Run by Doing Co.",
    url:"https://events.humanitix.com/inner-east-perth-get-together" }
  ,
  /* Added 13 Oct 2026 on Jason's instruction, from the venue's Instagram poster (@shoppeonlangley,
     posted 13 Oct). Not in the scrape (checked Live Site, zero rows for Shoppe, Kaya or Indonesian).
     Date, hours, venue and free entry are from the poster; address from the VisitPerth venue page.
     No event page was found, so the link is the venue's Instagram, where the post lives. */
  { d:"2026-11-01", t:"Kaya Festival: Indonesian Food and Ping Pong Exhibition", type:"community", time:"10 am to 4 pm",
    venue:"Shoppe on Langley Park, 30 Terrace Road, East Perth",
    note:"Free entry. Indonesian food and a ping pong exhibition under the canopy at Shoppe on Langley Park. Supporters named on the poster include the Indonesian Chamber of Commerce WA and Hot Shot Table Tennis Centre.",
    url:"https://www.instagram.com/shoppeonlangley/" }
  ,
  /* Added 16 Oct 2026 on Jason's instruction, from the City of Perth Facebook post (16 Oct). Not in the
     scrape (checked Live Site, zero rows for Pink October, Langley Plaza or breast cancer). The post says
     "Shoppe on Langley Plaza"; the venue string matches the Kaya entry above, which is the same venue. */
  { d:"2026-10-31", t:"Pink October Perth", type:"community", time:"11 am to 5 pm",
    venue:"Shoppe on Langley Park, 30 Terrace Road, East Perth",
    note:"Free family afternoon: multicultural food stalls 11 am to 4 pm, live performances 12.30 to 3 pm, a kids' pre-loved market 11 am to 4 pm, and a health education station on breast cancer. Supports the National Breast Cancer Foundation and Breast Cancer Care WA. Run by the Australia Chinese Women's Business Association with Light Up Events and Marketing. Free registration on Humanitix.",
    url:"https://events.humanitix.com/pink-october-perth" }
  ,
  /* COMMUNITY-SUBMITTED, added 7 Nov 2026 on Jason's instruction from a committee member's What's On list
     for 13 to 15 Nov. None was on a feed the Hub read at the time: VisitPerth's search API returned no row for any of
     them (7 Nov), and Destination Perth carries none. Found instead on the organiser, venue or ticket seller
     pages linked below. submitted:true marks them; price:"paid" keeps the ticketed ones out of The Weekend
     Beat, which also skips any submitted entry outside the East Perth precincts. All six are outside them. */
  { d:"2026-11-15", t:"Central Park Plunge", type:"community", submitted:true, time:"Fri 13 to Sun 15 Nov",
    venue:"Central Park Tower, St Georges Terrace, Perth",
    note:"Charity abseil, 130 metres down Central Park Tower. Abseilers raise money in charity teams.",
    url:"https://centralparkplunge.squarespace.com" }
  ,
  /* Pop Culture Mega Fair and Dirty Dancing in Concert (PCEC, 14 Nov) were added here too, then removed the
     same day: PCEC became a Hub source (STEP 4F, Tools/pcec_pull.py), which carries both. */
  { d:"2026-11-13", t:"Candlelight: Vivaldi's Four Seasons and More", type:"community", submitted:true, price:"paid", time:"6.30 pm",
    venue:"St Mary's Cathedral, 41 Victoria Square, Perth",
    note:"String quartet by candlelight, about 60 minutes. Ticketed.",
    url:"https://feverup.com/m/391637" }
  ,
  { d:"2026-11-13", t:"Candlelight: Mozart, Bach and Timeless Composers", type:"community", submitted:true, price:"paid", time:"8.30 pm",
    venue:"St Mary's Cathedral, 41 Victoria Square, Perth",
    note:"String quartet by candlelight, about 60 minutes. Ticketed.",
    url:"https://feverup.com/m/391638" }
  ,
  { d:"2026-11-14", t:"Ballet of Lights: Sleeping Beauty", type:"community", submitted:true, price:"paid", time:"4 pm and 6 pm",
    venue:"Octagon Theatre, UWA, 35 Stirling Highway, Crawley",
    note:"An hour-long Sleeping Beauty, pitched at young children. Ticketed.",
    url:"https://feverup.com/m/250345" }
  ,
  /* Added 9 Nov 2026 on Jason's instruction, from Finbar's Facebook post of the same day ("Perth, you're invited!").
     Free open days for the new Garden Towers building, with a complimentary coffee. Inside the East Perth precincts.
     d is the last day so the row stays up through Sunday. */
  { d:"2026-11-15", t:"Garden Towers Grand Opening", type:"community", submitted:true, time:"Sat 14 and Sun 15 Nov, 10 am to 12 pm",
    venue:"Garden Towers, 8 De Vlamingh Avenue, East Perth",
    note:"Finbar opens its new Garden Towers building to the public. Look through the apartments and the resident amenities, take in the view from the Level 36 rooftop, and have a free coffee while you are there.",
    url:"https://gardentowerseastperth.com.au/" }
  ,
  /* Added 24 Nov 2026 on Jason's instruction, from the ibis Styles East Perth flyer he shared the same day
     (filed in Neighbours and Partners/ibis Styles East Perth/Received - Eastside Social artwork/). Free, no
     booking named on the flyer and no public page found, so no url: the boards fall back to the EPCG site.
     Address from the Eastside Social spotlight card (spotlight.js). Inside the East Perth precincts. */
  { d:"2026-12-08", t:"Perth Wildcats Meet and Greet", type:"community", submitted:true, time:"3 to 4 pm",
    venue:"Level 1, ibis Styles East Perth, 69 Adelaide Terrace, East Perth",
    note:"Meet Wildcats players Alex Higgins-Titsha and Kristian Doolittle and bring your questions. Nibbles provided, and 10% off food and drinks for everyone who comes." }
  ,
  /* Added 28 Nov 2026 on Jason's instruction, from the St Andrew's Church office email "RE: Market Day"
     (Secretary mailbox, 27 Nov 2026 09:53, flyers "Christmas Market2 2026.jpg" and "Carols 2026.jpg"),
     as drafted in the Communications Officer's lookahead ask of the same day. The church has no web page
     for either event, so no url. The church asked for both on EPCG's events calendar. Inside the East
     Perth precincts. The Royal St / Bennett St drainage closure (hub-data.js) runs 7 to 11 am on 5 Dec. */
  { d:"2026-12-05", t:"Christmas Garage Market", type:"community", submitted:true, time:"9 am to 2.30 pm",
    venue:"St Andrew's Church, 182 Bennett St, East Perth",
    note:"Handmade gifts, baked goods, books and a sausage sizzle at St Andrew's Church on Bennett St. Bennett St and Royal St are closed for drainage works until 11 am." }
  ,
  { d:"2026-12-18", t:"Carols by Candlelight", type:"community", submitted:true, time:"6 pm to 9.30 pm",
    venue:"St Andrew's Church, 182 Bennett St, East Perth",
    note:"Carols by candlelight at St Andrew's Church, with a shared-plate dinner. Bring a plate to share." }
  ,
  /* Added 30 Nov 2026 from the November 2026 newsletter (sent 30 Nov, mailchi.mp/b1aafc5c166e). A City of Perth
     event run in collaboration with EPCG, so type epcg. Time is the newsletter's "from 4 pm"; the scraped Visit
     Perth listing (hub-data.js) stays in What's On as well. */
  { d:"2026-12-06", t:"Brass on the Grass", type:"epcg", time:"from 4 pm",
    venue:"Victoria Gardens, Royal St, East Perth",
    note:"Our end-of-year neighbourhood celebration. Christmas favourites from the WA Brass Band, East Perth Community Choir and Highgate Primary School, food trucks, and letters to Santa for the kids. Free and all ages. Come and say hello at the EPCG table.",
    url:"https://www.visitperth.com/events/brass-on-the-grass/" }
  ,
  /* Added 3 Dec 2026 on Jason's instruction, from the State Buildings newsletter "December at State Buildings"
     (3 Dec 2026 10:00), checked against the venue's own pages the same day. Cathedral Square
     is in the CBD, not the East Perth precincts. One entry per Friday so each shows on its day. */
  { d:"2026-12-04", t:"Friday Lunchtime Acoustics: Trent Williams", type:"community", time:"12 to 1.30 pm",
    venue:"Cathedral Square lawn, St Georges Tce and Barrack St, Perth",
    note:"Free live music on the lawn at Cathedral Square, with local Perth musicians playing through Friday lunch.",
    url:"https://statebuildings.com/events/acoustic-sessions-at-cathedral-square" }
  ,
  { d:"2026-12-11", t:"Friday Lunchtime Acoustics: Julius Lutero", type:"community", time:"12 to 1.30 pm",
    venue:"Cathedral Square lawn, St Georges Tce and Barrack St, Perth",
    note:"Free live music on the lawn at Cathedral Square, with local Perth musicians playing through Friday lunch.",
    url:"https://statebuildings.com/events/acoustic-sessions-at-cathedral-square" }
  ,
  { d:"2026-12-18", t:"Friday Lunchtime Acoustics: Julius Lutero", type:"community", time:"12 to 1.30 pm",
    venue:"Cathedral Square lawn, St Georges Tce and Barrack St, Perth",
    note:"Free live music on the lawn at Cathedral Square, the last of the December lunchtime sets.",
    url:"https://statebuildings.com/events/acoustic-sessions-at-cathedral-square" }
  ,
  /* Same source. The venue page gives Wednesdays and Fridays at 4 pm with no end date; the newsletter says
     "throughout December", so d is the last Wednesday of the month. Price is the venue's "From $35". */
  { d:"2026-12-30", t:"State Buildings Summer Heritage Tours", type:"community", time:"Wednesdays and Fridays, 4 to 4.45 pm, through December",
    venue:"Postal Hall, State Buildings, St Georges Tce and Barrack St, Perth",
    note:"A 45-minute tour of the history and hidden details of the 140-year-old State Buildings, led by the concierge team. Meet under the clock in Postal Hall. From $35, booked through the venue.",
    url:"https://statebuildings.com/events/heritage-tours-summer" }
  ,
  /* Added 3 Dec 2026 on Jason's instruction: St George's Cathedral's Christmas run only, read from the cathedral's
     ChurchSuite calendar (perthcathedral.churchsuite.com, the calendar embedded at perthcathedral.org/calendar-2/).
     Services, guided tours and parish events are deliberately left off. The calendar gives no price for these, so
     none is stated. A Goldfields Christmas Carol (4 Dec) is left off because hub-data.js already carries it from Destination Perth.
     CBD, not the East Perth precincts. */
  { d:"2026-12-18", t:"Open Night at the Cathedral", type:"community", time:"6.30 to 9 pm",
    venue:"St George's Cathedral, 38 St Georges Tce, Perth",
    note:"An open evening at St George's Cathedral in the lead-up to Christmas.",
    url:"https://perthcathedral.churchsuite.com/events/oewfzmwd" }
  ,
  { d:"2026-12-19", t:"Family Nativity Service", type:"community", time:"10.30 am to 12 pm",
    venue:"St George's Cathedral, 38 St Georges Tce, Perth",
    note:"A Christmas nativity service for families at St George's Cathedral.",
    url:"https://perthcathedral.churchsuite.com/events/bttbjplz" }
  ,
  { d:"2026-12-20", t:"Lessons and Carols", type:"community", time:"7.30 to 9 pm",
    venue:"St George's Cathedral, 38 St Georges Tce, Perth",
    note:"The cathedral's service of Christmas readings and carols, the first of three evenings (also 23 and 24 December).",
    url:"https://perthcathedral.churchsuite.com/events/pvi1hh0m" }
  ,
  { d:"2026-12-21", t:"Simply Christmas", type:"community", time:"6.30 to 7.30 pm",
    venue:"St George's Cathedral, 38 St Georges Tce, Perth",
    note:"An hour of Christmas at St George's Cathedral.",
    url:"https://perthcathedral.churchsuite.com/events/czlspuum" }
  ,
  { d:"2026-12-23", t:"Lessons and Carols", type:"community", time:"7.30 to 9 pm",
    venue:"St George's Cathedral, 38 St Georges Tce, Perth",
    note:"The cathedral's service of Christmas readings and carols, the second of three evenings.",
    url:"https://perthcathedral.churchsuite.com/events/1hejtipn" }
  ,
  { d:"2026-12-24", t:"Lessons and Carols", type:"community", time:"7.30 to 9 pm",
    venue:"St George's Cathedral, 38 St Georges Tce, Perth",
    note:"The cathedral's Christmas Eve service of readings and carols, the last of three evenings.",
    url:"https://perthcathedral.churchsuite.com/events/qmbqxalg" }
  ,
  /* Added 3 Dec 2026 on Jason's instruction, from the City of Perth Facebook post of 3 Dec 2026 ("Live, work or spend
     time in the CBD?"). Another of the City's team pop-ups; the 1 Nov Wellington Square one is in spotlight.js. No
     public event page was given, so no url. CBD, not the East Perth precincts. */
  { d:"2026-12-10", t:"Meet the City's Teams in Murray Street Mall", type:"community", time:"9 am to 2 pm",
    venue:"iCity Kiosk, Murray Street Mall, Perth",
    note:"A relaxed catch-up with the City of Perth's Community Safety, Safe City Rangers, Waste and Cleaning, and Parks teams. Bring a question, an idea or something you'd like to raise. No formalities." }
  ,
  /* Added 16 Dec 2026 on Jason's instruction ("this event is now live and going ahead"). EPCG's own event, RSVPs
     on the EPCG Wix Events page (published 16 Dec, no cap). City approval SG-2026/96. Weather call-off rules stay
     internal and are never published here (Jason, 16 Dec 2026). */
  { d:"2026-12-27", t:"Chalk the Walk", type:"epcg", time:"9 to 11 am",
    venue:"Recess Garden, next to Do Canto Cafe, Hopscotch Walk (Royal St end), East Perth",
    note:"Our little path between Wittenoom St and Royal St has a new name, Hopscotch Walk, so come and help us fill it with hopscotch grids and chalk drawings. Bring the whole family, we'll bring the chalk. Free, and please RSVP so we know how many to expect.",
    url:"https://www.eastperthcommunity.org.au/event-details/chalk-the-walk" }
  ,
  /* Added 21 Dec 2026 from the December 2026 newsletter ("2027 Fairlanes - save the dates!"). EPCG's concerts,
     supported by the City of Perth. The newsletter gives dates and venue only: no times, no event page yet. */
  { d:"2027-02-12", t:"Fairlanes concert", type:"epcg",
    venue:"Fairlanes Apartments, 181 Adelaide Terrace, East Perth",
    note:"Our well-loved Fairlanes concerts are back for late summer, the first of two sessions in 2027 (the second is Friday 12 March). Supported by the City of Perth." }
  ,
  { d:"2027-03-12", t:"Fairlanes concert", type:"epcg",
    venue:"Fairlanes Apartments, 181 Adelaide Terrace, East Perth",
    note:"The second of our two Fairlanes concerts for 2027, in early autumn. Supported by the City of Perth." }
  ,
  /* Added by EPCG Secretary 2026-12-19 from a venue newsletter: WA Museum, 18 Dec 2026, "Your January itinerary is
     here". Checked against https://visit.museum.wa.gov.au/boolabardip/dinosaurs-uncovered-relaxed-mornings, which
     lists 16 Jan and 22 Apr 2027 (the newsletter named 16 Jan only). */
  { d:"2027-01-16", t:"Dinosaurs Uncovered: Relaxed Mornings", type:"community", time:"8.30 to 11 am",
    venue:"WA Museum Boola Bardip, Perth Cultural Centre, Perth",
    note:"A sensory-friendly morning in the Dinosaurs Uncovered exhibition, with less noise, softer lighting and early quiet access from 8.30 am. For anyone who prefers a calmer visit. Ticketed; book through the museum.",
    url:"https://visit.museum.wa.gov.au/boolabardip/dinosaurs-uncovered-relaxed-mornings" }
  ,
  /* Added by EPCG Secretary 2026-12-19 from a venue newsletter: WA Museum, 18 Dec 2026, "Your January itinerary is
     here". Checked against https://visit.museum.wa.gov.au/boolabardip/dinosaurs-uncovered-relaxed-mornings (second
     of its two dates). */
  { d:"2027-04-22", t:"Dinosaurs Uncovered: Relaxed Mornings", type:"community", time:"8.30 to 11 am",
    venue:"WA Museum Boola Bardip, Perth Cultural Centre, Perth",
    note:"A sensory-friendly morning in the Dinosaurs Uncovered exhibition, with less noise, softer lighting and early quiet access from 8.30 am. For anyone who prefers a calmer visit. Ticketed; book through the museum.",
    url:"https://visit.museum.wa.gov.au/boolabardip/dinosaurs-uncovered-relaxed-mornings" }
  ,
  /* Added by EPCG Secretary 2026-12-27 on the Communications Officer's ask of 26 Dec (ask-20261226-01, bulletin
     lookahead for the week of 28 Dec). The City's own event; not a dates.yaml row. Checked against
     https://www.visitperth.com/events/new-years-eve/ on 27 Dec 2026. Overlaps the scraped Visit Perth listing and
     permit EVI-2026/181 in hub-data.js. */
  { d:"2026-12-31", t:"New Year's Eve in the City", type:"community", time:"5 pm to midnight, fireworks 8.30 pm and midnight",
    venue:"Langley Park, Supreme Court Gardens and Elizabeth Quay, Perth",
    note:"The City's free New Year's Eve. Free rides and amusements in the family fun zone on Langley Park, with fireworks at 8.30 pm and midnight. An alcohol-free community event. Riverside Drive and Barrack Street are closed from 2 pm.",
    url:"https://www.visitperth.com/events/new-years-eve/" }
];
