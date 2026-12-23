/**
 * Splits `text` at the last literal occurrence of `separator`.
 *
 * Returns `[before, after]` if `separator` is found, or `[text]` otherwise.
 * An empty separator matches at the end, so `cutLast` returns `[text, ""]`.
 * Each call returns a new array.
 *
 * @throws {TypeError} If either argument is missing or not a primitive string.
 */
export function cutLast(
  text: string,
  separator: string
): [text: string] | [before: string, after: string] {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to cutLast() must be a string')
  }

  if (typeof separator !== "string") {
    throw new TypeError('The "separator" argument to cutLast() must be a string')
  }

  const index = text.lastIndexOf(separator)

  if (index === -1) {
    return [text]
  }

  return [text.slice(0, index), text.slice(index + separator.length)]
}
