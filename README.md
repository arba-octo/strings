# @es-extras/strings

Zero-dependency string utilities for JavaScript and TypeScript.

Split a string once and keep the rest, or read text one line at a time.

## Install

```sh
npm install @es-extras/strings
```

## Usage

### Split a key-value pair

`cut` splits at the first `=` and keeps the full value.

```js
import { cut } from "@es-extras/strings"

const line = "FILTER=city=Paris"

line.split("=", 2) // ["FILTER", "city"]
cut(line, "=")     // ["FILTER", "city=Paris"]
```

### Extract icon names from a file list

`lines` reads one path at a time. Use `cutSuffix` to select files ending in `.svg`
and `trimPrefix` to remove `icons/` when present.

```js
import { cutSuffix, lines, trimPrefix } from "@es-extras/strings"

const files = `icons/search.svg
icons/search.svg.bak
logo.svg`

for (const path of lines(files)) {
  const name = cutSuffix(path, ".svg")

  if (name !== undefined) {
    console.log(trimPrefix(name, "icons/"))
  }
}

// search
// logo
```

### Parse tags from user input

`fields` splits the input on whitespace. `trimPrefix` removes a leading `#` if present.

```js
import { fields, trimPrefix } from "@es-extras/strings"

const input = "  #react   typescript\n#css  "
const tags = fields(input).map(tag => trimPrefix(tag, "#"))

// ["react", "typescript", "css"]
```

## API

| Function | Description |
| --- | --- |
| [cut](./docs/cut.md) | Splits a string at the first occurrence of a literal separator. |
| [cutLast](./docs/cutLast.md) | Splits a string at the last occurrence of a literal separator. |
| [cutPrefix](./docs/cutPrefix.md) | Returns the text after a literal prefix or `undefined` if the prefix is missing. |
| [cutSuffix](./docs/cutSuffix.md) | Returns the text before a literal suffix or `undefined` if the suffix is missing. |
| [lines](./docs/lines.md) | Returns a line iterator that strips LF and CRLF endings. |
| [splitN](./docs/splitN.md) | Splits a string into a limited number of parts, keeping the remainder in the last one. |
| [count](./docs/count.md) | Counts non-overlapping occurrences of a literal substring. |
| [fields](./docs/fields.md) | Splits a string into non-empty fields separated by whitespace. |
| [trim](./docs/trim.md) | Removes all characters in a given set from both ends of a string. |
| [trimSuffix](./docs/trimSuffix.md) | Removes one occurrence of a literal suffix from the end of a string. |
| [trimPrefix](./docs/trimPrefix.md) | Removes one occurrence of a literal prefix from the start of a string. |
| [createReplacer](./docs/createReplacer.md) | Creates a reusable function that replaces multiple literal strings without reprocessing inserted text. |

## TypeScript

The package includes type declarations for TypeScript 5.9.3 and later.

## Compatibility

The package ships as ESM without polyfills.

- **Node.js 22.15.0+** — use `import` or `const { cut } = require("@es-extras/strings")`.
- **Browser targets** — Chrome and Edge 111+, Firefox 125+, Safari 16.4+, and Safari on iOS 16.4+.
  Use a bundler or an import map to resolve the package name in a browser.

## License

[MIT](./LICENSE)
