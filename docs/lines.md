# lines(text)

Reads `text` one line at a time, removing LF (`\n`) and CRLF (`\r\n`) endings.

```js
import { lines } from "@es-extras/strings"

for (const line of lines("first\r\nsecond\nthird")) {
  console.log(line)
}
```

## Parameters

- `text` (`string`) — The string to read.

## Returns

A new, single-use iterator that reads lines on demand. Call `lines(text)` again to start over.

Each LF or CRLF ends a line, even an empty one. A final line ending adds no extra line.
Spaces, tabs, and lone carriage returns (`\r`) are preserved.

Use `[...lines(text)]` to collect the lines into an array.

| Expression | Result |
| --- | --- |
| `[...lines("")]` | `[]` |
| `[...lines("\n")]` | `[""]` |
| `[...lines("a\n")]` | `["a"]` |
| `[...lines("a\n\n")]` | `["a", ""]` |
| `[...lines("a\r\nb\nc")]` | `["a", "b", "c"]` |
| `[...lines("a\rb")]` | `["a\rb"]` |

## Throws

`lines` throws a `TypeError` immediately if `text` is missing or not a primitive string.

## TypeScript

`lines` returns an `IterableIterator<string, undefined, void>`.
In a `for...of` loop, each line has type `string`.
When calling `next()` directly, check `done` so you don't skip empty lines.

```ts
import { lines } from "@es-extras/strings"

const first = lines("\nsecond").next()

if (!first.done) {
  first.value.length // 0
}
```

You can use `ReturnType<typeof lines>` with a regular or type-only import.

```ts
import type { lines } from "@es-extras/strings"

type Lines = ReturnType<typeof lines>
```
