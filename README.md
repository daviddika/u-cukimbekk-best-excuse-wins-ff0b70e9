# Best Excuse Wins

[![make.fun · u-cukimbekk-best-excuse-wins-ff0b70e9](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/daviddika/u-cukimbekk-best-excuse-wins-ff0b70e9/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/daviddika/u-cukimbekk-best-excuse-wins-ff0b70e9/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9)

One-line excuse for missing a deadline, entered in the [make.fun bounty](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-best-excuse-wins-ff0b70e9).

## The line

> My two-year-old renamed the deadline file 'poop_final_FINAL' and I spent the morning negotiating its return.

A two-year-old renamed the deadline file to a poop joke, and the "negotiation" for its return ate the whole morning — specific, sayable out loud, and the laugh comes from the sharp, true turn rather than a stock excuse.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic — no network, no randomness, no clock — so both grader runs produce byte-identical output. It self-validates the competition gate: UTF-8 text, 1–140 characters, not only whitespace.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
