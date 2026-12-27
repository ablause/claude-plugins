import type { Register } from 'claude-code'

import { expandEdit, expandEnd, lastWord, parseReplacements, type Replacements } from './replacements'

export const register: Register = on => {
  let replacements: Replacements = new Map()
  let typedWord: string | undefined

  on('session.start', async ($, e, next) => {
    const started = await next(e)
    try {
      const defaults = await $.process.run(['defaults', 'export', '-g', '-'])
      const items = await $.process.run(
        ['plutil', '-extract', 'NSUserDictionaryReplacementItems', 'json', '-o', '-', '-'],
        { stdin: defaults.stdout },
      )
      if (items.exitCode === 0) replacements = parseReplacements(items.stdout)
    } catch (error) {
      $.ui.log(`macOS text replacements not read: ${String(error)}`, { to: 'debug' })
    }
    return started
  })

  on('prompt.edit', async ($, e, next) => {
    const box = await next(expandEdit(e, replacements))
    const word = lastWord(box.text)
    const isPasted = e.key === undefined && (word?.length ?? 0) <= e.inputText.length
    typedWord = isPasted ? undefined : word
    return box
  })

  on('prompt.submit', ($, e, next) => {
    const isTyped = typedWord !== undefined && lastWord(e.text) === typedWord
    typedWord = undefined
    if (e.command || e.origin.kind !== 'composer' || !isTyped) return next(e)
    return next({ ...e, text: expandEnd(e.text, replacements) })
  })
}
