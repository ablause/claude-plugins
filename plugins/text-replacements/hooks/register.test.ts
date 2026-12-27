import { describe, expect, test } from 'claude-code/testing'

import { expandEdit, expandEnd, parseReplacements } from './replacements'

const LIST = parseReplacements(
  JSON.stringify([
    { on: 1, replace: 'mtn', with: 'maintenant' },
    { on: 0, replace: 'off', with: 'disabled' },
  ]),
)

const insert = (text: string, inputText: string, start = text.length) => {
  const r = expandEdit({ text, start, end: start, inputText }, LIST)
  return r.text.slice(0, r.start) + r.inputText + r.text.slice(r.end)
}

describe('typing', () => {
  test('a space or punctuation completes the shortcut', () => {
    expect(insert('mtn', ' ')).toBe('maintenant ')
    expect(insert('fais (mtn', ')')).toBe('fais (maintenant)')
    expect(insert("d'mtn", ',')).toBe("d'maintenant,")
  })
  test('mid-draft, the rest of the text stays', () => {
    expect(insert('va mtn stp', ' ', 6)).toBe('va maintenant  stp')
  })
  test('a burst of keys that finishes the shortcut expands', () => {
    expect(insert('mt', 'n ')).toBe('maintenant ')
  })
  test('longer words, paths, letters and disabled entries stay', () => {
    expect(insert('xmtn', ' ')).toBe('xmtn ')
    expect(insert('src/mtn', ' ')).toBe('src/mtn ')
    expect(insert('mtn', 's')).toBe('mtns')
    expect(insert('off', ' ')).toBe('off ')
  })
  test('pasted text stays', () => {
    expect(insert('', 'mtn ')).toBe('mtn ')
    expect(insert('va ', 'fais mtn ')).toBe('va fais mtn ')
  })
})

test('the last word expands on submit', () => {
  expect(expandEnd('fais mtn', LIST)).toBe('fais maintenant')
  expect(expandEnd('fais ceci', LIST)).toBe('fais ceci')
})
