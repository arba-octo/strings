# splitN(text, separator, maxParts)

Splits `text` at literal, case-sensitive matches of `separator`.
Once the limit is reached, the last part keeps the remaining text.

```js
import { splitN } from "@es-extras/strings"

const line = "10:15 INFO User signed in"

line.split(" ", 3)   // ["10:15", "INFO", "User"]
splitN(line, " ", 3) // ["10:15", "INFO", "User signed in"]
```

## Parameters

- `text` (`string`) — The string to split.
- `separator` (`string`) — A literal separator. Use `""` to split by grapheme cluster.
- `maxParts` (`number`) — A safe integer that limits the number of parts.

## Returns

Each call returns a new, mutable array of strings.
A positive `maxParts` allows up to `maxParts - 1` splits.
Zero returns `[]`. A negative value returns all parts.

Matches are processed from left to right without overlap. Empty fields are preserved.
With an empty separator, `splitN` uses `Intl.Segmenter` to keep grapheme clusters such as
`👩‍💻` together. If both strings are empty, the result is `[]` even when `maxParts` is `1`.

| Expression | Result |
| --- | --- |
| `splitN("a:b:c", ":", 2)` | `["a", "b:c"]` |
| `splitN("a:b:c", ":", 1)` | `["a:b:c"]` |
| `splitN("a:b:c", ":", 0)` | `[]` |
| `splitN("a::b:", ":", -1)` | `["a", "", "b", ""]` |
| `splitN("abc", ":", 2)` | `["abc"]` |
| `splitN("👩‍💻abc", "", 2)` | `["👩‍💻", "abc"]` |
| `splitN("", "", 1)` | `[]` |
| `splitN("", ":", 1)` | `[""]` |

## Throws

- `TypeError` if an argument is missing or has the wrong type. All three arguments must be primitives.
- `RangeError` if `maxParts` is a number that is not a safe integer.

## TypeScript

`splitN` returns `string[]`. Use `ReturnType<typeof splitN>` with a regular or type-only import.

```ts
import type { splitN } from "@es-extras/strings"

type Parts = ReturnType<typeof splitN>
```
