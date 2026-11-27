# DealHound — Black Friday 2026 deal finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/dyn92/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/dyn92/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with 32 real deals, each checked
on Black Friday itself (27 November 2026) at Amazon, Best Buy, Walmart and
Target. Every deal shows its product, store, sale price, usual price,
discount, a link to the store, when the price was checked and where it was
read — plus an honest verdict: **New low**, **Strong price** or **Good price**,
with the evidence for the call.

## What it does

- Search across all deals, filter by category, store, minimum discount and
  verdict, and sort by best deal, biggest % off, biggest $ saving or price.
- A "Best of the board" strip with the five deals we would buy first.
- A page for every deal with the full facts and the same deal at another
  store where the board tracks it.
- Works on desktop and phone, with no network requests: the site is static
  files under `app/`, and the deals live in `app/deals.js`.

## Run it

```sh
node main.ts            # writes app/, screenshots/ and dossier.json to /output
```

Serve `app/` with any static server and open `index.html`.

## How the deals were checked

Each price was read on 27 November 2026 from the store's own Black Friday
announcement or a deals source that names the store and the price. The source
is named on every card. Prices move fast on Black Friday — the store's page
is the final word.
