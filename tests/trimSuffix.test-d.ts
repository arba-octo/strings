import { trimSuffix } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedTrimSuffix = (text: string, suffix: string) => string
assertType<Equal<typeof trimSuffix, ExpectedTrimSuffix>>()
assertType<Equal<ReturnType<typeof trimSuffix>, string>>()

declare const text: string
declare const suffix: string

const result = trimSuffix(text, suffix)
const name = trimSuffix("index.ts", ".ts")
const empty = trimSuffix("", "")

assertType<Equal<typeof result, string>>()
assertType<Equal<typeof name, string>>()
assertType<Equal<typeof empty, string>>()

// @ts-expect-error Both arguments are required.
trimSuffix()
// @ts-expect-error A suffix is required even for empty text.
trimSuffix("")
// @ts-expect-error Only two arguments are allowed.
trimSuffix("index.ts", ".ts", true)
// @ts-expect-error The text must be a string.
trimSuffix(42, "2")
// @ts-expect-error Boxed strings are objects.
trimSuffix(new String("abc"), "c")
// @ts-expect-error The text cannot be null.
trimSuffix(null, "")
// @ts-expect-error The suffix cannot be undefined.
trimSuffix("abc", undefined)
// @ts-expect-error Regular expressions are invalid suffixes.
trimSuffix("abc", /c/)
