import assert from "node:assert/strict"
import { test } from "node:test"
import { inspect } from "node:util"
import { runInNewContext } from "node:vm"
import { createReplacer } from "@es-extras/strings"

const cases = [
  [[], "abc", "abc"],
  [[["a", "A"]], "", ""],
  [[["a", "A"]], "xyz", "xyz"],
  [[["red", "blue"], ["blue", "red"]], "red blue", "blue red"],
  [[["bcd", "Y"], ["ab", "X"]], "abcd", "Xcd"],
  [[["a", "X"], ["ab", "Y"]], "ab", "Xb"],
  [[["ab", "Y"], ["a", "X"]], "ab", "Y"],
  [[["a", "a"], ["ab", "Y"]], "ab", "ab"],
  [[["aa", "X"]], "aaa", "Xa"],
  [[["abc", "X"], ["bc", "Y"]], "abcbc", "XY"],
  [[["a", "X"], ["a", "Y"]], "aa", "XX"],
  [[["a", ""], ["a", "Y"]], "aa", ""],
  [[["x", ""], ["ab", "Y"]], "axb", "ab"],
  [[["a", "aa"]], "aa", "aaaa"],
  [[[" ", "_"]], "a b", "a_b"],
  [[[".", "!"]], "a.b", "a!b"],
  [[["x", "$& / $$"]], "x", "$& / $$"],
  [[["a", "X"]], "Aa", "AX"],
  [[["é", "E"]], "é e\u0301", "E e\u0301"],
  [[["\ud83d", ""]], "😀", "\ude00"],
]

for (const [rules, text, expected] of cases) {
  test(`createReplacer(${inspect(rules)})(${inspect(text)})`, () => {
    assert.equal(createReplacer(rules)(text), expected)
  })
}

test("both functions can be passed directly to map", () => {
  const groups = [new Map([["a", "A"]]), [["b", "B"]]]
  const [upperA, upperB] = groups.map(createReplacer)

  assert.deepEqual(["ab", "", "ba", "abc"].map(upperA), ["Ab", "", "bA", "Abc"])
  assert.equal(upperB("ab"), "aB")
})

test("createReplacer takes a snapshot without changing the input", () => {
  const rules = [["a", "A"], ["a", "B"]]
  const replace = createReplacer(rules)

  assert.deepEqual(rules, [["a", "A"], ["a", "B"]])
  rules[0][1] = "X"
  rules.push(["b", "Y"])

  assert.equal(replace("ab"), "Ab")
  assert.equal(createReplacer(rules)("ab"), "XY")
})

test("createReplacer reads the iterator once and copies each pair as it arrives", () => {
  let reads = 0
  let finished = false

  function* entries() {
    const pair = ["a", "A"]
    yield pair
    pair[0] = "b"
    pair[1] = "B"
    yield pair
    finished = true
  }

  const replace = createReplacer({
    get [Symbol.iterator]() {
      reads++
      return entries
    },
  })

  assert.equal(finished, true)
  assert.equal(replace("ab"), "AB")
  assert.equal(replace("ba"), "BA")
  assert.equal(reads, 1)
})

test("createReplacer calls the iterator method with the original receiver", () => {
  const rules = {
    pairs: [["a", "A"]],
    [Symbol.iterator]() {
      return this.pairs.values()
    },
  }
  rules[Symbol.iterator].call = undefined

  assert.equal(createReplacer(rules)("a"), "A")
})

test("createReplacer reads rules through the iterator without probing length", () => {
  const source = {
    *[Symbol.iterator]() {
      yield ["a", "A"]
    },
  }
  const rules = new Proxy(source, {
    has(target, key) {
      assert.notEqual(key, "length")
      return Reflect.has(target, key)
    },
  })

  assert.equal(createReplacer(rules)("ab"), "Ab")
})

function assertTypeError(fn, message) {
  assert.throws(fn, (error) => error instanceof TypeError && error.message === message)
}

