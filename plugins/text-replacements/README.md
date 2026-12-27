# text-replacements

Your macOS Text Replacements, working in the Claude Code prompt.

macOS expands your shortcuts in native text fields, but not in a terminal. This mod reads the list you
already keep in System Settings and applies it as you type: `omw` and a space becomes `On my way!`.
There is no second list to maintain.

![In the Claude Code prompt, afaik becomes "as far as I know" as the space is typed, then rtt becomes "run the tests, then fix what fails"](docs/demo.gif)

## Install

At the Claude Code prompt:

```
/plugin install text-replacements --marketplace ablause/claude-plugins
```

Answer `y` to add the marketplace, then pick a scope (the user scope makes it work in every session).

Or from a shell:

```sh
claude plugin install text-replacements --marketplace ablause/claude-plugins
```

## Use

Add your shortcuts in **System Settings > Keyboard > Text Replacements**. A new session picks up the changes.

| You do | You get |
| --- | --- |
| Type a shortcut, then a space or punctuation | It expands as you type |
| Type a shortcut, then Enter | It expands as the prompt is sent |
| Paste text that contains a shortcut | The text is left as it is |
| Type a shortcut inside a path or a longer word (`src/omw`, `omws`) | It is left as it is |

## Limitations

- It works in the Claude Code prompt only, not in your shell or in other terminal programs.
- Case matters: with a shortcut `omw`, `Omw` is left as it is.
- A shortcut sent to the terminal all at once, as some dictation and automation tools do, looks like a paste
  and is left as it is.
- On Linux and Windows it does nothing.

Tested with Claude Code 2.1.358 on macOS, in a terminal.

## Privacy

It makes no network call and stores nothing. When a session starts it runs two macOS commands, `defaults` and
`plutil`, to read your replacements. `claude plugin validate .` lists everything it hooks and calls.

## Development

```sh
claude --plugin-dir .      # try it in a session
claude plugin test .       # run the tests
claude plugin validate .   # check the manifest and the module
```

## License

[MIT](LICENSE)
