// Draws the pictures in packages/agent/README.md into docs/readme/: the README's creature and its
// variants, as the render_creature tool draws them, 384×384 each:
//
//   npm run build && node docs/readme-pictures.mjs

import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const { renderCreature } = await import(new URL("packages/agent/dist/index.js", root).href);

const readme = readFileSync(new URL("packages/agent/README.md", root), "utf8");
const creature = readme.match(/^```\n(creature Bobble\n[\s\S]*?)^```$/m)?.[1];
if (!creature) throw new Error("packages/agent/README.md has no Bobble");

for (const [file, variant] of [
  ["bobble.png", undefined],
  ["tall.png", "Tall"],
  ["stubby.png", "Stubby"],
]) {
  const picture = renderCreature(creature, [0], 384, { variant }).find((out) => out.kind === "png");
  if (!picture) throw new Error(`no picture for ${file}`);
  writeFileSync(new URL(`docs/readme/${file}`, root), picture.data);
}
console.log("docs/readme: bobble.png, tall.png, stubby.png");
