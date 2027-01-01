import { test } from "node:test";
import assert from "node:assert/strict";

import { validateProjectName } from "../dist/utils.js";

test("accepts valid project names", () => {
  assert.equal(validateProjectName("my-app"), true);
  assert.equal(validateProjectName("my_app"), true);
  assert.equal(validateProjectName("app123"), true);
  assert.equal(validateProjectName("native-stack"), true);
});

test("rejects invalid project names", () => {
  assert.equal(validateProjectName(""), false);
  assert.equal(validateProjectName("MyApp"), false);
  assert.equal(validateProjectName("my app"), false);
  assert.equal(validateProjectName("123app"), false);
  assert.equal(validateProjectName("../app"), false);
  assert.equal(validateProjectName("-app"), false);
});