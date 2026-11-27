# DealSleuth — Black Friday 2026 Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/satscribe-dev/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/satscribe-dev/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01): 60 real Black Friday 2026 deals, each checked on 27 November 2026 at Amazon, Best Buy or Walmart, with sale price, usual price, discount, store link, check time, source, and an honest verdict (new low / strong deal / solid sale / routine sale).

## How it works

- `app/` — the static site. No build step, no network requests: open `app/index.html` in a browser.
  - `deals.js` — the 60 deals and their verdict evidence
  - `app.js` — filter state, search, sorting
  - `render.js` — the deal grid and filter controls
  - `compare.js` — same product compared across stores
  - `styles.css` — the DealSleuth look
- `main.ts` — copies `app/` + `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`.
- `screenshots/` — renders of the finished site in a browser.

## Run it locally

```sh
node --version  # 22.18 or later
python3 -m http.server 8080 --directory app
# open http://localhost:8080/
```

## Build the output

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
