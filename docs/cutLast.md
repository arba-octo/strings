# cutLast(text, separator)

Splits `text` at the last literal occurrence of `separator`. Matching is case-sensitive.

```js
import { cutLast } from "@es-extras/strings"

cutLast("db.pool.max", ".") // ["db.pool", "max"]
```

## Parameters

- `text` (`string`) — The string to split.
- `separator` (`string`) — The string to match. An empty string matches at the end of `text`.

## Returns

Each call returns a new, mutable array.

- `[before, after]` if `separator` is found. Both parts can be empty.
- `[text]` if `separator` is not found.

| Call | Result |
| --- | --- |
| `cutLast("name", ".")` | `["name"]` |
| `cutLast("name.", ".")` | `["name", ""]` |
| `cutLast(".env", ".")` | `["", "env"]` |
| `cutLast("abc", "")` | `["abc", ""]` |
| `cutLast("a::b::c", "::")` | `["a::b", "c"]` |
| `cutLast("aaa", "aa")` | `["a", ""]` |

When matches overlap, `cutLast` uses the one that starts furthest to the right.

The default applies only when the second element is missing. An empty string stays empty.

```js
const [, missing = "default"] = cutLast("name", ".") // missing is "default"
const [, empty = "default"] = cutLast("name.", ".")  // empty is ""
```

## Throws

`cutLast` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

With `strictNullChecks`, `parts[1]` has type `string | undefined`.
Check the array length to narrow it to `string`.

```ts
import { cutLast } from "@es-extras/strings"

const parts = cutLast("db.pool.max", ".")

if (parts.length === 2) {
  parts[1].toUpperCase() // "MAX"
}
```

You can use `ReturnType<typeof cutLast>` with a regular or type-only import.

```ts
import type { cutLast } from "@es-extras/strings"

type CutLastResult = ReturnType<typeof cutLast>
```
