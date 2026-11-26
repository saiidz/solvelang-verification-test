import assert from "node:assert/strict";
import test from "node:test";

import { add, subtract } from "../src/core/calc.js";

test("add sums two numbers", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1, 1), 0);
});

test("subtract handles negatives", () => { assert.equal(subtract(0, 5), -5); });

test("subtract subtracts two numbers", () => {
  assert.equal(subtract(5, 3), 2);
});
