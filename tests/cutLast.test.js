import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { cutLast } from "@es-extras/strings"

const cases = [
  ["db.pool.max", ".", ["db.pool", "max"]],
  ["name", ".", ["name"]],
  ["name.", ".", ["name", ""]],
  [".env", ".", ["", "env"]],
  [".", ".", ["", ""]],
  ["", ".", [""]],
  ["abc", "", ["abc", ""]],
  ["", "", ["", ""]],
  ["aaa", "aa", ["a", ""]],
  ["ababa", "aba", ["ab", ""]],
  ["a==b", "=", ["a=", "b"]],
  ["a::b::c", "::", ["a::b", "c"]],
  ["a", "ab", ["a"]],
  ["xayAz", "a", ["x", "yAz"]],
  [" a = b ", "=", [" a ", " b "]],
  ["a  b", " ", ["a ", "b"]],
  ["a\r\nb\r\nc", "\r\n", ["a\r\nb", "c"]],
  ["a\u0000b", "\u0000", ["a", "b"]],
  ["а😀б😀в", "😀", ["а😀б", "в"]],
  ["e\u0301", "é", ["e\u0301"]],
  ["x=\ud800", "=", ["x", "\ud800"]],
  ["😀", "\ude00", ["\ud83d", ""]],
]

for (const [text, separator, expected] of cases) {
  test(`cutLast(${inspect(text)}, ${inspect(separator)})`, () => {
    assert.deepEqual(cutLast(text, separator), expected)
  })
}

test("cutLast preserves the input and splits at the last literal match", () => {
  const texts = ["", "a", "aaaaa", "ababa", "a=b=c", "::a::::b::", "  ", "a\nb\n", "😀😀x", "1.2.3"]
  const separators = ["", "a", "aa", "aba", "=", "::", " ", "\n", "😀", ".", "z"]

  for (const text of texts) {
    for (const separator of separators) {
      const input = `cutLast(${inspect(text)}, ${inspect(separator)})`
      const parts = cutLast(text, separator)
      let last = -1
      for (let i = 0; i <= text.length; i++) {
        if (text.startsWith(separator, i)) {
          last = i
        }
      }

      assert.equal(parts.join(separator), text, input)
      assert.equal(parts.length, last === -1 ? 1 : 2, input)
      if (last !== -1) {
        assert.equal(typeof parts[1], "string", input)
        assert.equal(parts[0].length, last, input)
      }
    }
  }
})

test("destructuring a cutLast result uses the default only for a missing second part", () => {
  const [, missing = "default"] = cutLast("name", ".")
  const [, empty = "default"] = cutLast("name.", ".")

  assert.equal(missing, "default")
  assert.equal(empty, "")
})

for (const text of ["name", "name.txt"]) {
  test(`cutLast returns a new mutable array for ${inspect(text)}`, () => {
    const first = cutLast(text, ".")
    const second = cutLast(text, ".")

    assert.notEqual(first, second)
    first[0] = "changed"
    assert.equal(first[0], "changed")
    assert.equal(second[0], "name")
  })
}

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to cutLast() must be a string'

const isSeparatorError = (error) =>
  error instanceof TypeError && error.message === 'The "separator" argument to cutLast() must be a string'

test("cutLast checks text before separator", () => {
  assert.throws(() => cutLast(), isTextError)
  assert.throws(() => cutLast(null, 42), isTextError)
  assert.throws(() => cutLast(null, ""), isTextError)
})

test("cutLast requires a separator even for empty text", () => {
  assert.throws(() => cutLast("x"), isSeparatorError)
  assert.throws(() => cutLast(""), isSeparatorError)
  assert.throws(() => cutLast("a=b", undefined, "="), isSeparatorError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("="), /=/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`cutLast rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => cutLast(value, "="), isTextError)
    assert.throws(() => cutLast("a=b", value), isSeparatorError)
  })
}

test("cutLast ignores arguments after separator without coercing them", () => {
  assert.deepEqual(cutLast("a=b=c", "=", 2), ["a=b", "c"])
  assert.deepEqual(cutLast("abc", "", null), ["abc", ""])
  assert.deepEqual(cutLast("a", "=", Object.create(null), Symbol()), ["a"])
})
