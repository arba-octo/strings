import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { cut } from "@es-extras/strings"

const cases = [
  ["a=b", "=", ["a", "b"]],
  ["a=b=c", "=", ["a", "b=c"]],
  ["FILTER=city=Томск", "=", ["FILTER", "city=Томск"]],
  ["a", "=", ["a"]],
  ["a=", "=", ["a", ""]],
  ["=b", "=", ["", "b"]],
  ["=", "=", ["", ""]],
  ["", "=", [""]],
  ["abc", "", ["", "abc"]],
  ["", "", ["", ""]],
  ["a==b", "=", ["a", "=b"]],
  ["a::b::c", "::", ["a", "b::c"]],
  ["aaa", "aa", ["", "a"]],
  ["a", "ab", ["a"]],
  ["a.b.c", ".", ["a", "b.c"]],
  ["xAy", "a", ["xAy"]],
  ["a\\=b=c", "=", ["a\\", "b=c"]],
  ['"a=b"=c', "=", ['"a', 'b"=c']],
  [" a = b ", "=", [" a ", " b "]],
  ["a b", " ", ["a", "b"]],
  ["a\r\nb\r\nc", "\r\n", ["a", "b\r\nc"]],
  ["a\u0000b", "\u0000", ["a", "b"]],
  ["а😀б😀в", "😀", ["а", "б😀в"]],
  ["e\u0301", "é", ["e\u0301"]],
  ["\ud800=x", "=", ["\ud800", "x"]],
  ["😀", "\ud83d", ["", "\ude00"]],
]

for (const [text, separator, expected] of cases) {
  test(`cut(${inspect(text)}, ${inspect(separator)})`, () => {
    assert.deepEqual(cut(text, separator), expected)
  })
}

test("cut preserves the input and splits at the first literal match", () => {
  const texts = [
    "", "a", "ab", "aaa", "aaaaa", "a=a=b", "=", "a=", "a=b=c", "::a::::b::", ",a,,b,",
    "  ", "\t x  y\n", "a\r\nb\n", "\n\n", "x\ry", "a\u0085b", "\ufeffa\ufeff",
    "А😀X", "аёа", "😀", "😀😀x", "e\u0301", "👩‍💻", "🇷🇺", "\0a\0", "$&", "1.2.3",
  ]
  const separators = ["", "a", "aa", "=", ",", "::", "\n", "😀", "ё", "X", "👩‍💻", "\0", ".", "z"]

  for (const text of texts) {
    for (const separator of separators) {
      const input = `cut(${inspect(text)}, ${inspect(separator)})`
      const parts = cut(text, separator)
      assert.ok(Array.isArray(parts), input)
      assert.equal(typeof parts[0], "string", input)
      assert.equal(parts.join(separator), text, input)
      assert.equal(parts.length, text.includes(separator) ? 2 : 1, input)
      if (parts.length === 2) {
        assert.equal(typeof parts[1], "string", input)
        assert.equal(parts[0].length, text.indexOf(separator), input)
      }
    }
  }
})

test("destructuring uses the default only for a missing second part", () => {
  const [key, missing = "default"] = cut("name", "=")
  const [, empty = "default"] = cut("name=", "=")

  assert.equal(key, "name")
  assert.equal(missing, "default")
  assert.equal(empty, "")
})

for (const text of ["name", "name=Alex"]) {
  test(`cut returns a new mutable array for ${inspect(text)}`, () => {
    const first = cut(text, "=")
    const second = cut(text, "=")

    assert.notEqual(first, second)
    first[0] = "changed"
    assert.equal(first[0], "changed")
    assert.equal(second[0], "name")
  })
}

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to cut() must be a string'

const isSeparatorError = (error) =>
  error instanceof TypeError && error.message === 'The "separator" argument to cut() must be a string'

test("cut checks text before separator", () => {
  assert.throws(() => cut(), isTextError)
  assert.throws(() => cut(null, 42), isTextError)
  assert.throws(() => cut(null, ""), isTextError)
})

test("cut requires a separator even for empty text", () => {
  assert.throws(() => cut("x"), isSeparatorError)
  assert.throws(() => cut(""), isSeparatorError)
  assert.throws(() => cut("a=b", undefined, "="), isSeparatorError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("="), /=/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`cut rejects ${inspect(value)} in either argument`, () => {
    assert.throws(() => cut(value, "="), isTextError)
    assert.throws(() => cut("a=b", value), isSeparatorError)
  })
}

test("cut ignores arguments after separator without coercing them", () => {
  assert.deepEqual(cut("a=b=c", "=", 2), ["a", "b=c"])
  assert.deepEqual(cut("abc", "", null), ["", "abc"])
  assert.deepEqual(cut("a", "=", Object.create(null), Symbol()), ["a"])
})
