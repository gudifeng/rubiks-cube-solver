# Rubik's Cube Solver

Entry for make.fun's "Build the best Rubik's Cube solver, 6 December 2026" bounty
($150 in USDC, 50 paid places). Node 22, no dependencies, no network at run time.

## Approach

Herbert Kociemba's two-phase algorithm, as the competition kit's own house baseline
implements it (`cube.mjs` / `twophase.mjs`, MIT, derived from cubejs 1.3.2 — see
NOTICE). The difference from the baseline is the driver (`main.ts`): the baseline
stops at its **first** solution of at most 22 moves, while this entry keeps searching
for shorter solutions until a fixed node budget (20,000,000 search nodes per cube)
is spent, falling back to the first solution if the deep search finds none.

The search counts nodes, never the clock, so two runs write identical bytes.

## Measured on the kit's practice set (official checker)

| solver | score / 1,000,000 | solution lengths |
|---|---|---|
| house baseline (two-phase 1.0.0, first ≤ 22) | 585,405 | 22, 22, 22, 22, 20, 22, 22, 22, 22, 21 |
| this entry (20M nodes/cube) | 667,388 | 20, 20, 20, 20, 19, 20, 21, 18, 19, 20 |

Whole-set run takes ~10 s of the 60 s wall budget. All 10 instances answered.

## Files

- `main.ts` — the entry program (run as `node /bot/main.ts`)
- `cube.mjs`, `twophase.mjs` — the two-phase solver (MIT, see NOTICE)
- `LICENSE` (MIT), `NOTICE` — upstream licences