test("createReplacer requires a synchronous iterable of pairs", () => {
  const message = 'The "rules" argument to createReplacer() must be an iterable of [from, to] pairs'
  const asyncOnly = { async *[Symbol.asyncIterator]() {} }
  const invalid = [undefined, null, 42, "", "ab", {}, asyncOnly]

  assertTypeError(() => createReplacer(), message)
  for (const rules of invalid) {
    assertTypeError(() => createReplacer(rules), message)
  }
})

test("createReplacer treats empty String objects as empty iterables", () => {
  const foreignString = runInNewContext('new String("")')

  assert.equal(createReplacer(new String(""))("abc"), "abc")
  assert.equal(createReplacer(foreignString)("abc"), "abc")
})

test("createReplacer validates the entries yielded by a String object", () => {
  const rules = new String("abc")

  assertTypeError(
    () => createReplacer(rules),
    'The "rules[0]" entry passed to createReplacer() must be an array of exactly two elements',
  )

  rules[Symbol.iterator] = function* () {
    yield ["a", "A"]
  }

  assert.equal(createReplacer(rules)("abc"), "Abc")
})

test("createReplacer accepts custom iterables regardless of their string tag", () => {
  const rules = {
    length: 1,
    [Symbol.toStringTag]: "String",
    *[Symbol.iterator]() {
      yield ["a", "A"]
    },
  }

  assert.equal(createReplacer(rules)("a"), "A")
})

test("createReplacer checks the shape of the pair before its values", () => {
  const message = 'The "rules[1]" entry passed to createReplacer() must be an array of exactly two elements'
  const invalid = [null, "ab", new Set(["a", "A"]), [], [""], ["a", "A", "extra"]]

  for (const pair of invalid) {
    assertTypeError(() => createReplacer([["b", "B"], pair]), message)
  }
})

test("createReplacer rejects an empty key before reading the replacement", () => {
  const pair = ["", 42]
  Object.defineProperty(pair, 1, {
    get() {
      assert.fail("Unexpected read of to")
    },
  })

  assert.throws(
    () => createReplacer([pair]),
    (error) => error instanceof RangeError &&
      error.message === 'The "from" value in rules[0] passed to createReplacer() must not be empty',
  )
})

test("createReplacer checks duplicates and counts every pair in the input", () => {
  assertTypeError(
    () => createReplacer([["a", "A"], ["a", 42]]),
    'The "to" value in rules[1] passed to createReplacer() must be a string',
  )
  assertTypeError(
    () => createReplacer([["a", "A"], ["a", "B"], [null, "C"]]),
    'The "from" value in rules[2] passed to createReplacer() must be a string',
  )
})

test("createReplacer closes the iterator on the first invalid pair", () => {
  let closed = false

  function* entries() {
    try {
      yield ["a", "A"]
      yield ["b"]
      assert.fail("Unexpected next rule")
    } finally {
      closed = true
    }
  }

  assert.throws(() => createReplacer(entries()), TypeError)
  assert.equal(closed, true)
})

test("createReplacer preserves errors from the source", () => {
  const failure = new TypeError("Source failed")

  function* entries() {
    yield ["a", "A"]
    throw failure
  }

  assert.throws(() => createReplacer(entries()), (error) => error === failure)
  assert.throws(() => createReplacer({ [Symbol.iterator]: () => null }), TypeError)
})

test("createReplacer requires primitive strings for from, to and text without coercion", () => {
  const value = {
    [Symbol.toPrimitive]() {
      assert.fail("Unexpected coercion")
    },
  }
  const invalid = [undefined, null, false, 42, 1n, Symbol(), new String("a"), /a/, [], value]
  const textError = 'The "text" argument to the function returned by createReplacer() must be a string'
  const replace = createReplacer([["a", "A"]], value)
  const identity = createReplacer([])

  assert.equal(replace("ab", value), "Ab")
  assertTypeError(() => replace(), textError)
  for (const input of invalid) {
    assertTypeError(
      () => createReplacer([[input, input]]),
      'The "from" value in rules[0] passed to createReplacer() must be a string',
    )
    assertTypeError(
      () => createReplacer([["a", input]]),
      'The "to" value in rules[0] passed to createReplacer() must be a string',
    )
    assertTypeError(() => replace(input), textError)
    assertTypeError(() => identity(input), textError)
  }
})
