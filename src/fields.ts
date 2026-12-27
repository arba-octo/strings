/**
 * Splits `text` on runs of whitespace and line terminators.
 * Returns a new array of non-empty fields, or `[]` if there are none.
 *
 * @throws {TypeError} If `text` is missing or not a primitive string.
 */
export function fields(text: string): string[] {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to fields() must be a string')
  }

  const parts: string[] = []
  let start = 0

  for (let i = 0; i < text.length; i++) {
    if (!isWhitespace(text.charCodeAt(i))) {
      continue
    }

    if (start < i) {
      parts.push(text.slice(start, i))
    }

    start = i + 1
  }

  if (start < text.length) {
    parts.push(text.slice(start))
  }

  return parts
}

// ECMAScript WhiteSpace and LineTerminator.
function isWhitespace(code: number): boolean {
  if (code < 0x80) {
    return code === 0x20 || (code >= 0x09 && code <= 0x0d)
  }

  return (
    code === 0x00a0 ||
    code === 0x1680 ||
    (code >= 0x2000 && code <= 0x200a) ||
    code === 0x2028 ||
    code === 0x2029 ||
    code === 0x202f ||
    code === 0x205f ||
    code === 0x3000 ||
    code === 0xfeff
  )
}
