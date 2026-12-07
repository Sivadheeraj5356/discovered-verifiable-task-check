import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkTasks } from "../check.mjs";

const good = readFileSync(new URL("../fixtures/good.jsonl", import.meta.url), "utf8").trim().split("\n");

test("well-formed task specs pass", () => {
  assert.deepEqual(checkTasks(good), []);
});

test("duplicate id is flagged", () => {
  assert.ok(checkTasks([good[0], good[0]]).some((e) => e.includes("duplicate id")));
});

test("short statement is flagged", () => {
  const r = JSON.parse(good[0]);
  r.statement = "make a better material";
  assert.ok(checkTasks([JSON.stringify(r)]).some((e) => e.includes("too short")));
});

test("unknown difficulty is flagged", () => {
  const r = JSON.parse(good[0]);
  r.difficulty = "impossible";
  assert.ok(checkTasks([JSON.stringify(r)]).some((e) => e.includes("difficulty")));
});

test("missing objective pass rule is flagged", () => {
  const r = JSON.parse(good[0]);
  delete r.pass_rule;
  assert.ok(checkTasks([JSON.stringify(r)]).some((e) => e.includes("pass_rule")));
});

test("missing reference result is flagged", () => {
  const r = JSON.parse(good[0]);
  delete r.reference_result;
  assert.ok(checkTasks([JSON.stringify(r)]).some((e) => e.includes("reference_result")));
});

test("out-of-range tolerance is flagged", () => {
  const r = JSON.parse(good[1]);
  r.tolerance = 1.5;
  assert.ok(checkTasks([JSON.stringify(r)]).some((e) => e.includes("tolerance")));
});

test("grand-challenge task without tolerance is flagged", () => {
  const r = JSON.parse(good[1]);
  delete r.tolerance;
  assert.ok(checkTasks([JSON.stringify(r)]).some((e) => e.includes("grand-challenge")));
});

test("non-string units are flagged", () => {
  const r = JSON.parse(good[0]);
  r.units = 42;
  assert.ok(checkTasks([JSON.stringify(r)]).some((e) => e.includes("units")));
});

test("invalid JSON line is flagged", () => {
  assert.ok(checkTasks(["{broken"]).some((e) => e.includes("not valid JSON")));
});
