// Builds directory/, the edition of the plugin for the Claude plugin directory, from plugin/.
// The directory takes from an organization that isn't Verified only skills and text: no MCP server
// that runs on the user's computer, no scripts, no package files, no code outside a fenced code
// block, and at most 500 KiB of files other than images. So this edition has both skills, with:
//
// - each .genie example and template saved as a .md file that holds the code in a fenced block
// - no tools/ folder, and the steps that ran its scripts or installed packages reworded to name the
//   GenoCode tools and link to the npm pages instead
// - no word of the MCP server: the directory refuses text that tells Claude or the user to add a
//   server the plugin doesn't declare, so the tools are only named as part of the full plugin
// - the tutor using the creatures skill's docs and examples instead of its own copies, to keep
//   under 500 KiB
//
// The full plugin, with the MCP server, stays in plugin/ and in this repository's marketplace.
//
//   node scripts/directory-edition.mjs: write directory/ from plugin/
//   node scripts/directory-edition.mjs --check: only say whether directory/ is up to date; exit 1 if not

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const FROM = join(ROOT, "plugin");
const TO = join(ROOT, "directory");
const LIMIT = 500 * 1024;
const checkOnly = process.argv.includes("--check");

const CLI = "https://www.npmjs.com/package/@genocode/cli";

const files = new Map(); // path inside directory/ -> Buffer

function read(path) {
  return readFileSync(join(FROM, path), "utf8");
}

// Replaces text that must be there; stops if it isn't, so a change to the skill can't slip by.
function swap(text, from, to, where) {
  if (!text.includes(from)) {
    throw new Error(
      `${where} no longer has the text the directory edition replaces:\n\n${from}\n\n` +
        "Update scripts/directory-edition.mjs to match it.",
    );
  }
  return text.replace(from, to);
}

// Changes made to every Markdown file: links to .genie files go to their .md copies, and an npm
// package name in a link's text is put in backticks so its @ isn't read as a mention.
function markdown(text) {
  return text
    .replace(/\[templates\/Starter\.genie\]/g, "[templates/Starter.md]")
    .replace(/\]\(([^)\s]*?)\.genie\)/g, "]($1.md)")
    .replace(/\[@([\w./-]+)\]/g, "[`@$1`]");
}

// A .genie file as Markdown: its name, how to use it, and the code in a fenced block.
function genieAsMarkdown(name, code) {
  if (code.includes("```")) throw new Error(`${name}.genie has a code fence in it`);
  return (
    `# ${name}\n\n` +
    `A GenoCode creature. Save the code below as \`${name}.genie\` to open it in the ` +
    "[GenoCode app](https://genocode.piorek.co.za/app/) (**File › Open a .genie file**).\n\n" +
    "```genie\n" +
    code.replace(/\n?$/, "\n") +
    "```\n"
  );
}

function add(path, content) {
  files.set(path, Buffer.isBuffer(content) ? content : Buffer.from(content));
}

// --- plugin.json, icon, README and license ---

const manifest = JSON.parse(read(".claude-plugin/plugin.json"));
delete manifest.mcpServers;
manifest.description =
  "Learn GenoCode and design creatures: the genocode-tutor and genocode-creatures skills. No API key needed.";
