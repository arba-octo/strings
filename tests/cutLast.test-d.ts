import { cut, cutLast } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

assertType<Equal<typeof cutLast, typeof cut>>()

const parts = cutLast("db.pool.max", ".")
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

const [, value = "default"] = cutLast("name", ".")
assertType<Equal<typeof value, string>>()

const emptySeparator = cutLast("abc", "")
assertType<Equal<typeof emptySeparator, ReturnType<typeof cutLast>>>()

// @ts-expect-error Both arguments are required.
cutLast()
// @ts-expect-error A separator is required even for empty text.
cutLast("")
// @ts-expect-error Only two arguments are allowed.
cutLast("a=b=c", "=", 2)
// @ts-expect-error The text must be a string.
cutLast(42, "=")
// @ts-expect-error Boxed strings are objects.
cutLast(new String("a=b"), "=")
// @ts-expect-error The separator cannot be undefined.
cutLast("a=b", undefined)
// @ts-expect-error Regular expressions are invalid separators.
cutLast("a=b", /=/)
