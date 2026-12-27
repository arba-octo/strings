import { fields } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedFields = (text: string) => string[]
assertType<Equal<typeof fields, ExpectedFields>>()
assertType<Equal<ReturnType<typeof fields>, string[]>>()

declare const text: string

const parts = fields(text)
const pair = fields("a b")
const empty = fields("")
const rows = ["a b", "c d"].map(fields)

assertType<Equal<typeof parts, string[]>>()
assertType<Equal<typeof pair, string[]>>()
assertType<Equal<typeof empty, string[]>>()
assertType<Equal<typeof rows, string[][]>>()

parts.push("extra")
// @ts-expect-error Fields must be strings.
parts.push(42)

// @ts-expect-error The text is required.
fields()
// @ts-expect-error Only one argument is allowed.
fields("a b", " ")
// @ts-expect-error The text must be a string.
fields(42)
// @ts-expect-error Boxed strings are objects.
fields(new String("a b"))
// @ts-expect-error The text cannot be null.
fields(null)
// @ts-expect-error The text cannot be undefined.
fields(undefined)
