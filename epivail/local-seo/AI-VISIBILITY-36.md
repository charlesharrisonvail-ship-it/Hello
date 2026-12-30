# The 36 places AI looks, scored for Charles's three businesses

Checked 2026-12-29. The list is from NP Digital's chart, "36 Places AI Looks For
You Before Recommending A Business" (Neil Patel, Dec 2026). The chart gives no
weights or method, so the order below leans on outside studies, listed at the end.

This is an internal worksheet. The three brands stay separate in public: each has
its own name, voice and signature. AiRE Estate never names Charles, Epique or EpiVail.

**Nobody can promise the top spot.** These steps make each business easy to find,
verify and recommend. The gain comes from doing the few that matter.

## Where things stand

| Finding | Business | Fix |
|---|---|---|
| Google Maps shows the profile as "Epique Realty Vail/Beaver Creek - Colorado Mountain Collective". That is close to the banned name, and it carries place names Google does not allow in a business name | EpiVail | Charles renames it in Google |
| The home page tells search engines its social profiles are facebook.com, linkedin.com and instagram.com, the bare front pages, not his | EpiVail | **Done 2026-12-30**, live: Facebook, LinkedIn and the Avon address |
| The site's `llms.txt` (the guide for AI) lists dead addresses: `/sellers`, `/featured-listings` and `/join-epique` return 404 | EpiVail | **Partly done 2026-12-30.** Regenerating removed the dead links but also the Vail wording and contact details, and added system pages (`/test`, `/unfind`, about 120 compliance pages). Do not regenerate again. Replace it with `epique-site-llms.txt` (in this folder); the Lofty tools here cannot upload it |
| Bing Webmaster Tools connection has expired and was never verified | EpiVail | Charles reconnects it in Lofty |
| Home page headline speaks to agents ("The brokerage model that finally works for you"), so AI has little reason to name him for home buyers or sellers | EpiVail | One buyer and seller page per town: `/local:service-page` |
| harrisondev.org is missing the fuller business facts, services, towns and FAQ markup already written in `main` | HD | See "Before publishing HD" |
| harrisondev.org sends its sitemap labeled as a download, not XML | HD | Fixed in the repo; live at the next publish |
| Web searches by name did not bring up EpiVail, Harrison Development or AiRE Estate Academy. (One search tool; not a Google rank check) | All | The steps below |
| Look-alike names: Marc Harrison, a Vail agent; "AIRE AI for Real Estate Agents", a paid Skool group | EpiVail, AiRE | Use the full name everywhere, spelled the same |

## Do these first

1. **Google Business Profile** (EpiVail): correct the name, then photos, services
   and hours. `/local:gbp-build`
2. **Google reviews** (EpiVail): ask every past client the same way, happy or not.
   No picking, no rewards. `/local:reviews`
3. **Bing Places** (EpiVail): import straight from the Google profile. Free
4. **Apple Business Connect** (EpiVail): free
5. **Yelp** (EpiVail): claim the free page, decline the ads. Yelp asks businesses
   not to request reviews, so just link to it
6. **Town pages** (EpiVail): Vail, Beaver Creek, Avon, Edwards, Eagle, Gypsum
7. **Zillow, Realtor.com, Homes.com**: not on the chart, but these agent
   directories came up in the search for Vail agents. Same name, phone and address

Use one format everywhere for EpiVail: chosen name / 30 Benchmark Rd, Avon, CO 81620 /
970-904-0600 / https://charlesharrison.epiquerealty.com/

## All 36

Yes = have it. Fix = have it, needs work. Do = worth making. Check = not confirmed.
Later = only once there is something to show. Skip = wrong kind of business, or paid.

