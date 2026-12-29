import { createReplacer } from "../src/index.js"

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false

declare function assertType<T extends true>(): void

type ExpectedReplacer = (text: string) => string
type ExpectedFactory = (rules: Iterable<readonly [from: string, to: string]>) => ExpectedReplacer

assertType<Equal<typeof createReplacer, ExpectedFactory>>()
assertType<Equal<ReturnType<typeof createReplacer>, ExpectedReplacer>>()

const rules = [["a", "A"]] as const
const replace = createReplacer(rules)
const result = replace("a")

assertType<Equal<typeof replace, ExpectedReplacer>>()
assertType<Equal<typeof result, string>>()

const values = ["a", "b"].map(replace)
const replacers = [rules].map(createReplacer)

assertType<Equal<typeof values, string[]>>()
assertType<Equal<typeof replacers, ExpectedReplacer[]>>()

const pairs: [string, string][] = [["a", ""]]
const entries = new Map(pairs)

createReplacer(pairs)
createReplacer(entries)
createReplacer(entries.entries())
createReplacer([])
createReplacer([["", "x"]])

// @ts-expect-error Rules are required.
createReplacer()
// @ts-expect-error Only one source of rules is allowed.
createReplacer(rules, rules)
// @ts-expect-error A plain object is not iterable.
createReplacer({ a: "A" })
// @ts-expect-error A string is not an iterable of pairs.
createReplacer("ab")
// @ts-expect-error A String object is typed as Iterable<string>.
createReplacer(new String(""))
// @ts-expect-error Each rule needs a replacement.
createReplacer([["a"]])
// @ts-expect-error A rule has exactly two elements.
createReplacer([["a", "A", "B"]])
// @ts-expect-error The key must be a string.
createReplacer([[/a/, "A"]])
// @ts-expect-error The replacement must be a string.
createReplacer([["a", null]])

// @ts-expect-error The text is required.
replace()
// @ts-expect-error Only one argument is allowed.
replace("a", "b")
// @ts-expect-error The text must be a primitive string.
replace(new String("a"))
