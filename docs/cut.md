# cut(text, separator)

Splits `text` at the first literal occurrence of `separator`. Matching is case-sensitive.

```js
import { cut } from "@es-extras/strings"

cut("12:34:56", ":") // ["12", "34:56"]
```

## Parameters

- `text` (`string`) — The string to split.
- `separator` (`string`) — The string to match. An empty string matches at the start of `text`.

## Returns

Each call returns a new, mutable array.

- `[before, after]` if `separator` is found. Both parts can be empty.
- `[text]` if `separator` is not found.

| Call | Result |
| --- | --- |
| `cut("name", "=")` | `["name"]` |
| `cut("name=", "=")` | `["name", ""]` |
| `cut("=Alex", "=")` | `["", "Alex"]` |
| `cut("abc", "")` | `["", "abc"]` |
| `cut("a b", " ")` | `["a", "b"]` |
| `cut("a::b::c", "::")` | `["a", "b::c"]` |

The default applies only when the second element is missing. An empty string stays empty.

```js
const [, missing = "default"] = cut("name", "=") // missing is "default"
const [, empty = "default"] = cut("name=", "=")  // empty is ""
```

## Throws

`cut` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

With `strictNullChecks`, `parts[1]` has type `string | undefined`.
Check the array length to narrow it to `string`.

```ts
import { cut } from "@es-extras/strings"

const parts = cut("name=Alex", "=")

if (parts.length === 2) {
  parts[1].toUpperCase() // "ALEX"
}
```

You can use `ReturnType<typeof cut>` with a regular or type-only import.

```ts
import type { cut } from "@es-extras/strings"

type CutResult = ReturnType<typeof cut>
```
