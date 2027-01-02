let asciiTable: Uint8Array | undefined

/**
 * Removes characters in `chars` from both ends of `text`.
 *
 * Each Unicode code point in `chars` matches independently. Matching is
 * case-sensitive. An empty set leaves `text` unchanged.
 *
 * @throws {TypeError} If either argument is missing or not a primitive string.
 */
export function trim(text: string, chars: string): string {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to trim() must be a string')
  }

  if (typeof chars !== "string") {
    throw new TypeError('The "chars" argument to trim() must be a string')
  }

  if (text === "" || chars === "") {
    return text
  }

  const firstCode = chars.charCodeAt(0)
  if (firstCode >= 128) {
    return trimUnicode(text, chars)
  }

  if (chars.length === 1) {
    return trimAsciiChar(text, firstCode)
  }

  asciiTable ??= new Uint8Array(128)
  asciiTable.fill(0)
  asciiTable[firstCode] = 1

  for (let i = 1; i < chars.length; i++) {
    const code = chars.charCodeAt(i)
    if (code >= asciiTable.length) {
      return trimUnicode(text, chars)
    }

    asciiTable[code] = 1
  }

  let start = 0
  let end = text.length

  while (start < end && asciiTable[text.charCodeAt(start)]) {
    start++
  }

  while (end > start && asciiTable[text.charCodeAt(end - 1)]) {
    end--
  }

  return text.slice(start, end)
}

function trimAsciiChar(text: string, code: number): string {
  let start = 0
  let end = text.length

  while (start < end && text.charCodeAt(start) === code) {
    start++
  }

  while (end > start && text.charCodeAt(end - 1) === code) {
    end--
  }

  return text.slice(start, end)
}

function trimUnicode(text: string, chars: string): string {
  const set = new Set(chars)
  let start = 0
  let end = text.length

  for (const char of text) {
    if (!set.has(char)) {
      break
    }

    start += char.length
  }

  while (end > start) {
    // A surrogate pair ending here starts two UTF-16 code units back.
    const width = (text.codePointAt(end - 2) ?? 0) > 0xffff ? 2 : 1
    if (!set.has(text.slice(end - width, end))) {
      break
    }

    end -= width
  }

  return text.slice(start, end)
}
