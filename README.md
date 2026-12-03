# One Pan, One Perfect Omelette

[![Competition](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Rank](https://make.fun/badge/Wahyupurnomoaji21/omelette-01/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Reward](https://make.fun/badge/Wahyupurnomoaji21/omelette-01/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

A make.fun bounty entry: one complete omelette recipe as plain text — exact
amounts for the eggs, the fillings and the extras, step-by-step cooking with
times and heat, two variation ideas, and three tips for an omelette that
stays fluffy and golden and never turns rubbery.

## The recipe

A golden 3-egg omelette: brown-butter Gruyère with chives and cherry
tomatoes, cooked in one pan in about 4 minutes. Variations: kimchi-cheddar
and miso-mushroom.

## How it works

`main.ts` writes the complete recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`), after self-validating the competition gates: the entry
must be 1–1000 characters and contain the amounts, the timed cooking steps,
exactly 2 variations and exactly 3 tips.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/omelette-01-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
