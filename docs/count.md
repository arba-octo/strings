# count(text, substring)

Counts non-overlapping occurrences of `substring` in `text`. Matching is case-sensitive.

```js
import { count } from "@es-extras/strings"

const template = "Order {{id}} is ready. Track it at /orders/{{id}}."

count(template, "{{id}}") // 2
```

## Parameters

- `text` (`string`) — The string to search.
- `substring` (`string`) — The literal string to match.

## Returns

The number of matches, or `0` if there are none. Each search resumes after the previous match.

An empty substring matches at the start of the string and after each UTF-16 code unit.
The result is `text.length + 1`.

| Expression | Result |
| --- | --- |
| `count("aaaa", "aa")` | `2` |
| `count("banana", "ana")` | `1` |
| `count("a.b.c", ".")` | `2` |
| `count("Hello", "hello")` | `0` |
| `count("", "")` | `1` |
| `count("😀", "")` | `3` |

## Throws

`count` throws a `TypeError` if either argument is missing or not a primitive string.

## TypeScript

`count` returns a `number`. Use `ReturnType<typeof count>` with a regular or type-only import.

```ts
import type { count } from "@es-extras/strings"

type CountResult = ReturnType<typeof count>
```
