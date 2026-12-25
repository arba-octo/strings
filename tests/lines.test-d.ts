import { lines } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedLines = (text: string) => IterableIterator<string, undefined, void>
assertType<Equal<typeof lines, ExpectedLines>>()

const rows = lines("a\nb")
const step = rows.next()
assertType<Equal<typeof step.value, string | undefined>>()

if (step.done) {
  assertType<Equal<typeof step.value, undefined>>()
} else {
  assertType<Equal<typeof step.value, string>>()
}

rows.next(undefined)

for (const line of rows) {
  assertType<Equal<typeof line, string>>()
}

const values = [...lines("a\nb")]
assertType<Equal<typeof values, string[]>>()

const iterators = ["a", "b"].map(lines)
assertType<Equal<typeof iterators, ReturnType<typeof lines>[]>>()

// @ts-expect-error The text is required.
lines()
// @ts-expect-error Only one argument is allowed.
lines("a", true)
// @ts-expect-error The text must be a string.
lines(42)
// @ts-expect-error Boxed strings are objects.
lines(new String("a"))
// @ts-expect-error The text cannot be undefined.
lines(undefined)
// @ts-expect-error The text cannot be null.
lines(null)

// @ts-expect-error The iterator does not accept a string as input.
rows.next("extra")
