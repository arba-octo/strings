import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { trimSuffix } from "@es-extras/strings"

const cases = [
  ["types.d.ts", ".d.ts", "types"],
  ["lib.ts.ts", ".ts", "lib.ts"],
  ["lib.ts.bak", ".ts", "lib.ts.bak"],
  ["lib.TS", ".ts", "lib.TS"],
  ["libXts", ".ts", "libXts"],
  ["a[b]", "[b]", "a"],
  ["name  ", " ", "name "],
  ["line\r\n\r\n", "\r\n", "line\r\n"],

  ["lib.ts", "", "lib.ts"],
  [".ts", ".ts", ""],
  ["", ".ts", ""],
  ["", "", ""],
  ["a", "ba", "a"],

  ["x👩‍💻", "👩‍💻", "x"],
  ["👍🏽", "🏽", "👍"],
  ["cafe\u0301", "é", "cafe\u0301"],
  ["cafe\u0301.txt", ".txt", "cafe\u0301"],
  ["😀", "\ude00", "\ud83d"],
]

for (const [text, suffix, expected] of cases) {
  test(`trimSuffix(${inspect(text)}, ${inspect(suffix)})`, () => {
    assert.equal(trimSuffix(text, suffix), expected)
  })
}

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to trimSuffix() must be a string'

const isSuffixError = (error) =>
  error instanceof TypeError && error.message === 'The "suffix" argument to trimSuffix() must be a string'

test("trimSuffix checks text before suffix, even for empty strings", () => {
  assert.throws(() => trimSuffix(), isTextError)
  assert.throws(() => trimSuffix(null, 42), isTextError)
  assert.throws(() => trimSuffix(null, ""), isTextError)
  assert.throws(() => trimSuffix("abc"), isSuffixError)
  assert.throws(() => trimSuffix(""), isSuffixError)
  assert.throws(() => trimSuffix("", null), isSuffixError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`trimSuffix rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => trimSuffix(value, "a"), isTextError)
    assert.throws(() => trimSuffix("abc", value), isSuffixError)
  })
}

test("trimSuffix ignores extra arguments and never coerces inputs", () => {
  const value = {
    toString() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => trimSuffix(value, "a"), isTextError)
  assert.throws(() => trimSuffix("abc", value), isSuffixError)
  assert.equal(trimSuffix("lib.TS", ".ts", true), "lib.TS")
  assert.equal(trimSuffix("lib.ts", ".ts", value), "lib")
})
