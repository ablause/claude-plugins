export type Replacements = ReadonlyMap<string, string>

export type Splice = { text: string; start: number; end: number; inputText: string }

const TRIGGER = /[\s.,;:!?)\]}"'»…]$/u
const LAST_WORD = /(?:^|[\s(["'«\u2019])([^\s(["'«\u2019]+)$/u

export function parseReplacements(json: string): Replacements {
  const items: unknown = JSON.parse(json)
  const replacements = new Map<string, string>()
  if (!Array.isArray(items)) return replacements

  for (const item of items) {
    const { on, replace, with: replacement } = item ?? {}
    const isOn = on === undefined || Number(on) === 1
    if (isOn && typeof replace === 'string' && replace && typeof replacement === 'string') {
      replacements.set(replace, replacement)
    }
  }
  return replacements
}

export function lastWord(text: string): string | undefined {
  return LAST_WORD.exec(text)?.[1]
}

/** Widens the edit over the shortcut it completes. A shortcut lying wholly inside the inserted text was pasted: left alone. */
export function expandEdit<E extends Splice>(edit: E, replacements: Replacements): E {
  if (!TRIGGER.test(edit.inputText)) return edit

  const trigger = edit.inputText.slice(-1)
  const typed = edit.inputText.slice(0, -1)
  const word = lastWord(edit.text.slice(0, edit.start) + typed)
  if (word === undefined || word.length <= typed.length) return edit

  const replacement = replacements.get(word)
  if (replacement === undefined) return edit

  return {
    ...edit,
    start: edit.start + typed.length - word.length,
    inputText: replacement + trigger,
  }
}

export function expandEnd(text: string, replacements: Replacements): string {
  const word = lastWord(text)
  const replacement = word === undefined ? undefined : replacements.get(word)
  return word === undefined || replacement === undefined
    ? text
    : text.slice(0, -word.length) + replacement
}
