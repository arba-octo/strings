type Rule = {
  from: string
  to: string
}

/**
 * Creates a reusable function that replaces literal strings using ordered `[from, to]` pairs.
 *
 * Validates rules in one pass. The earliest match wins. Rule order breaks ties.
 * Matching is case-sensitive. Replacement text is inserted literally and never searched again.
 *
 * @throws {TypeError} If `rules` is missing or invalid, or the returned function is called
 * without a primitive string.
 * @throws {RangeError} If a key is empty.
 */
export function createReplacer(
  rules: Iterable<readonly [from: string, to: string]>,
): (text: string) => string {
  const prepared = prepareRules(rules)

  return (text) => {
    if (typeof text !== "string") {
      throw new TypeError(
        'The "text" argument to the function returned by createReplacer() must be a string',
      )
    }

    if (prepared.length === 0 || text === "") {
      return text
    }

    const positions: number[] = []
    let result = ""
    let start = 0

    while (start < text.length) {
      let next = text.length
      let match: Rule | undefined

      for (let i = 0; i < prepared.length; i++) {
        const rule = prepared[i]!
        let index = positions[i]

        // Only search again when a previous match has been consumed or skipped.
        if (index === undefined || (index !== -1 && index < start)) {
          index = text.indexOf(rule.from, start)
          positions[i] = index
        }

        if (index !== -1 && index < next) {
          next = index
          match = rule

          if (next === start) {
            break
          }
        }
      }

      if (!match) {
        break
      }

      result += text.slice(start, next) + match.to
      start = next + match.from.length
    }

    return result + text.slice(start)
  }
}

function prepareRules(rules: Iterable<readonly [string, string]>): Rule[] {
  const iterator = rules?.[Symbol.iterator]

  if (typeof iterator !== "function" || typeof rules === "string") {
    throw new TypeError('The "rules" argument to createReplacer() must be an iterable of [from, to] pairs')
  }

  // Reuse the method so a custom iterator getter is read only once.
  const source = { [Symbol.iterator]: () => Reflect.apply(iterator, rules, []) }
  const prepared: Rule[] = []
  const seen = new Set<string>()
  let i = 0

  for (const pair of source) {
    if (!Array.isArray(pair) || pair.length !== 2) {
      throw new TypeError(
        `The "rules[${i}]" entry passed to createReplacer() must be an array of exactly two elements`,
      )
    }

    const from = pair[0]

    if (typeof from !== "string") {
      throw new TypeError(`The "from" value in rules[${i}] passed to createReplacer() must be a string`)
    }

    if (from === "") {
      throw new RangeError(`The "from" value in rules[${i}] passed to createReplacer() must not be empty`)
    }

    const to = pair[1]

    if (typeof to !== "string") {
      throw new TypeError(`The "to" value in rules[${i}] passed to createReplacer() must be a string`)
    }

    if (!seen.has(from)) {
      seen.add(from)
      prepared.push({ from, to })
    }

    i++
  }

  return prepared
}
