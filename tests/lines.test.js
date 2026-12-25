import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { lines } from "@es-extras/strings"

const cases = [
  ["", []],
  [" ", [" "]],
  ["abc", ["abc"]],
  ["\n", [""]],
  ["\r\n", [""]],
  ["\na\n\nb", ["", "a", "", "b"]],
  ["a\n", ["a"]],
  ["a\n\n", ["a", ""]],
  ["a\r\nb\nc", ["a", "b", "c"]],
  ["a\r\n\r\n", ["a", ""]],
  ["a\rb\r", ["a\rb\r"]],
  ["a\r\r\nb", ["a\r", "b"]],
  [" \ta \r\n\t", [" \ta ", "\t"]],
  ["\ufeffa\nb", ["\ufeffa", "b"]],
  ["a\u0085b\u2028c\u2029d", ["a\u0085b\u2028c\u2029d"]],
  ["😀\n\ud800", ["😀", "\ud800"]],
]

for (const [text, expected] of cases) {
  test(`lines(${inspect(text)})`, () => {
    assert.deepEqual([...lines(text)], expected)
  })
}

test("lines distinguishes an empty line from the end of the iterator", () => {
  const rows = lines("\n")

  assert.deepEqual(rows.next(), { value: "", done: false })
  assert.deepEqual(rows.next(), { value: undefined, done: true })
  assert.deepEqual(rows.next(), { value: undefined, done: true })
})

test("each call to lines returns an independent single-use iterator", () => {
  const text = "a\nb\nc"
  const first = lines(text)
  const second = lines(text)

  assert.equal(first[Symbol.iterator](), first)
  assert.equal(first.next().value, "a")
  assert.deepEqual([...second], ["a", "b", "c"])

  const rest = []

  for (const line of first) {
    rest.push(line)
  }

  assert.deepEqual(rest, ["b", "c"])
  assert.deepEqual([...first], [])
})

test("breaking out of a loop closes the lines iterator", () => {
  const rows = lines("a\nb")
  let first

  for (const line of rows) {
    first = line
    break
  }

  assert.equal(first, "a")
  assert.deepEqual(rows.next(), { value: undefined, done: true })
})

const isTextError = (error) =>
  error instanceof TypeError && error.message === 'The "text" argument to lines() must be a string'

test("lines requires text at call time", () => {
  assert.throws(() => lines(), isTextError)
})

const nonStrings = [
  undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], {}, Object.create(null), () => {},
]

for (const value of nonStrings) {
  test(`lines rejects ${inspect(value)} at call time`, () => {
    assert.throws(() => lines(value), isTextError)
  })
}

test("lines rejects non-string text and ignores extra arguments without coercion", () => {
  const value = {
    [Symbol.toPrimitive]() {
      assert.fail("Unexpected coercion")
    },
  }

  assert.throws(() => lines(value), isTextError)
  assert.deepEqual([...lines("a\nb", value, Symbol())], ["a", "b"])
})
