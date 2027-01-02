import { trim } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedTrim = (text: string, chars: string) => string
assertType<Equal<typeof trim, ExpectedTrim>>()
assertType<Equal<ReturnType<typeof trim>, string>>()

declare const text: string
declare const chars: string

const result = trim(text, chars)
const path = trim("/docs/", "/")
const empty = trim("", "")

assertType<Equal<typeof result, string>>()
assertType<Equal<typeof path, string>>()
assertType<Equal<typeof empty, string>>()

// @ts-expect-error Both arguments are required.
trim()
// @ts-expect-error A character set is required even for empty text.
trim("")
// @ts-expect-error Only two arguments are allowed.
trim("/docs/", "/", true)
// @ts-expect-error The text must be a string.
trim(42, "4")
// @ts-expect-error Boxed strings are objects.
trim(new String("abc"), "a")
// @ts-expect-error The text cannot be null.
trim(null, "")
// @ts-expect-error The character set cannot be undefined.
trim("abc", undefined)
// @ts-expect-error Arrays are not strings.
trim("abc", ["a", "c"])
// @ts-expect-error Regular expressions are not strings.
trim("abc", /a/)
