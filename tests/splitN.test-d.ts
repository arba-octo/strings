import { splitN } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedSplitN = (text: string, separator: string, maxParts: number) => string[]
assertType<Equal<typeof splitN, ExpectedSplitN>>()
assertType<Equal<ReturnType<typeof splitN>, string[]>>()

declare const maxParts: number
const parts = splitN("a:b:c", ":", maxParts)
const [first] = parts

assertType<Equal<typeof parts, string[]>>()
assertType<Equal<typeof first, string | undefined>>()
parts.push("extra")

for (const part of parts) {
  assertType<Equal<typeof part, string>>()
}

const empty = splitN("", "", 1)
assertType<Equal<typeof empty, string[]>>()

// @ts-expect-error All three arguments are required.
splitN()
// @ts-expect-error A separator and a limit are required.
splitN("abc")
// @ts-expect-error A limit is required even for empty strings.
splitN("", "")
// @ts-expect-error Only three arguments are allowed.
splitN("a:b", ":", 2, true)
// @ts-expect-error The text must be a string.
splitN(42, ":", 2)
// @ts-expect-error Boxed strings are objects.
splitN(new String("a:b"), ":", 2)
// @ts-expect-error Regular expressions are invalid separators.
splitN("a:b", /:/, 2)
// @ts-expect-error The separator cannot be undefined.
splitN("", undefined, 0)
// @ts-expect-error The limit must be a number.
splitN("a:b", ":", "2")
// @ts-expect-error Boxed numbers are objects.
splitN("a:b", ":", new Number(2))
// @ts-expect-error The limit cannot be undefined.
splitN("", "", undefined)
