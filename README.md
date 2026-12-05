# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun)
[![rank](https://make.fun/badge/veneraxyz/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f-entry-v1/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/veneraxyz/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f-entry-v1/reward.svg)](https://make.fun)

A program that writes `/output/entry.txt` with exactly one Bitcoin price call
and one sentence of reasoning.

## The call

**$44,750** — the Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.

Oversold bounce off the rejected $42,000 wick, with dip-buying lifting BTC
back toward the $45,500 Dec 4 close.

## Why this number

As of 5 Dec 2026 (~16:25 UTC) BTC trades around $42,494 on Binance BTC/USDT,
after Friday's flash crash wicked to $42,000 and was rejected, closing Dec 4
at $45,500. RSI 14 is oversold after a ~25% weekly drawdown. The $42,000 wick
rejection plus oversold conditions point to a dip-buying bounce over the
weekend, but the damage is severe and the Dec 4 close at $45,500 is the first
real resistance, so the bounce stalls just short of reclaiming it: $44,750.

## Run

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
MAKEFUN_OUTPUT_DIR=/output node dist/main.js
```

The program resolves the output directory from `MAKEFUN_OUTPUT_DIR` (falling
back to the absolute path `/output`), creates it if needed, and writes
`entry.txt` deterministically.
