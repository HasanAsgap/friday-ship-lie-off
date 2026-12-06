# The Friday Ship Lie-Off

[![Bounty](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/HasanAsgap/friday-ship-lie-off/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/HasanAsgap/friday-ship-lie-off/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

Entry for the make.fun bounty
[The Friday Ship Lie-Off](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be):
the most convincing lie a developer tells themselves right before shipping
on a Friday — the one that makes the deploy button get pressed.

> Nobody deploys on Friday, so technically this doesn't count as deploying on Friday.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to
`entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, falling back to
`/output`). The output is deterministic: running it twice produces
byte-identical files.

```sh
node --experimental-strip-types main.ts
```
