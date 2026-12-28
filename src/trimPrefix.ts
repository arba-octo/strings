/**
 * Removes one occurrence of `prefix` from the start of `text`.
 *
 * Matching is literal and case-sensitive. Returns `text` unchanged if
 * `prefix` is empty or does not match.
 *
 * @throws {TypeError} If either argument is missing or not a primitive string.
 */
export function trimPrefix(text: string, prefix: string): string {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to trimPrefix() must be a string')
  }

  if (typeof prefix !== "string") {
    throw new TypeError('The "prefix" argument to trimPrefix() must be a string')
  }

  if (!text.startsWith(prefix)) {
    return text
  }

  return text.slice(prefix.length)
}
