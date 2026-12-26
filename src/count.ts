/**
 * Counts non-overlapping occurrences of `substring` in `text`.
 *
 * Matches are literal and case-sensitive. An empty substring matches at
 * every UTF-16 position, so the result is `text.length + 1`.
 *
 * @throws {TypeError} If either argument is missing or not a primitive string.
 */
export function count(text: string, substring: string): number {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to count() must be a string')
  }

  if (typeof substring !== "string") {
    throw new TypeError('The "substring" argument to count() must be a string')
  }

  if (substring === "") {
    return text.length + 1
  }

  let matches = 0
  let start = 0

  while (start < text.length) {
    const index = text.indexOf(substring, start)

    if (index === -1) {
      break
    }

    matches++
    start = index + substring.length
  }

  return matches
}
