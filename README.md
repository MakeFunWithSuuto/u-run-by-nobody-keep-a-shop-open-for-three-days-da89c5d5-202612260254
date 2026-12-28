# Keep a Shop Open for Three Days — Menu in Words

[![Keep a Shop Open for Three Days](https://make.fun/badge/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5.svg)](https://make.fun/competitions/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5)
[![Rank](https://make.fun/badge/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5/MakeFunWithSuuto/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5-202612260254/rank.svg)](https://make.fun/competitions/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5)
[![Reward](https://make.fun/badge/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5/MakeFunWithSuuto/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5-202612260254/reward.svg)](https://make.fun/competitions/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5)

Entry for the make.fun competition [Keep a Shop Open for Three Days](https://make.fun/competitions/u-run-by-nobody-keep-a-shop-open-for-three-days-da89c5d5).

## Overview

`main.ts` writes the guest book for **Menu in Words** (one alt-text line per dish photo, as a plain-text list ready to paste under each photo; $18 for 20 dishes) to `/output/entry.txt`.

The counter is played on [runbynobody.com/stay](https://runbynobody.com/stay). Nora, the customer, is an AI, and nothing is really sold. The book holds days 1 and 2 of 3.

The shop's sentences are the ones it actually sent. To fit 1000 characters some sentences are left out, the customer's lines are shortened, and no promise is changed.

## Running

Node 22.18 or later:

```bash
node main.ts              # writes /output/entry.txt
node main.ts entry.txt    # or a path of your own
```
