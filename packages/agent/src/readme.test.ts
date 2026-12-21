import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkCreature, checkFamily } from "./tools.js";

// packages/agent/README.md is the npm page; the repository's README.md holds the same text, with
// notes on the repository after it.
const page = readFileSync(new URL("../README.md", import.meta.url), "utf8");
const repo = readFileSync(new URL("../../../README.md", import.meta.url), "utf8");
const creature = page.match(/^```\n(creature Bobble\n[\s\S]*?)^```$/m)?.[1] ?? "";

describe("the README", () => {
  it("is the same on npm and in the repository", () => {
    const text = page.slice(page.indexOf("\n"), page.indexOf("## License\n"));
    expect(repo).toContain(text);
  });

  it("shows a creature that passes the checks Claude runs", async () => {
    expect(checkCreature(creature)).toMatch(/^No problems\./);
    expect(await checkFamily(creature)).toContain("PASSED");
  });
});
