import { cutSuffix } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedCutSuffix = (text: string, suffix: string) => string | undefined
assertType<Equal<typeof cutSuffix, ExpectedCutSuffix>>()
assertType<Equal<ReturnType<typeof cutSuffix>, string | undefined>>()

const value = cutSuffix("tags[]", "[]")
assertType<Equal<typeof value, string | undefined>>()

if (value !== undefined) {
  assertType<Equal<typeof value, string>>()
} else {
  assertType<Equal<typeof value, undefined>>()
}

// @ts-expect-error Both arguments are required.
cutSuffix()
// @ts-expect-error A suffix is required even for empty text.
cutSuffix("")
// @ts-expect-error Only two arguments are allowed.
cutSuffix("tags[]", "[]", true)
// @ts-expect-error The text must be a string.
cutSuffix(42, "2")
// @ts-expect-error Boxed strings are objects.
cutSuffix(new String("abc"), "c")
// @ts-expect-error The text cannot be null.
cutSuffix(null, "")
// @ts-expect-error The suffix cannot be undefined.
cutSuffix("abc", undefined)
// @ts-expect-error Regular expressions are invalid suffixes.
cutSuffix("abc", /c/)
