import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { cut, splitN } from "@es-extras/strings"

const cases = [
  ["a:b:c:d", ":", 3, ["a", "b", "c:d"]],
  ["a:b", ":", 0, []],
  ["a:b", ":", -0, []],
  ["a:b", ":", 1, ["a:b"]],
  ["a:b", ":", 8, ["a", "b"]],
  ["abc", ":", 2, ["abc"]],
  [":a::b:", ":", -2, ["", "a", "", "b", ""]],
  ["a:", ":", 2, ["a", ""]],
  ["a::::b::", "::", 3, ["a", "", "b::"]],
  ["aaa", "aa", 2, ["", "a"]],
  ["ababa", "aba", -1, ["", "ba"]],
  ["a.b.c", ".", 2, ["a", "b.c"]],
  ["aXbxc", "x", 2, ["aXb", "c"]],
  ["a b", " ", 2, ["a", "b"]],
  ["", ":", 1, [""]],
  ["", ":", -1, [""]],
  ["a:b", ":", 2 ** 32, ["a", "b"]],
  ["a:b", ":", Number.MAX_SAFE_INTEGER, ["a", "b"]],
  ["a:b", ":", Number.MIN_SAFE_INTEGER, ["a", "b"]],

  ["", "", 0, []],
  ["", "", 1, []],
  ["", "", 2, []],
  ["", "", -1, []],
  ["abc", "", 0, []],
  ["abc", "", 1, ["abc"]],
  ["abcd", "", 3, ["a", "b", "cd"]],
  ["abc", "", 3, ["a", "b", "c"]],
  ["abc", "", 4, ["a", "b", "c"]],
  ["👩‍💻abc", "", 2, ["👩‍💻", "abc"]],
  ["👩‍💻", "", 2, ["👩‍💻"]],
  ["e\u0301x", "", -1, ["e\u0301", "x"]],
  ["🇺🇳a\r\nb", "", 3, ["🇺🇳", "a", "\r\nb"]],
  ["a\r\nb", "", -2, ["a", "\r\n", "b"]],
  ["\ud800x", "", 2, ["\ud800", "x"]],
]

for (const [text, separator, maxParts, expected] of cases) {
  test(`splitN(${inspect(text)}, ${inspect(separator)}, ${inspect(maxParts)})`, () => {
    const parts = splitN(text, separator, maxParts)

    assert.deepEqual(parts, expected)

    if (maxParts !== 0) {
      assert.equal(parts.join(separator), text)
    }

    if (maxParts > 0) {
      assert.ok(parts.length <= maxParts)
    }

    if (maxParts === 2 && separator !== "") {
      assert.deepEqual(parts, cut(text, separator))
    }
  })
}

test("splitN returns a new mutable array even when the result is empty", () => {
  for (const args of [["a:b", ":", 2], ["a:b", ":", 0], ["", "", 1]]) {
    const first = splitN(...args)
    const second = splitN(...args)

    assert.notEqual(first, second)
    first.push("extra")
    assert.equal(first.length, second.length + 1)
  }
})

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to splitN() must be a string'

const isSeparatorError = (error) =>
  error instanceof TypeError && error.message === 'The "separator" argument to splitN() must be a string'

const isMaxPartsError = (error) =>
  error instanceof TypeError && error.message === 'The "maxParts" argument to splitN() must be a number'

const isRangeError = (error) =>
  error instanceof RangeError && error.message === 'The "maxParts" argument to splitN() must be a safe integer'

test("splitN checks all three arguments in order before returning early", () => {
  assert.throws(() => splitN(), isTextError)
  assert.throws(() => splitN(""), isSeparatorError)
  assert.throws(() => splitN("", ""), isMaxPartsError)
  assert.throws(() => splitN(null, /:/, NaN), isTextError)
  assert.throws(() => splitN("", /:/, NaN), isSeparatorError)
  assert.throws(() => splitN(null, ":", 0), isTextError)
  assert.throws(() => splitN("", undefined, 0), isSeparatorError)
  assert.throws(() => splitN("", "", NaN), isRangeError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String(":"), /:/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`splitN rejects ${inspect(value)} as text or separator`, () => {
    assert.throws(() => splitN(value, ":", 2), isTextError)
    assert.throws(() => splitN("a:b", value, 2), isSeparatorError)
  })
}

const nonNumbers = [undefined, null, false, "2", 2n, Symbol(), new Number(2), [2], {}]

for (const value of nonNumbers) {
  test(`splitN rejects ${inspect(value)} as a non-number limit`, () => {
    assert.throws(() => splitN("a:b", ":", value), isMaxPartsError)
  })
}

const invalidNumbers = [1.5, -0.5, NaN, Infinity, -Infinity, 2 ** 53, -(2 ** 53)]

for (const value of invalidNumbers) {
  test(`splitN rejects ${value} as an invalid numeric limit`, () => {
    assert.throws(() => splitN("a:b", ":", value), isRangeError)
  })
}

test("splitN ignores extra arguments and never coerces inputs or calls Symbol.split", () => {
  const value = {
    [Symbol.toPrimitive]() {
      assert.fail("Unexpected coercion")
    },
    [Symbol.split]() {
      assert.fail("Unexpected custom split")
    },
  }

  assert.throws(() => splitN(value, ":", 2), isTextError)
  assert.throws(() => splitN("a:b", value, 2), isSeparatorError)
  assert.throws(() => splitN("a:b", ":", value), isMaxPartsError)
  assert.deepEqual(splitN("a:b:c", ":", 2, value, Symbol()), ["a", "b:c"])
})
