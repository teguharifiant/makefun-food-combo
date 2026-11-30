# Defend Your Weirdest Food Combo in One Line

[![make.fun](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![make.fun](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/teguharifiant/makefun-food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![make.fun](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/teguharifiant/makefun-food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

Entry for the [make.fun bounty "Defend Your Weirdest Food Combo in One Line"](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870): a single line, under 200 characters, defending a strange food pairing — crushed dry Indomie eaten raw, seasoning dust and all — on flavor logic, texture and childhood memory.

## The line

> Crushed dry Indomie, seasoning dust and all, is not a snack gone wrong — it's a crunchy, salty, MSG-laced childhood that cooks itself in your mouth, no pot required.

## How it works

`main.ts` holds the line, checks it against the bounty gate (UTF-8 text, 1–199 characters, not only white space, a single line), then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
