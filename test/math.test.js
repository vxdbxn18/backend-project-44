import assert from "node:assert/strict";
import test from "node:test";
import { gcd } from "../src/games/gcd.js";
import { isPrime } from "../src/games/prime.js";
import { buildProgression } from "../src/games/progression.js";

test("the smallest prime is 2 and perfect squares are composite", () => {
  for (const n of [0, 1, 4, 9, 25, 49, 100]) assert.equal(isPrime(n), false, String(n));
  for (const n of [2, 3, 5, 97]) assert.equal(isPrime(n), true, String(n));
});

test("gcd handles equal, coprime and divisible numbers in either order", () => {
  for (const [a, b, expected] of [
    [8, 8, 8],
    [14, 15, 1],
    [6, 42, 6],
    [52, 100, 4],
  ]) {
    assert.equal(gcd(a, b), expected);
    assert.equal(gcd(b, a), expected);
  }
});

test("a progression starts at its first term and includes its final term", () => {
  assert.deepEqual(buildProgression(5, 2, 5), [5, 7, 9, 11, 13]);
});
