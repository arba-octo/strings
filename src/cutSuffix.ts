/**
 * Removes one occurrence of `suffix` from the end of `text`.
 *
 * Matching is literal and case-sensitive. Returns `undefined` if `suffix`
 * does not match, or `""` if it matches all of `text`.
 *
 * @throws {TypeError} If either argument is missing or not a primitive string.
 */
export function cutSuffix(text: string, suffix: string): string | undefined {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to cutSuffix() must be a string')
  }

  if (typeof suffix !== "string") {
    throw new TypeError('The "suffix" argument to cutSuffix() must be a string')
  }

  if (!text.endsWith(suffix)) {
    return undefined
  }

  return text.slice(0, text.length - suffix.length)
}
