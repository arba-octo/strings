/**
 * Removes one occurrence of `prefix` from the start of `text`.
 *
 * Matching is literal and case-sensitive. Returns `undefined` if `prefix`
 * does not match, or `""` if it matches all of `text`.
 *
 * @throws {TypeError} If either argument is missing or not a primitive string.
 */
export function cutPrefix(text: string, prefix: string): string | undefined {
  if (typeof text !== "string") {
    throw new TypeError('The "text" argument to cutPrefix() must be a string')
  }

  if (typeof prefix !== "string") {
    throw new TypeError('The "prefix" argument to cutPrefix() must be a string')
  }

  if (!text.startsWith(prefix)) {
    return undefined
  }

  return text.slice(prefix.length)
}
