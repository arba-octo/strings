# fields(text)

Splits `text` into non-empty fields separated by whitespace.

```js
import { fields } from "@es-extras/strings"

const row = "  1234\t  node   running "

fields(row) // ["1234", "node", "running"]
```

## Parameters

- `text` (`string`) — The string to split.

## Returns

A new, mutable array of strings, or `[]` if `text` is empty or contains only whitespace.

`fields` uses the same whitespace characters as `String.prototype.trim()`, including tabs and line breaks.
It ignores leading and trailing whitespace and treats each run of whitespace as a single separator.
Quotes and backslashes have no special meaning.

| Expression | Result |
| --- | --- |
| `fields("one  two\none")` | `["one", "two", "one"]` |
| `fields("a\u00a0b")` | `["a", "b"]` |
| `fields('"Ada Lovelace"')` | `['"Ada', 'Lovelace"']` |
| `fields(" \t\n")` | `[]` |
| `fields("")` | `[]` |

## Throws

`fields` throws a `TypeError` if `text` is missing or not a primitive string.

## TypeScript

`fields` returns `string[]`. Use `ReturnType<typeof fields>` with a regular or type-only import.

```ts
import type { fields } from "@es-extras/strings"

type FieldsResult = ReturnType<typeof fields>
```
