let segmenter: Intl.Segmenter | undefined

/**
 * Splits `text` at literal occurrences of `separator`, keeping the remainder in the last part.
 *
 * A positive `maxParts` limits the number of parts. Zero returns `[]` and a negative
 * value returns all parts. An empty separator splits by grapheme cluster.
 *
 * @throws {TypeError} If an argument is missing or has the wrong type.
 * @throws {RangeError} If `maxParts` is a number that is not a safe integer.
 */
export function splitN(text: string, separator: string, maxParts: number): string[] {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to splitN() must be a string')
  }

  if (typeof separator !== "string") {
    throw new TypeError('The "separator" argument to splitN() must be a string')
  }

  if (typeof maxParts !== "number") {
    throw new TypeError('The "maxParts" argument to splitN() must be a number')
  }

  if (!Number.isSafeInteger(maxParts)) {
    throw new RangeError('The "maxParts" argument to splitN() must be a safe integer')
  }

  if (maxParts === 0 || (text === "" && separator === "")) {
    return []
  }

  if (maxParts === 1) {
    return [text]
  }

  if (separator === "") {
    return splitGraphemes(text, maxParts)
  }

  const parts: string[] = []
  let start = 0

  while (maxParts < 0 || parts.length < maxParts - 1) {
    const index = text.indexOf(separator, start)

    if (index === -1) {
      break
    }

    parts.push(text.slice(start, index))
    start = index + separator.length
  }

  parts.push(text.slice(start))
  return parts
}

function splitGraphemes(text: string, maxParts: number): string[] {
  segmenter ??= new Intl.Segmenter(undefined, { granularity: "grapheme" })

  const parts: string[] = []

  for (const { segment, index } of segmenter.segment(text)) {
    if (parts.length === maxParts - 1) {
      parts.push(text.slice(index))
      break
    }

    parts.push(segment)
  }

  return parts
}
