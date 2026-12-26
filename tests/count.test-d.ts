import { count } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedCount = (text: string, substring: string) => number
assertType<Equal<typeof count, ExpectedCount>>()
assertType<Equal<ReturnType<typeof count>, number>>()

declare const text: string
declare const substring: string

const matches = count(text, substring)
const adjacent = count("aaaa", "aa")
const empty = count("", "")

assertType<Equal<typeof matches, number>>()
assertType<Equal<typeof adjacent, number>>()
assertType<Equal<typeof empty, number>>()

// @ts-expect-error Both arguments are required.
count()
// @ts-expect-error A substring is required even for empty text.
count("")
// @ts-expect-error Only two arguments are allowed.
count("Aaa", "a", true)
// @ts-expect-error The text must be a string.
count(42, "a")
// @ts-expect-error Boxed strings are objects.
count(new String("abc"), "a")
// @ts-expect-error The text cannot be null.
count(null, "")
// @ts-expect-error The substring cannot be undefined.
count("abc", undefined)
// @ts-expect-error Regular expressions are invalid substrings.
count("abc", /a/)
