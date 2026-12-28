# trimSuffix(text, suffix)

Removes one occurrence of `suffix` from the end of `text`. Matching is literal and case-sensitive.

```js
import { trimSuffix } from "@es-extras/strings"

trimSuffix("config.bak.bak", ".bak") // "config.bak"
```

## Parameters

- `text` (`string`) — The string to trim.
- `suffix` (`string`) — The ending to remove.

## Returns

The string without the matching suffix, or the original string if `suffix` is empty or does not match.
If `suffix` matches the entire string, the result is `""`.

| Expression | Result |
| --- | --- |
| `trimSuffix("types.d.ts", ".d.ts")` | `"types"` |
| `trimSuffix("lib.ts.bak", ".ts")` | `"lib.ts.bak"` |
| `trimSuffix("lib.TS", ".ts")` | `"lib.TS"` |
| `trimSuffix("lib.ts", "")` | `"lib.ts"` |
| `trimSuffix(".ts", ".ts")` | `""` |
| `trimSuffix("", ".ts")` | `""` |

## Throws

`trimSuffix` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

`trimSuffix` returns a `string`. Use `ReturnType<typeof trimSuffix>` with a regular or type-only import.

```ts
import type { trimSuffix } from "@es-extras/strings"

type TrimSuffixResult = ReturnType<typeof trimSuffix>
```
