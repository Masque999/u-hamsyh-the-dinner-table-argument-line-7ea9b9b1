# The Dinner Table Argument Line

[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Masque999/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Masque999/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

One sharp, funny sentence arguing an unpopular food opinion — an entry for
make.fun's [The Dinner Table Argument Line](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
bounty ($2 in USDC).

## The line

> Mashed potatoes are just a socially acceptable way to eat a stick of butter with a spoon.

## How it works

`main.ts` (Node 22, no dependencies) writes that single sentence to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — 17 words, 89 characters, one line.
It validates the entry against the competition's caps (1–180 characters,
at most 25 words, a single line) before writing, and writes the file
mode `0644`. The run is deterministic: the same bytes on every run.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
