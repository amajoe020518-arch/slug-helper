const test = require("node:test");
const assert = require("node:assert");
const { slugify } = require("./slugify");

test("turns a title into a slug", () => {
  assert.strictEqual(slugify("Hello World!"), "hello-world");
});

test("trims extra dashes", () => {
  assert.strictEqual(slugify(" --Node.js Tips-- "), "node-js-tips);
});
