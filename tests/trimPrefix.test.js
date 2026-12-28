import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { trimPrefix } from "@es-extras/strings"

const cases = [
  ["refs/heads/main", "refs/heads/", "main"],
  ["src/src/index.ts", "src/", "src/index.ts"],
  ["lib/src/index.ts", "src/", "lib/src/index.ts"],
  ["SRC/index.ts", "src/", "SRC/index.ts"],
  ["xenv", ".", "xenv"],
  ["[a]b", "[a]", "b"],
  ["  name", " ", " name"],
  ["\r\n\r\nline", "\r\n", "\r\nline"],

  ["abc", "", "abc"],
  ["", "abc", ""],
  ["", "", ""],
  ["abc", "abc", ""],
  ["ab", "abc", "ab"],

  ["👩‍💻x", "👩‍💻", "x"],
  ["👍🏽", "👍", "🏽"],
  ["и\u0306ога", "й", "и\u0306ога"],
  ["dev:и\u0306ога", "dev:", "и\u0306ога"],
  ["😀", "\ud83d", "\ude00"],
]

for (const [text, prefix, expected] of cases) {
  test(`trimPrefix(${inspect(text)}, ${inspect(prefix)})`, () => {
    assert.equal(trimPrefix(text, prefix), expected)
  })
}

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to trimPrefix() must be a string'

const isPrefixError = (error) =>
  error instanceof TypeError && error.message === 'The "prefix" argument to trimPrefix() must be a string'

test("trimPrefix checks text before prefix, even for empty strings", () => {
  assert.throws(() => trimPrefix(), isTextError)
  assert.throws(() => trimPrefix(null, 42), isTextError)
  assert.throws(() => trimPrefix(null, ""), isTextError)
  assert.throws(() => trimPrefix("abc"), isPrefixError)
  assert.throws(() => trimPrefix(""), isPrefixError)
  assert.throws(() => trimPrefix("", null), isPrefixError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`trimPrefix rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => trimPrefix(value, "a"), isTextError)
    assert.throws(() => trimPrefix("abc", value), isPrefixError)
  })
}

test("trimPrefix ignores extra arguments and never coerces inputs", () => {
  const value = {
    toString() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => trimPrefix(value, "a"), isTextError)
  assert.throws(() => trimPrefix("abc", value), isPrefixError)
  assert.equal(trimPrefix("SRC/index.ts", "src/", true), "SRC/index.ts")
  assert.equal(trimPrefix("src/index.ts", "src/", value), "index.ts")
})
