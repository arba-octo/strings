/**
 * Removes one occurrence of `suffix` from the end of `text`.
 *
 * Matching is literal and case-sensitive. Returns `text` unchanged if
 * `suffix` is empty or does not match.
 *
 * @throws {TypeError} If either argument is missing or not a primitive string.
 */
export function trimSuffix(text: string, suffix: string): string {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to trimSuffix() must be a string')
  }

  if (typeof suffix !== "string") {
    throw new TypeError('The "suffix" argument to trimSuffix() must be a string')
  }

  if (!text.endsWith(suffix)) {
    return text
  }

  return text.slice(0, text.length - suffix.length)
}
