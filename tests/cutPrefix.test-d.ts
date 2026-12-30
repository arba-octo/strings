import { cutPrefix } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedCutPrefix = (text: string, prefix: string) => string | undefined
assertType<Equal<typeof cutPrefix, ExpectedCutPrefix>>()
assertType<Equal<ReturnType<typeof cutPrefix>, string | undefined>>()

const value = cutPrefix("prefs=lang=ru", "prefs=")
assertType<Equal<typeof value, string | undefined>>()

if (value !== undefined) {
  assertType<Equal<typeof value, string>>()
} else {
  assertType<Equal<typeof value, undefined>>()
}

// @ts-expect-error Both arguments are required.
cutPrefix()
// @ts-expect-error A prefix is required even for empty text.
cutPrefix("")
// @ts-expect-error Only two arguments are allowed.
cutPrefix("src/index.ts", "src/", true)
// @ts-expect-error The text must be a string.
cutPrefix(42, "4")
// @ts-expect-error Boxed strings are objects.
cutPrefix(new String("abc"), "a")
// @ts-expect-error The text cannot be null.
cutPrefix(null, "")
// @ts-expect-error The prefix cannot be undefined.
cutPrefix("abc", undefined)
// @ts-expect-error Regular expressions are invalid prefixes.
cutPrefix("abc", /a/)
