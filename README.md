# world-in-one-day-dec4

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/arief114/world-in-one-day-dec4/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/arief114/world-in-one-day-dec4/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

The World in One Day — Friday 4 December 2026. A newspaper front page that
sums up the day's world news in one image, drawn from scratch in HTML/CSS and
rendered to a 1024x1024 PNG (no network, fully deterministic).

31 dated stories across 6 continents, every one verified to have happened or
been first reported on Friday 4 December 2026: Kyiv's Day of Mourning for the
13 killed in the 2–3 Dec strikes, the IRGC's fifth Hormuz mine claim, Kim
Jong Un's train home from his first China state visit, the US November jobs
report due at 13:30 UTC, Italy's nationwide general strike, the Federal Court
ruling that Woolworths ran illusory "Prices Dropped" discounts, England's
record early-December flu admissions (3,834 a day), Sydney's 40°C heatwave,
John Bolton's sentencing, the UN's condemnation of the Darfur aid-house drone
strike, Edmundo González returning from 817 days of exile, Chess Game 9 with
Sindarov leading Gukesh 5–3, and the strongest El Niño on record, plus 18
more.

One hero scene and twelve illustrated scene cards, each drawn in code (not
photographs) with a red stat chip, a region tag, a headline, two lines of
body, a WHY IT MATTERS line, a source and a confidence pill — OFFICIAL,
CONFIRMED, REPORTED, CLAIM, FORECAST or TODAY — on every story. Also: an IN
NUMBERS strip, a UTC timeline, a world map with numbered pins 1–13, a TONIGHT
STILL TO COME box, a HOW SURE legend, and a NOT 4 DECEMBER box that names the
big stories left out because they belong to other days — India's women's
quota vote and the Huang hearing (3 Dec), the Nvidia subpoenas (1 Dec),
Europa Clipper, Nepal 3,915, the Turkey quake, the EU Meta finding and
Carney's 2030 target (3 Dec), Eurozone inflation and Estonia's border
closure (1 Dec), and the Spain vote and Myanmar bus crash (29 Nov). Two
corrections over the current top 3: India passed its quota bill on Thu 3 Dec
and the Nvidia subpoenas were reported Mon 1 Dec — neither is a 4 Dec story.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.png`: 1024x1024, 341,020 bytes (under 1 MiB). Two runs write
the same bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=2r03560m&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
