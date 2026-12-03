# GenoCode

Design [GenoCode](https://github.com/genocode-org/GenoCode) creatures with Claude, or learn to
write them yourself. GenoCode is a small language for 3D creatures that dance to music. Values
marked as genes can be mutated, bred and morphed, so one program describes a whole family of
creatures.

Describe a creature, for example "design a red ball with two wobbling antennae", and Claude writes
it in GenoCode as a `.genie` file. Open the file in the
[GenoCode app](https://genocode.piorek.co.za/app/) to watch it move, morph, breed and dance. No API
key is needed.

## What's in the plugin

- **The `genocode-creatures` skill** teaches Claude the language and the rules for making
  creatures: the language definition, a reference of every statement and function, a getting
  started guide, 16 example creatures and a starter template.
- **The `genocode-tutor` skill** teaches you to write GenoCode yourself, in ten lessons from a
  first creature to music and dance. Claude explains each idea, sets an exercise, and checks your
  code with hints rather than writing it for you.

## What it does on your computer

The plugin is two skills: instructions for Claude, with no tools, servers or hooks of its own. It
collects no data and sends nothing to GenoCode. When Claude follows the skills:

- Claude writes each creature as a `.genie` file in your project folder.
- If Claude has a shell, the skills ask it to check and draw the creature with `genie`, the
  GenoCode command line
  ([`@genocode/cli`](https://www.npmjs.com/package/@genocode/cli)):
  `genie check` and `genie jumps` read the `.genie` file, and `genie render` also writes a
  `.png` picture of it. If `genie` isn't
  installed, the skills ask Claude to install it from npm, which downloads it from the npm registry.
  `genie` itself makes no network requests. Claude Code asks before running a command, as your
  permission settings say.
- The language docs show pictures from GitHub (`raw.githubusercontent.com`). They're fetched only
  if Claude or you open them.

See the [privacy policy](https://github.com/genocode-org/GenoCode-agent/blob/main/PRIVACY.md).

## Checking and drawing creatures

Claude can write creatures with this plugin alone. The full GenoCode plugin, in
[genocode-org/GenoCode-agent](https://github.com/genocode-org/GenoCode-agent), also has tools that
let Claude check creatures for errors and draw them. When those tools are there, the skills use
them.

## License

MIT
