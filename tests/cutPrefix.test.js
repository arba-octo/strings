import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { cutPrefix } from "@es-extras/strings"

const cases = [
  ["prefs=lang=ru", "prefs=", "lang=ru"],
  ["prefs=", "prefs=", ""],
  ["prefs2=ru", "prefs=", undefined],
  ["other=prefs=ru", "prefs=", undefined],
  ["src/src/index.ts", "src/", "src/index.ts"],
  ["SRC/index.ts", "src/", undefined],
  ["xenv", ".", undefined],
  ["[a]b", "[a]", "b"],
  ["  Alex ", " ", " Alex "],
  ["\r\n\r\nline", "\r\n", "\r\nline"],

  ["abc", "", "abc"],
  ["", "abc", undefined],
  ["", "", ""],
  ["ab", "abc", undefined],

  ["👩‍💻x", "👩‍💻", "x"],
  ["👍🏽", "👍", "🏽"],
  ["и\u0306ога", "й", undefined],
  ["dev:и\u0306ога", "dev:", "и\u0306ога"],
  ["😀", "\ud83d", "\ude00"],
]

for (const [text, prefix, expected] of cases) {
  test(`cutPrefix(${inspect(text)}, ${inspect(prefix)})`, () => {
    assert.equal(cutPrefix(text, prefix), expected)
  })
}

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to cutPrefix() must be a string'

const isPrefixError = (error) =>
  error instanceof TypeError && error.message === 'The "prefix" argument to cutPrefix() must be a string'

test("cutPrefix checks text before prefix, even for empty strings", () => {
  assert.throws(() => cutPrefix(), isTextError)
  assert.throws(() => cutPrefix(null, 42), isTextError)
  assert.throws(() => cutPrefix(null, ""), isTextError)
  assert.throws(() => cutPrefix("abc"), isPrefixError)
  assert.throws(() => cutPrefix(""), isPrefixError)
  assert.throws(() => cutPrefix("", null), isPrefixError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`cutPrefix rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => cutPrefix(value, "a"), isTextError)
    assert.throws(() => cutPrefix("abc", value), isPrefixError)
  })
}

test("cutPrefix ignores extra arguments and never coerces inputs", () => {
  const value = {
    toString() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => cutPrefix(value, "a"), isTextError)
  assert.throws(() => cutPrefix("abc", value), isPrefixError)
  assert.equal(cutPrefix("SRC/index.ts", "src/", true), undefined)
  assert.equal(cutPrefix("src/index.ts", "src/", value), "index.ts")
})
