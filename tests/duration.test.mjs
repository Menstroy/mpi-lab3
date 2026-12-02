import assert from "node:assert/strict";
import test from "node:test";

import { toSeconds } from "../web/duration.mjs";

test("zero duration", () => assert.equal(toSeconds("00:00:00"), 0));
test("mixed units", () => assert.equal(toSeconds("02:15:30"), 8130));
test("duration above one day", () => assert.equal(toSeconds("25:00:00"), 90000));
test("minute below 60", () => assert.throws(() => toSeconds("02:60:00"), RangeError));
test("second below 60", () => assert.throws(() => toSeconds("02:15:60"), RangeError));
test("all three fields are required", () => assert.throws(() => toSeconds("02:15"), RangeError));
test("trailing newline is rejected", () => assert.throws(() => toSeconds("02:15:30\n"), RangeError));

test("maximum supported duration", () => assert.equal(toSeconds("99:59:59"), 359999));
