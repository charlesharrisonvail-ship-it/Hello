# Charles Harrison — portfolio site

A one-page, scroll-driven portfolio for the job search. Built 2026-12-09 with the
Cinematic Portfolio skill (`tools/cinematic-portfolio/`), Ocean palette.

Not published anywhere yet. It is plain HTML: open `index.html` through any local
web server, or put the whole folder on any static host.

    cd portfolio && python3 -m http.server 8000    # then open http://localhost:8000

## What is on it

- Hero: the approved HD portrait (`assets/me.png`, background removed, likeness
  untouched), CH monogram (`assets/logo.svg`), "32 agents recruited and built".
- Story chapters: landscape architecture (2000), resort brokerage in Vail and
  Beaver Creek (2013), Epique Area/Growth Leader with recruiting in Mexico, France
  and Germany (2024), and the AI stack he built (now).
- Case studies with short videos: Harrison Development, AiRE Estate, and the
  Vail ⇄ Beaver Creek concept reel (`assets/work-*.mp4`).
- Contact: 970-904-0600, charlesharrison@epique.me, harrisondev.org,
  learn.aireestate.com, charlesharrison.epiquerealty.com.

Every fact comes from his résumé (`Charles_Harrison_Padspin_Resume.pdf` in Google
Drive). Change a fact there first, then here.

## Editing

All copy, CSS and script live in `index.html`. Search for the line you want and
change it. Keep the job-materials rules: no Southern sayings, no invented numbers,
the portrait stays as he chose it.

## Licence note

The page's structure and scroll engine come from janmux/cinematic-portfolio-skill,
which carries no licence. The skill exists to produce sites like this one for its
users, but do not copy its template files into this repo.
