# trimPrefix(text, prefix)

Removes one occurrence of `prefix` from the start of `text`. Matching is literal and case-sensitive.

```js
import { trimPrefix } from "@es-extras/strings"

trimPrefix("src/src/index.ts", "src/") // "src/index.ts"
```

## Parameters

- `text` (`string`) — The string to trim.
- `prefix` (`string`) — The prefix to remove.

## Returns

The string without the matching prefix, or the original string if `prefix` is empty or does not match.
If `prefix` matches the entire string, the result is `""`.

| Expression | Result |
| --- | --- |
| `trimPrefix("refs/heads/main", "refs/heads/")` | `"main"` |
| `trimPrefix("lib/src/index.ts", "src/")` | `"lib/src/index.ts"` |
| `trimPrefix("SRC/index.ts", "src/")` | `"SRC/index.ts"` |
| `trimPrefix("abc", "")` | `"abc"` |
| `trimPrefix("abc", "abc")` | `""` |
| `trimPrefix("", "abc")` | `""` |

## Throws

`trimPrefix` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

`trimPrefix` returns a `string`. Use `ReturnType<typeof trimPrefix>` with a regular or type-only import.

```ts
import type { trimPrefix } from "@es-extras/strings"

type TrimPrefixResult = ReturnType<typeof trimPrefix>
```
