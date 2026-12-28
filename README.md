# claude-plugins

My Claude Code plugins, in one marketplace.

| Plugin | What it does | Contains |
| --- | --- | --- |
| [agents-take-turns](https://github.com/ablause/agents-take-turns) | Parallel sessions take turns on a simulator, an emulator, a port or a heavy build | Mod and skill |
| [text-replacements](plugins/text-replacements) | Your macOS Text Replacements, working in the prompt | Mod |

## Install

Add the marketplace once, at the Claude Code prompt:

```
/plugin marketplace add ablause/claude-plugins
```

Then install what you want:

```
/plugin install agents-take-turns@ablause
/plugin install text-replacements@ablause
```

agents-take-turns was called machine-locks. If you installed it under that name, run these, then start Claude Code again:

```sh
claude plugin marketplace update ablause
claude plugin install agents-take-turns@ablause
```

Each plugin has its own README. Report a problem in
[the issues](https://github.com/ablause/claude-plugins/issues), or in its own repository for agents-take-turns.

## License

[MIT](LICENSE). Each plugin carries its own license.