// Links the directory shows in the listing. Rebuilt in this order so each sits after homepage.
const listing = {};
for (const [key, value] of Object.entries(manifest)) {
  if (key === "homepage") {
    listing.homepage = "https://genocode.piorek.co.za/";
    listing.documentationUrl = "https://genocode.piorek.co.za/docs/";
    listing.supportUrl = "https://github.com/genocode-org/GenoCode-agent/issues";
    listing.privacyPolicyUrl =
      "https://github.com/genocode-org/GenoCode-agent/blob/main/PRIVACY.md";
  } else {
    listing[key] = value;
  }
}
add(".claude-plugin/plugin.json", JSON.stringify(listing, null, 2) + "\n");
add(".claude-plugin/icon.png", readFileSync(join(FROM, ".claude-plugin/icon.png")));
add("LICENSE", readFileSync(join(ROOT, "LICENSE")));
add(
  "README.md",
  `# GenoCode

Design [GenoCode](https://github.com/genocode-org/GenoCode) creatures with Claude, or learn to
write them yourself. GenoCode is a small language for 3D creatures that dance to music. Values
marked as genes can be mutated, bred and morphed, so one program describes a whole family of
creatures.

Describe a creature, for example "design a red ball with two wobbling antennae", and Claude writes
it in GenoCode as a \`.genie\` file. Open the file in the
[GenoCode app](https://genocode.piorek.co.za/app/) to watch it move, morph, breed and dance. No API
key is needed.

## What's in the plugin

- **The \`genocode-creatures\` skill** teaches Claude the language and the rules for making
  creatures: the language definition, a reference of every statement and function, a getting
  started guide, 16 example creatures and a starter template.
- **The \`genocode-tutor\` skill** teaches you to write GenoCode yourself, in ten lessons from a
  first creature to music and dance. Claude explains each idea, sets an exercise, and checks your
  code with hints rather than writing it for you.

## What it does on your computer

The plugin is two skills: instructions for Claude, with no tools, servers or hooks of its own. It
collects no data and sends nothing to GenoCode. When Claude follows the skills:

- Claude writes each creature as a \`.genie\` file in your project folder.
- If Claude has a shell, the skills ask it to check and draw the creature with \`genie\`, the
  GenoCode command line
  ([\`@genocode/cli\`](${CLI})):
  \`genie check\` and \`genie jumps\` read the \`.genie\` file, and \`genie render\` also writes a
  \`.png\` picture of it. If \`genie\` isn't
  installed, the skills ask Claude to install it from npm, which downloads it from the npm registry.
  \`genie\` itself makes no network requests. Claude Code asks before running a command, as your
  permission settings say.
- The language docs show pictures from GitHub (\`raw.githubusercontent.com\`). They're fetched only
  if Claude or you open them.

See the [privacy policy](https://github.com/genocode-org/GenoCode-agent/blob/main/PRIVACY.md).

## Checking and drawing creatures

Claude can write creatures with this plugin alone. The full GenoCode plugin, in
[genocode-org/GenoCode-agent](https://github.com/genocode-org/GenoCode-agent), also has tools that
let Claude check creatures for errors and draw them. When those tools are there, the skills use
them.

## License

MIT
`,
);

// --- genocode-creatures ---

const C = "skills/genocode-creatures";
let creatures = read(`${C}/SKILL.md`);
creatures = swap(
  creatures,
  "| [tools/familycheck.mjs](tools/familycheck.mjs) | checks that variants morph smoothly (its other sections are information) |\n",
  "",
  `${C}/SKILL.md`,
);
creatures = swap(
  creatures,
  `4. **Check it** (with a shell):

   \`\`\`
   npm install -g @genocode/cli           # once: the genie command
   genie check My.genie                   # errors and warnings; fix every one
   genie jumps My.genie                   # colours that jump while morphing between variants
   cd tools && npm install && cd ..       # once: @genocode/core for the family check
   node tools/familycheck.mjs My.genie    # morph loop checks (other sections are information)
   \`\`\`

5. **Look at it.** \`genie render\` draws a picture: look at it, and at each variant if there are
   any, and compare them with what was asked for.
`,
  `4. **Check it.** If you have the GenoCode tools (from the full GenoCode plugin), run
   \`check_creature\` and fix every error and warning, then \`check_family\` for the morph loop
   checks (its other sections are information). With a shell, the \`genie\` command does the first
   checks (install it as its [npm page](${CLI}) says):

   \`\`\`
   genie check My.genie # errors and warnings; fix every one
   genie jumps My.genie # colours that jump while morphing between variants
   \`\`\`

5. **Look at it.** \`render_creature\`, or \`genie render\`, draws a picture: look at it, and at
   each variant if there are any, and compare them with what was asked for.
`,
  `${C}/SKILL.md`,
);
add(`${C}/SKILL.md`, markdown(creatures));

for (const name of readdirSync(join(FROM, C, "docs"))) {
  add(`${C}/docs/${name}`, markdown(read(`${C}/docs/${name}`)));
}

