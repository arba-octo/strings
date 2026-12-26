import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { count } from "@es-extras/strings"

const cases = [
  ["abc", "abc", 1],
  ["abc", "x", 0],
  ["a", "ab", 0],
  ["", "x", 0],
  ["ab:ab:ab", "ab", 3],
  ["aaaa", "aa", 2],
  ["banana", "ana", 1],
  ["Кот кот КОТ", "кот", 1],
  ["a.b.c", ".", 2],
  ["a b c", " ", 2],
  ["а😀б😀в", "😀", 2],
  ["e\u0301", "é", 0],

  ["", "", 1],
  ["abc", "", 4],
  ["😀", "", 3],
  ["👩‍💻", "", 6],
  ["e\u0301", "", 3],
]

for (const [text, substring, expected] of cases) {
  test(`count(${inspect(text)}, ${inspect(substring)})`, () => {
    assert.equal(count(text, substring), expected)
  })
}

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to count() must be a string'

const isSubstringError = (error) =>
  error instanceof TypeError && error.message === 'The "substring" argument to count() must be a string'

test("count checks text before substring, even for empty strings", () => {
  assert.throws(() => count(), isTextError)
  assert.throws(() => count(null, 42), isTextError)
  assert.throws(() => count(null, ""), isTextError)
  assert.throws(() => count("abc"), isSubstringError)
  assert.throws(() => count(""), isSubstringError)
  assert.throws(() => count("", null), isSubstringError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`count rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => count(value, "a"), isTextError)
    assert.throws(() => count("abc", value), isSubstringError)
  })
}

test("count ignores extra arguments and never coerces inputs", () => {
  const value = {
    [Symbol.toPrimitive]() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => count(value, "a"), isTextError)
  assert.throws(() => count("abc", value), isSubstringError)
  assert.equal(count("Aaa", "a", true), 2)
  assert.equal(count("abc", "", value), 4)
})
