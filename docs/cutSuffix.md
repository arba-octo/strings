# cutSuffix(text, suffix)

Removes one occurrence of `suffix` from the end of `text`. Matching is literal and case-sensitive.

```js
import { cutSuffix } from "@es-extras/strings"

cutSuffix("tags[]", "[]") // "tags"
cutSuffix("[]", "[]")     // ""
cutSuffix("tags", "[]")   // undefined
```

## Parameters

- `text` (`string`) — The string to check.
- `suffix` (`string`) — The suffix to remove. An empty suffix always matches.

## Returns

The rest of the string if `suffix` matches, or `undefined` if it doesn't.
If `suffix` matches the entire string, the result is `""`.

| Expression | Result |
| --- | --- |
| `cutSuffix("tags[][]", "[]")` | `"tags[]"` |
| `cutSuffix("file.ts.bak", ".ts")` | `undefined` |
| `cutSuffix("file.TS", ".ts")` | `undefined` |
| `cutSuffix("file.ts", "")` | `"file.ts"` |
| `cutSuffix("", ".ts")` | `undefined` |
| `cutSuffix("", "")` | `""` |

Use `cutSuffix` to distinguish a missing suffix from an empty result.
Use [`trimSuffix`](./trimSuffix.md) to keep the original string when the suffix is missing.

## Throws

`cutSuffix` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

With `strictNullChecks`, the result has type `string | undefined`.
Check `value !== undefined` to narrow the result to `string`, including `""`.

```ts
import type { cutSuffix } from "@es-extras/strings"

type CutSuffixResult = ReturnType<typeof cutSuffix>
```