let examples = read(`${C}/examples/README.md`);
examples = swap(
  examples,
  "Every sample passes the family check, `node ../tools/familycheck.mjs <file>`\n([../tools/familycheck.mjs](../tools/familycheck.mjs)), which tests",
  "Every sample passes the family check (`check_family` in the GenoCode tools), which tests",
  `${C}/examples/README.md`,
);
add(`${C}/examples/README.md`, markdown(examples));

for (const folder of ["examples", "templates"]) {
  for (const name of readdirSync(join(FROM, C, folder))) {
    if (!name.endsWith(".genie")) continue;
    const base = name.slice(0, -".genie".length);
    add(`${C}/${folder}/${base}.md`, genieAsMarkdown(base, read(`${C}/${folder}/${name}`)));
  }
}

// --- genocode-tutor: its own SKILL.md and lessons, the creatures skill's docs and examples ---

const T = "skills/genocode-tutor";
let tutor = read(`${T}/SKILL.md`);
tutor = swap(
  tutor,
  "(the `genocode` MCP server)",
  "(from the full GenoCode plugin)",
  `${T}/SKILL.md`,
);
tutor = swap(
  tutor,
  "The language is defined in the docs that come with this skill:",
  "The language is defined in the docs that come with the `genocode-creatures` skill, in the same\nplugin:",
  `${T}/SKILL.md`,
);
tutor = swap(
  tutor,
  "install the `genie` command once with\n  `npm install -g @genocode/cli`, then run",
  `install the \`genie\` command as its\n  [npm page](${CLI}) says, then\n  run`,
  `${T}/SKILL.md`,
);
tutor = tutor.replace(/\]\((docs|examples)\//g, "](../genocode-creatures/$1/");
add(`${T}/SKILL.md`, markdown(tutor));

let outline = read(`${T}/lessons/OUTLINE.md`);
outline = outline.replace(/\]\(\.\.\/(docs|examples)\//g, "](../../genocode-creatures/$1/");
add(`${T}/lessons/OUTLINE.md`, markdown(outline));

// --- checks ---

let size = 0;
for (const [path, content] of files) {
  if (!path.endsWith(".png")) size += content.length;
  // Every relative link in the edition must lead to a file in it.
  if (!path.endsWith(".md")) continue;
  for (const [, target] of content.toString().matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z]+:/.test(target)) continue;
    const to = relative(".", join(dirname(path), target)).replace(/\/$/, "");
    if (!files.has(to) && ![...files.keys()].some((f) => f.startsWith(to + "/"))) {
      throw new Error(`${path} links to ${target}, which isn't in the directory edition`);
    }
  }
}
for (const [path, content] of files) {
  if (path.endsWith(".png")) continue;
  const found = content.toString().match(/\bMCP\b|@genocode\/agent/i);
  if (found) {
    throw new Error(
      `${path} mentions "${found[0]}": the directory refuses text about a server the plugin ` +
        "doesn't declare. Name the full GenoCode plugin instead.",
    );
  }
}
if (size > LIMIT) {
  throw new Error(
    `The directory edition is ${size} bytes of text, over the ${LIMIT} the directory takes`,
  );
}

// --- write or compare ---

function listed(dir, base = dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? listed(path, base) : [relative(base, path)];
  });
}

const present = listed(TO);
const stale = present.filter((path) => !files.has(path));
const changed = [...files].filter(
  ([path, content]) => !existsSync(join(TO, path)) || !readFileSync(join(TO, path)).equals(content),
);

if (checkOnly) {
  for (const path of stale) console.log(`directory/${path}: not in plugin/ any more`);
  for (const [path] of changed) console.log(`directory/${path}: different`);
  if (stale.length + changed.length > 0) {
    console.log("\nRun `npm run directory` to build the directory edition from plugin/.");
    process.exit(1);
  }
  console.log(`directory/: up to date (${files.size} files, ${size} bytes of text)`);
} else {
  for (const path of stale) rmSync(join(TO, path));
  for (const [path, content] of changed) {
    mkdirSync(dirname(join(TO, path)), { recursive: true });
    writeFileSync(join(TO, path), content);
  }
  console.log(
    `directory/: ${changed.length} written, ${stale.length} removed (${size} bytes of text)`,
  );
}
