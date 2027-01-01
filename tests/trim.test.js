import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { trim } from "@es-extras/strings"

const cases = [
  ["///products/123//", "/", "products/123"],
  ["//docs", "/", "docs"],
  ["docs//", "/", "docs"],
  ["-_a-b__-", "__-", "a-b"],
  ["\r\n  title\n", "\r\n", "  title"],
  [" \tname\t ", " ", "\tname\t"],
  ["xXLx", "x", "XL"],
  [".*a+b*.", ".*", "a+b"],

  ["", "/", ""],
  ["  abc  ", "", "  abc  "],
  ["", "", ""],
  ["///", "/", ""],
  ["abca", "cba", ""],
  ["a/b", "/", "a/b"],

  ["\u007fx\u007f", "-\u007f", "x"],
  ["-😀_", "-_", "😀"],
  ["\u0080x\u0080", "-\u0080", "x"],
  ["éxe\u0301", "é", "xe\u0301"],
  ["😁x😀", "😀", "😁x"],
  ["😀😀", "😀", ""],
  ["👍🏽", "👍", "🏽"],
  ["😀", "\ud83d", "😀"],
  ["😀", "\ude00", "😀"],
  ["\ud83dx\ude00", "😀", "\ud83dx\ude00"],
  ["\ud83dx\ud83d", "\ud83d", "x"],
  ["\ude00x\ude00", "\ude00", "x"],
]

for (const [text, chars, expected] of cases) {
  test(`trim(${inspect(text)}, ${inspect(chars)})`, () => {
    assert.equal(trim(text, chars), expected)
  })
}

test("trim keeps character sets independent across calls", () => {
  assert.equal(trim("-x-", "-_"), "x")
  assert.equal(trim("-x-", "._"), "-x-")
  assert.equal(trim("-😀x😀-", "-😀"), "x")
  assert.equal(trim("-x-", "._"), "-x-")
})

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to trim() must be a string'

const isCharsError = (error) =>
  error instanceof TypeError && error.message === 'The "chars" argument to trim() must be a string'

test("trim checks text before chars, even for empty strings", () => {
  assert.throws(() => trim(), isTextError)
  assert.throws(() => trim(null, 42), isTextError)
  assert.throws(() => trim(null, ""), isTextError)
  assert.throws(() => trim("abc"), isCharsError)
  assert.throws(() => trim(""), isCharsError)
  assert.throws(() => trim("", null), isCharsError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`trim rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => trim(value, "a"), isTextError)
    assert.throws(() => trim("abc", value), isCharsError)
  })
}

test("trim ignores extra arguments and never coerces inputs", () => {
  const value = {
    toString() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => trim(value, "a"), isTextError)
  assert.throws(() => trim("abc", value), isCharsError)
  assert.equal(trim("A", "a", true), "A")
  assert.equal(trim("/docs/", "/", value), "docs")
})
