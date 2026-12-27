import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { fields } from "@es-extras/strings"

const cases = [
  ["", []],
  [" \t\r\n", []],
  ["one", ["one"]],
  ["a b", ["a", "b"]],
  ["  a\t b\r\n  a  ", ["a", "b", "a"]],
  ["a\rb\nc", ["a", "b", "c"]],
  ["a\u2028b\u2029c", ["a", "b", "c"]],
  ["a\u00a0b\ufeffc", ["a", "b", "c"]],
  ["a\u0085b\u200bc", ["a\u0085b\u200bc"]],
  ['a "b c"', ["a", '"b', 'c"']],
  ["a\\ b", ["a\\", "b"]],
  ["Кот кот КОТ", ["Кот", "кот", "КОТ"]],
  ["👩‍💻 e\u0301", ["👩‍💻", "e\u0301"]],
  ["a\ud800 b", ["a\ud800", "b"]],
]

for (const [text, expected] of cases) {
  test(`fields(${inspect(text)})`, () => {
    assert.deepEqual(fields(text), expected)
  })
}

test("fields recognizes the same whitespace as trim for every UTF-16 code unit", () => {
  for (let code = 0; code <= 0xffff; code++) {
    const char = String.fromCharCode(code)
    const label = `U+${code.toString(16).padStart(4, "0")}`

    assert.equal(fields(char).length === 0, char.trim() === "", label)
  }
})

test("each call to fields returns a new mutable array", () => {
  for (const text of ["a b", "", "   "]) {
    const first = fields(text)
    const second = fields(text)

    assert.notEqual(first, second)
    first.push("extra")
    assert.equal(first.length, second.length + 1)
    assert.deepEqual(second, fields(text))
  }
})

test("fields can be passed directly to map", () => {
  const rows = ["a b", "  ", "c\td"]
  assert.deepEqual(rows.map(fields), [["a", "b"], [], ["c", "d"]])
})

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to fields() must be a string'

test("fields requires text", () => {
  assert.throws(() => fields(), isTextError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`fields rejects ${inspect(value)}`, () => {
    assert.throws(() => fields(value), isTextError)
  })
}

test("fields ignores extra arguments and never coerces inputs", () => {
  const value = {
    [Symbol.toPrimitive]() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => fields(value), isTextError)
  assert.deepEqual(fields("a b", value, Symbol()), ["a", "b"])
})
