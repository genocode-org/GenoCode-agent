# @genocode/agent

[GenoCode](https://genocode.piorek.co.za) is a small language for making 3D creatures with code. A
creature is a short text file, such as `Flower.genie`, that tells a "turtle" where to walk and where
to lay balls, cubes, cones and other shapes. Numbers and colours marked as **genes** can be
changed, mutated and bred, so one file describes a whole family of creatures. A creature can have
**variants**, other versions of itself that it morphs into smoothly, and it can move with time and
with music.

![A flower creature and its two variants, Bud and Daisy](https://raw.githubusercontent.com/genocode-org/GenoCode/main/docs/readme/flower.png)

**This package lets Claude design creatures for you, or teach you to write them yourself.**
Describe a creature in your own words, and Claude writes it, checks it, looks at pictures of it,
fixes what's wrong and saves it as a `.genie` file. With Claude Code or Claude Desktop, your Claude
plan covers the work, so no API key is needed.

## The GenoCode packages

| Package                                                                | Use it to                                                                 |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [@genocode/core](https://www.npmjs.com/package/@genocode/core)         | read, check and build creatures; change their genes, mutate, breed, morph |
| [@genocode/render](https://www.npmjs.com/package/@genocode/render)     | show creatures on a web page, or draw them into pictures                  |
| [@genocode/controls](https://www.npmjs.com/package/@genocode/controls) | add sliders for a creature's genes to a web page                          |
| [@genocode/music](https://www.npmjs.com/package/@genocode/music)       | turn music into numbers that creatures, or anything else, can move to     |
| [@genocode/cli](https://www.npmjs.com/package/@genocode/cli)           | check, draw, breed and morph creatures from a terminal                    |
| [@genocode/agent](https://www.npmjs.com/package/@genocode/agent)       | design creatures with Claude                                              |

## Install in Claude Code

You need [Claude Code](https://claude.com/claude-code) and [Node.js](https://nodejs.org) 22 or
later. Check your Node.js version with `node --version`.

1. Start Claude Code, in any folder: run `claude`.
2. Add the GenoCode plugin list, then install the plugin from it:

   ```
   /plugin marketplace add genocode-org/GenoCode-agent
   /plugin install genocode@genocode
   ```

3. Restart Claude Code. Type `/mcp` to check: `genocode` should be in the list of servers.
4. Ask for a creature, as in [A first creature](#a-first-creature) below. It saves the creature as a
   `.genie` file in the folder you started Claude Code in.

To get a newer version later, run `/plugin marketplace update genocode`, then restart Claude Code.

## Install in Claude Desktop

You need [Claude Desktop](https://claude.com/download) for Windows or Mac. It comes with what the
extension needs, so you don't have to install Node.js.

1. Download `genocode.mcpb`, `genocode-creatures.zip` and `genocode-tutor.zip` from the
   [latest release](https://github.com/genocode-org/GenoCode-agent/releases/latest).
2. Open `genocode.mcpb` (double-click it, or drag it into Claude Desktop). Claude Desktop shows the
   GenoCode extension: click **Install**. It asks which folder to save creatures in. If you leave
   it, they go into a `GenoCode` folder in your Documents.
3. Add the skill, which teaches Claude the language and the rules for making creatures: in Claude
   Desktop's settings, find **Skills** (under Capabilities), choose to upload a skill, and pick
   `genocode-creatures.zip`. Leave the zip as it is; don't unzip it.
4. If you want Claude to teach you to write creatures yourself, upload `genocode-tutor.zip` the
   same way.
5. Start a new chat and ask for a creature, or ask to learn GenoCode.

To get a newer version later, download the files from the latest release again and install them
the same way.

## A first creature

Ask in your own words, for example:

> design a red ball with two wobbling antennae

If you don't say how many variants you want, Claude asks first. Say "two", and Claude writes the
creature, checks it for mistakes, checks that its variants morph smoothly into each other, looks at
pictures of each, fixes anything that's wrong and saves it as `Bobble.genie`. This is how its
drawing tool shows the creature and its variants, Tall and Stubby:

<img alt="Bobble" src="https://raw.githubusercontent.com/genocode-org/GenoCode-agent/main/docs/readme/bobble.png" width="200"> <img alt="Tall" src="https://raw.githubusercontent.com/genocode-org/GenoCode-agent/main/docs/readme/tall.png" width="200"> <img alt="Stubby" src="https://raw.githubusercontent.com/genocode-org/GenoCode-agent/main/docs/readme/stubby.png" width="200">

<details>
<summary>The creature Claude wrote</summary>

```
creature Bobble
// A red ball with two antennae that wobble.

gene size = 1.5 in 1..2.5 // how big the ball is
gene antenna = 2 in 1..3.5 // how long each antenna is
gene wobble = 15 in 0..40 // how far the antennae swing
gene body = hsv(5, 0.85, 0.9) in hsv(330, 0.5, 0.6)..hsv(40, 1, 1) // the ball's colour

colour body
lay { grow size }

for side from -1 to 1 by 2 {
  branch {
    turn up 90 // face up
    turn left side * (25 + wobble * wave(time)) // lean out, and swing
    forward size / 2
    shape tube
    forward antenna / 2
    lay { grow (0.15, 0.15, antenna) }
    forward antenna / 2
    colour hsv(50, 0.9, 1)
    shape ball
    lay { grow 0.4 }
  }
}

// A small ball with long, wild antennae.
variant Tall {
  size = 1.1
  antenna = 3.2
  wobble = 35
  body = hsv(340, 0.7, 0.9)
}

// A big ball with short, stiff antennae.
variant Stubby {
  size = 2.3
  antenna = 1.2
  wobble = 5
  body = hsv(30, 0.9, 1)
}
```

</details>

Claude makes something new each time, so yours will look different. Then keep talking: "make the
antennae longer", "add a third variant with a bigger ball" or "make it dance to the bass".

## Open your creature

Go to the [GenoCode app](https://genocode.piorek.co.za/app/), choose **File**, then **Open a
.genie file…**, and pick the creature. You can also drag the file onto the app. You can then watch
it move, change its genes, breed it and make it dance.

You can also draw it from a terminal with [genie](https://www.npmjs.com/package/@genocode/cli), or
open it in [VS Code](https://marketplace.visualstudio.com/items?itemName=genocode.genocode), which
shows it beside the code as you change it.

## Learn to write creatures yourself

Ask "teach me GenoCode". Claude teaches you in ten lessons, from a first creature to variants, music
and dancing, with exercises you write yourself. It also checks and explains creatures you write yourself:
ask "why doesn't my creature build?" or "what does `branch` do?".

## What's inside

- **An MCP server.** MCP is how Claude apps use tools that run on your computer. This server gives
  Claude five tools:

  | Tool              | What it does                                                                   |
  | ----------------- | ------------------------------------------------------------------------------ |
  | `check_creature`  | finds mistakes, with their line and column                                     |
  | `render_creature` | draws the creature as you'd see it: at moments in time, a variant, other sides |
  | `list_genes`      | lists its genes and their ranges                                               |
  | `check_family`    | checks that it and its variants morph smoothly, breed and dance well           |
  | `save_creature`   | saves it as a `.genie` file, or a kit: a file of parts several creatures share |

- **Two skills.** A skill is a set of instructions and documents that Claude reads when a task needs
  them. `genocode-creatures` holds the rules for making creatures, the language docs and sample
  creatures. `genocode-tutor` holds the lessons. The package has them in its `skill/` and `tutor/`
  folders.
- **`designCreature`,** for your own programs: see below.

## Other ways

- **Any app that runs MCP servers:** run `npx -y @genocode/agent`. Saved creatures go into the
  folder it's started in, or the folder given with `--out <folder>`. Give the app the skill from
  `genocode-creatures.zip` too, if it takes skills, and `genocode-tutor.zip` for lessons.
- **Your own program, with the Claude API:** `designCreature({ description })` designs a creature
  on its own and returns it, with Claude's summary. It needs a Claude API account, which is
  separate from the Claude Pro and Max plans and is paid for by use: set `ANTHROPIC_API_KEY`, or
  run `ant auth login` once. It uses Claude Opus 5.5 by default.

## License

Released under the [MIT License](LICENSE).
