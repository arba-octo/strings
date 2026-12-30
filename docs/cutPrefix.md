# cutPrefix(text, prefix)

Removes one occurrence of `prefix` from the start of `text`. Matching is literal and case-sensitive.

```js
import { cutPrefix } from "@es-extras/strings"

cutPrefix("prefs=lang=ru", "prefs=") // "lang=ru"
cutPrefix("prefs=", "prefs=")        // ""
cutPrefix("prefs2=ru", "prefs=")     // undefined
```

## Parameters

- `text` (`string`) — The string to check.
- `prefix` (`string`) — The prefix to remove. An empty prefix always matches.

## Returns

The rest of the string if `prefix` matches, or `undefined` if it doesn't.
If `prefix` matches the entire string, the result is `""`.

| Expression | Result |
| --- | --- |
| `cutPrefix("src/src/index.ts", "src/")` | `"src/index.ts"` |
| `cutPrefix("lib/src/index.ts", "src/")` | `undefined` |
| `cutPrefix("SRC/index.ts", "src/")` | `undefined` |
| `cutPrefix("abc", "")` | `"abc"` |
| `cutPrefix("", "abc")` | `undefined` |
| `cutPrefix("", "")` | `""` |

Use `cutPrefix` to distinguish a missing prefix from an empty result.
Use [`trimPrefix`](./trimPrefix.md) to keep the original string when the prefix is missing.

## Throws

`cutPrefix` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

With `strictNullChecks`, the result has type `string | undefined`.
Check `value !== undefined` to narrow the result to `string`, including `""`.

```ts
import type { cutPrefix } from "@es-extras/strings"

type CutPrefixResult = ReturnType<typeof cutPrefix>
```
