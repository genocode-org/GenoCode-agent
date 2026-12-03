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

The plugin is text only: it runs nothing on your computer, makes no network requests and collects
no data. See the [privacy policy](https://github.com/genocode-org/GenoCode-agent/blob/main/PRIVACY.md).

## Checking and drawing creatures

Claude can write creatures with this plugin alone. To let Claude also check them for errors and
draw them, add the GenoCode tools, an MCP server on npm:
[`@genocode/agent`](https://www.npmjs.com/package/@genocode/agent). The full GenoCode plugin, with the skills and the tools together,
is in [genocode-org/GenoCode-agent](https://github.com/genocode-org/GenoCode-agent).

## License

MIT
