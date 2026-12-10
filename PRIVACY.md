# Privacy policy

This policy covers the GenoCode plugin for Claude, in both its editions: the one in the Claude
plugin directory, and the full one from this repository with the `@genocode/agent` MCP server. It
was last changed on 10 December 2026.

## The short version

The GenoCode plugin collects no data. It has no account, no tracking and no server of its own, and
it sends nothing to GenoCode. The directory edition downloads nothing; the only downloads the full
plugin can lead to are from npm and GitHub, as described below.

## The plugin directory edition

This edition is two skills: instructions that teach Claude the GenoCode language, with no tools,
servers or hooks of their own. It collects no data. When Claude follows them:

- Claude writes each creature as a `.genie` file in your project folder.
- The skills don't ask Claude to run any command or install anything. Claude checks a creature by
  reading it against the language docs, and you watch it in the GenoCode app.
- The language docs show pictures from GitHub (`raw.githubusercontent.com`), fetched only if Claude
  or you open them, under [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## The full plugin

The full plugin adds the GenoCode tools, an MCP server that runs on your computer.

- It makes no network requests and collects no data.
- It reads only the creature code Claude gives it, and writes only the `.genie` files you ask
  Claude to save, into the folder Claude Code was started in.
- Its skills can also ask Claude to check and draw a creature with `genie`, the GenoCode command
  line. `genie` reads the `.genie` file, and `genie render` writes a `.png` picture of it. If it
  isn't installed, the skills ask Claude to install it from
  [npm](https://www.npmjs.com/package/@genocode/cli). That download is between your computer and
  npm, under [npm's privacy policy](https://docs.npmjs.com/policies/privacy). `genie` itself makes
  no network requests.
- It's downloaded from [npm](https://www.npmjs.com/package/@genocode/agent) the first time it runs.
  That download is between your computer and npm, under
  [npm's privacy policy](https://docs.npmjs.com/policies/privacy).

## What this policy doesn't cover

- **Claude.** What you write to Claude, including the creatures it makes with this plugin, is
  handled by Anthropic under [Anthropic's privacy policy](https://www.anthropic.com/legal/privacy).
- **The GenoCode app and website** at <https://genocode.piorek.co.za/>, which you may open to watch
  your creatures.

## Questions

Ask in this repository's [issues](https://github.com/genocode-org/GenoCode-agent/issues). If this
policy changes, the new version will be in this file, and its history is in the repository.
