import { cut } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedCut = (text: string, separator: string) =>
  [text: string] | [before: string, after: string]

assertType<Equal<typeof cut, ExpectedCut>>()

const parts = cut("name=Alex", "=")
assertType<Equal<typeof parts.length, 1 | 2>>()
assertType<Equal<typeof parts[0], string>>()
assertType<Equal<typeof parts[1], string | undefined>>()

parts[0] = "changed"
if (parts.length === 2) {
  assertType<Equal<typeof parts[1], string>>()
  parts[1] = "changed"
} else {
  assertType<Equal<typeof parts, [string]>>()
}

const [, value = "default"] = cut("name", "=")
assertType<Equal<typeof value, string>>()

const emptySeparator = cut("abc", "")
assertType<Equal<typeof emptySeparator, ReturnType<typeof cut>>>()

// @ts-expect-error Both arguments are required.
cut()
// @ts-expect-error A separator is required even for empty text.
cut("")
// @ts-expect-error Only two arguments are allowed.
cut("a=b=c", "=", 2)
// @ts-expect-error The text must be a string.
cut(42, "=")
// @ts-expect-error Boxed strings are objects.
cut(new String("a=b"), "=")
// @ts-expect-error The separator cannot be undefined.
cut("a=b", undefined)
// @ts-expect-error Regular expressions are invalid separators.
cut("a=b", /=/)
