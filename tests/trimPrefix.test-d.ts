import { trimPrefix } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedTrimPrefix = (text: string, prefix: string) => string
assertType<Equal<typeof trimPrefix, ExpectedTrimPrefix>>()
assertType<Equal<ReturnType<typeof trimPrefix>, string>>()

declare const text: string
declare const prefix: string

const result = trimPrefix(text, prefix)
const path = trimPrefix("src/index.ts", "src/")
const empty = trimPrefix("", "")

assertType<Equal<typeof result, string>>()
assertType<Equal<typeof path, string>>()
assertType<Equal<typeof empty, string>>()

// @ts-expect-error Both arguments are required.
trimPrefix()
// @ts-expect-error A prefix is required even for empty text.
trimPrefix("")
// @ts-expect-error Only two arguments are allowed.
trimPrefix("src/index.ts", "src/", true)
// @ts-expect-error The text must be a string.
trimPrefix(42, "4")
// @ts-expect-error Boxed strings are objects.
trimPrefix(new String("abc"), "a")
// @ts-expect-error The text cannot be null.
trimPrefix(null, "")
// @ts-expect-error The prefix cannot be undefined.
trimPrefix("abc", undefined)
// @ts-expect-error Regular expressions are invalid prefixes.
trimPrefix("abc", /a/)
