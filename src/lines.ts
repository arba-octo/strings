/**
 * Iterates over the lines in `text` without their LF or CRLF endings.
 *
 * Each call returns a new, single-use iterator that reads lines on demand.
 * Empty lines are preserved. A final line ending adds no extra line.
 *
 * @throws {TypeError} Immediately if `text` is missing or not a primitive string.
 */
export function lines(text: string): IterableIterator<string, undefined, void> {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to lines() must be a string')
  }

  return iterateLines(text)
}

function* iterateLines(text: string): Generator<string, undefined, void> {
  let start = 0

  while (start < text.length) {
    const lf = text.indexOf("\n", start)

    if (lf === -1) {
      yield text.slice(start)
      return
    }

    const end = lf > start && text[lf - 1] === "\r" ? lf - 1 : lf
    yield text.slice(start, end)
    start = lf + 1
  }
}
