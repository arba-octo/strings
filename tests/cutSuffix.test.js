import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { cutSuffix } from "@es-extras/strings"

const cases = [
  ["tags[]", "[]", "tags"],
  ["[]", "[]", ""],
  ["tags", "[]", undefined],
  ["tags[][]", "[]", "tags[]"],
  ["types.d.ts", ".d.ts", "types"],
  ["file.ts.bak", ".ts", undefined],
  ["file.TS", ".ts", undefined],
  ["fileXts", ".ts", undefined],
  [" Alex  ", " ", " Alex "],
  ["line\r\n\r\n", "\r\n", "line\r\n"],

  ["file.ts", "", "file.ts"],
  ["", ".ts", undefined],
  ["", "", ""],
  ["ts", ".ts", undefined],

  ["x👩‍💻", "👩‍💻", "x"],
  ["👍🏽", "🏽", "👍"],
  ["cafe\u0301", "é", undefined],
  ["cafe\u0301.txt", ".txt", "cafe\u0301"],
  ["😀", "\ude00", "\ud83d"],
]

for (const [text, suffix, expected] of cases) {
  test(`cutSuffix(${inspect(text)}, ${inspect(suffix)})`, () => {
    assert.equal(cutSuffix(text, suffix), expected)
  })
}

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to cutSuffix() must be a string'

const isSuffixError = (error) =>
  error instanceof TypeError && error.message === 'The "suffix" argument to cutSuffix() must be a string'

test("cutSuffix checks text before suffix, even for empty strings", () => {
  assert.throws(() => cutSuffix(), isTextError)
  assert.throws(() => cutSuffix(null, 42), isTextError)
  assert.throws(() => cutSuffix(null, ""), isTextError)
  assert.throws(() => cutSuffix("abc"), isSuffixError)
  assert.throws(() => cutSuffix(""), isSuffixError)
  assert.throws(() => cutSuffix("", null), isSuffixError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`cutSuffix rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => cutSuffix(value, "a"), isTextError)
    assert.throws(() => cutSuffix("abc", value), isSuffixError)
  })
}

test("cutSuffix ignores extra arguments and never coerces inputs", () => {
  const value = {
    toString() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => cutSuffix(value, "a"), isTextError)
  assert.throws(() => cutSuffix("abc", value), isSuffixError)
  assert.equal(cutSuffix("file.TS", ".ts", true), undefined)
  assert.equal(cutSuffix("file.ts", ".ts", value), "file")
})
