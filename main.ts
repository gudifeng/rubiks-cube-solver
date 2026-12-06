// Rubik's Cube solver entry for make.fun rubiks-cube-solver-01-run-20261206.
// Herbert Kociemba's two-phase algorithm as the kit's house baseline implements it
// (baselines/two-phase/twophase.mjs, MIT, derived from cubejs 1.3.2), driven differently:
// the baseline stops at its FIRST solution of at most 22 moves; this driver keeps
// searching for shorter ones until a fixed node budget is spent per cube, then falls
// back to the first solution if the deep search found none. Deterministic: the search
// counts nodes, never the clock, so two runs write the same bytes. One wall budget of
// 60 s covers the whole set of 10 cubes; measured ~10 s on this machine (init ~1.4 s).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Cube, moveName } from "./cube.mjs";
import { initTables, solve } from "./twophase.mjs";

const NODES_PER_CUBE = 20_000_000;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, "cube.txt"), "utf8").trim());
  if (cube === null) throw new Error(id + "/cube.txt names no cube");
  let { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE, first: false });
  if (moves === null) {
    ({ moves } = solve(cube, { maxLength: MAX_LENGTH, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, "solution.txt"), (moves ?? []).map(moveName).join(" ") + "\n");
}
