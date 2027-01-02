# trim(text, chars)

Removes characters in `chars` from both ends of `text`, stopping at the first non-matching character on each side.

```js
import { trim } from "@es-extras/strings"

trim("///products/123//", "/") // "products/123"
trim("\r\n  title\n", "\r\n")  // "  title"
```

## Parameters

- `text` (`string`) — The string to trim.
- `chars` (`string`) — A set of Unicode code points to remove. Order and duplicates don't matter.

Matching is case-sensitive, without Unicode normalization.

## Returns

The remaining string, or `""` if every character was removed.
If `chars` is empty, `trim` returns `text` unchanged.

| Expression | Result |
| --- | --- |
| `trim("-_a-b__-", "_-")` | `"a-b"` |
| `trim("xXLx", "x")` | `"XL"` |
| `trim("😁x😀", "😀")` | `"😁x"` |
| `trim("  abc  ", "")` | `"  abc  "` |
| `trim("///", "/")` | `""` |
| `trim("", "/")` | `""` |

Use `text.trim()` to remove whitespace. To remove an exact prefix or suffix once,
use [`trimPrefix`](./trimPrefix.md) or [`trimSuffix`](./trimSuffix.md).

## Throws

`trim` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

`trim` returns a `string`. Use `ReturnType<typeof trim>` with a regular or type-only import.

```ts
import type { trim } from "@es-extras/strings"

type TrimResult = ReturnType<typeof trim>
```