| # | Place | EpiVail | Harrison Development | AiRE Estate |
|---|---|---|---|---|
| | **Your website** | | | |
| 1 | Website | Fix | Fix | Yes |
| | **Maps and local** | | | |
| 2 | Google Business Profile | Fix | Later (a) | Skip (online only) |
| 3 | Google Maps | Fix (follows 2) | Later (a) | Skip |
| 4 | Apple Maps | Check | Later (a) | Skip |
| 5 | Bing Places | Check | Later (a) | Skip |
| 6 | Angi | Skip (home repair) | Skip | Skip |
| 7 | Thumbtack | Skip (paid leads) | Skip | Skip |
| | **Reviews** | | | |
| 8 | Google Reviews | Fix (5.0; ask for more) | Later (a) | Skip |
| 9 | Yelp | Check | Skip | Skip |
| 10 | Trustpilot | Skip | Skip | Do (free page) |
| 11 | Tripadvisor | Skip (travel) | Skip | Skip |
| 12 | BBB | Later (free listing only) | Later | Later |
| 13 | G2 | Skip (software) | Skip | Skip |
| 14 | Capterra | Skip (software) | Skip | Skip |
| 15 | Clutch | Skip (agencies) | Later | Skip |
| | **Social** | | | |
| 16 | Facebook (profile) | Yes | Skip | Skip |
| 17 | Facebook page | Check | Later | Yes |
| 18 | YouTube channel | Yes (@epivail) | Later | Do |
| 19 | LinkedIn company page | Check | Do | Do |
| 20 | Instagram | Yes (vailcollective; name is off-brand) | Later | Later |
| | **Transcripts** | | | |
| 21 | YouTube transcripts | Do (true captions on every video) | Do | Do |
| 22 | Podcasts you guest on | Do | Do | Later |
| 23 | Your own podcast | Skip | Skip | Skip |
| | **Communities** | | | |
| 24 | Reddit | Do (helpful answers, no pitching) | Skip | Yes (r/AiREEstate) |
| 25 | Quora | Later | Skip | Later |
| 26 | Nextdoor | Check | Skip | Skip |
| 27 | Industry forums | Later | Later | Do |
| 28 | Stack Exchange | Skip | Skip | Skip |
| 29 | Product Hunt | Skip | Skip | Later |
| | **Press** | | | |
| 30 | News articles | Do (Vail Daily, market comment) | Do (a project story) | Later |
| 31 | Trade publications | Later | Do | Do |
| 32 | "Best in your city" lists | Do (free ones only) | Skip | Skip |
| 33 | Wikipedia | Skip (b) | Skip (b) | Skip (b) |
| | **Company data** | | | |
| 34 | Crunchbase | Skip | Do (free page) | Do (free page) |
| 35 | Indeed | Skip (for employers) | Skip | Skip |
| 36 | Glassdoor | Skip (for employers) | Skip | Skip |

(a) HD shares EpiVail's phone number and Charles himself. A second Google profile that
looks like the same business can be flagged as a duplicate and could hurt the 5.0
profile. Wait until HD has its own number and real-world presence.
(b) Wikipedia removes self-written business pages.

No paid press, badge or listing services. Every item marked Do has a free route.

## Applied 2026-12-30: EpiVail home page schema

Page id 11393268. Only the `sameAs` and the missing street address change; both
values already appear on the site's own About page.

```json
{"@context":"https://schema.org","@type":"RealEstateAgent",
"@id":"https://charlesharrison.epiquerealty.com/#realestateagent",
"name":"Charles Harrison | Epique Realty",
"url":"https://charlesharrison.epiquerealty.com/",
"telephone":"+1-970-904-0600","email":"charlesharrison@epique.me",
"description":"Charles Harrison is a Vail Valley real estate professional with Epique Realty, serving buyers and sellers of luxury, resort, second-home, and mountain properties in Vail, Beaver Creek, Avon, Edwards, Minturn, and Eagle County, Colorado.",
"address":{"@type":"PostalAddress","streetAddress":"30 Benchmark Rd","addressLocality":"Avon","addressRegion":"CO","postalCode":"81620","addressCountry":"US"},
"areaServed":[{"@type":"City","name":"Vail"},{"@type":"City","name":"Avon"},{"@type":"City","name":"Edwards"},{"@type":"City","name":"Minturn"},{"@type":"AdministrativeArea","name":"Eagle County, Colorado"}],
"parentOrganization":{"@type":"RealEstateAgent","name":"Epique Realty","url":"https://www.epiquerealty.com/"},
"sameAs":["https://www.facebook.com/CharlesHarrisonVail","https://www.linkedin.com/in/charlesharrisonvail/"]}
```

## Before publishing HD

Checked 2026-12-30: the live homepage is an early-December copy with the Army veteran
line added on 2026-12-28, so it took the newer page (photoreal film, Cargo Ridge, Dx
City menu, fuller search markup) offline. The veteran line is now added to the newer
page on branch `claude/dazzling-noether-6m0b79`, ready to merge to `main` and publish on
Charles's "publish".

## How we will know it works

Once a month, ask ChatGPT, Gemini and Google the same five questions and note who
gets named: "best real estate agent in Vail", "who can sell my Avon condo", "who
markets new developments in the Colorado mountains", "AI course for real estate
agents", and "Charles Harrison Vail real estate".

## Sources for the order

- BrightLocal: Google Business Profile is the main source for Google's own AI
  answers; Yelp shows up more in ChatGPT. https://www.brightlocal.com/resources/ai-directory-sources/
- Search Engine Land: Gemini mostly cites business websites; ChatGPT leans more on
  Reddit and directories. https://searchengineland.com/business-websites-gemini-citations-local-ai-search-study-485506
- Yext: four AI engines agreed on the top local business in only 4 percent of tests;
  claimed, complete profiles were picked more. https://www.yext.com/research/articles/four-ais-four-different-answers
- Google's naming rules: https://support.google.com/business/answer/3038177

Several of these firms sell local search tools, and the studies show patterns, not proof.
I read them as search summaries, not in full.
