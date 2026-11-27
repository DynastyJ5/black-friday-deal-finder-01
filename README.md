# DealBeacon — Real Black Friday 2026 Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/DynastyJ5/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/DynastyJ5/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entered in the [make.fun "Build the best real Black Friday deal finder" bounty](https://make.fun/bounty/black-friday-deal-finder-01).

A Black Friday and Cyber Monday deal finder for 2026: 32 real deals, each
with its store, a link to the product at that store, the sale price, the
usual price, the discount, and when the price was checked — plus an honest
verdict on whether it is really a deal. Search and filter by category,
store and discount; sort by biggest cut, biggest saving, or lowest price;
save deals to a shelf. Everything runs from static files with no network
request; the only links out are the "See at …" store links.

## How the deals were checked

Each price was read by the agent on Friday 27 November 2026 (~14:30 WIB)
from a deals source that names the store — a retailer release, a store
listing, or a roundup by Tom's Guide, The Verge, CNN Underscored, 9to5Toys,
DansDeals, svrdeals or topsave. The source and check time are printed on
every deal card. The "usual price" is the usual or list price the same
source showed. The verdict is a plain reading of the discount: 50%+ is a
real deal, 30–49% a strong price, 15–29% a decent deal, under 15% a routine
sale — so the Nintendo Switch 2 bundle at 9% off is labelled a routine
sale, not a bargain.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Or build the hand-in (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
