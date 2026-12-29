# createReplacer(rules)

Creates a function that applies multiple literal replacements to a string.
You can reuse it for different inputs.

```js
import { createReplacer } from "@es-extras/strings"

const swap = createReplacer([
  ["red", "blue"],
  ["blue", "red"],
])

swap("red blue") // "blue red"

const colors = ["red", "blue"]
colors.map(swap) // ["blue", "red"]
```

## Parameters

- `rules` — A finite synchronous iterable of `[from, to]` string pairs, such as an array, a `Map`, or a generator.
  Each pair must be an array of exactly two elements. An empty `to` deletes the match.

`createReplacer` reads all rules once before returning. Later changes to the collection or its pairs have no effect.

In JavaScript, `createReplacer` rejects primitive strings as `rules`, including `""`. It checks `String` objects like any other iterable.
`new String("")` yields no rules. The first entry from `new String("abc")` is `"a"`, so `createReplacer` throws a `TypeError` at `rules[0]`.

## Returns

A function that takes a string and returns a string. It returns the original text if there are no rules or no matches.

The earliest match wins. If several rules match at the same position, the first one wins.
Matching is case-sensitive and compares UTF-16 code units without Unicode normalization.

Replacements are inserted literally, including `$&` and `$$`. The search continues after the match in the original text.

| Expression | Result |
| --- | --- |
| `createReplacer([["a", "X"], ["ab", "Y"]])("ab")` | `"Xb"` |
| `createReplacer([["ab", "Y"], ["a", "X"]])("ab")` | `"Y"` |
| `createReplacer([["-", ""]])("a-b")` | `"ab"` |
| `createReplacer([[".", "$&"]])("a.b")` | `"a$&b"` |

## Throws

`createReplacer` throws a `TypeError` if `rules` is missing or invalid, or if a pair does not contain exactly two primitive strings.
It throws a `RangeError` if `from` is empty.

The returned function throws a `TypeError` if its argument is missing or is not a primitive string.

## TypeScript

TypeScript rejects both primitive strings and `String` objects as `rules`.
Use `as const` to preserve the tuple types when declaring rules separately.

```ts
import { createReplacer } from "@es-extras/strings"

type Replacer = ReturnType<typeof createReplacer>

const rules = [["&", "and"], ["+", "plus"]] as const
const expand: Replacer = createReplacer(rules)

expand("A & B") // "A and B"
```
