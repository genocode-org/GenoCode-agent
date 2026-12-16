// The agent's tools as an MCP server, so an app that already runs Claude (Claude Code, Claude
// Desktop) can design creatures with them, following the genocode-creatures skill. The app is then
// the agent loop and its Claude plan pays for the work, so no API key is needed. Saving writes
// `<Name>.genie` into a folder.

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  checkCreature,
  checkFamily,
  finishCreature,
  kitsIn,
  listGenes,
  MAX_RENDER_TIMES,
  MAX_VIEWS,
  renderCreature,
  type ToolOutput,
  VIEWS,
} from "./tools.js";

export interface ServerOptions {
  /** The folder saved creatures go into. */
  saveDir: string;
}

type Content = { type: "text"; text: string } | { type: "image"; data: string; mimeType: string };

/** Tool output as MCP content. */
function toMcpContent(outputs: readonly ToolOutput[]): Content[] {
  return outputs.map((o) =>
    o.kind === "text"
      ? { type: "text", text: o.text }
      : { type: "image", data: Buffer.from(o.data).toString("base64"), mimeType: "image/png" },
  );
}

const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });

/** This package's version, which the server reports. */
const VERSION: string = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
).version;

export function createServer(options: ServerOptions): McpServer {
  const server = new McpServer({ name: "genocode", version: VERSION });
  const source = z.string().describe("The whole .genie file, starting with `creature <Name>`.");
  // A creature that uses a kit (`use Name`) finds it in the save folder, or its kits folder.
  const kits = kitsIn(options.saveDir);

  server.registerTool(
    "check_creature",
    {
      description:
        "Check a creature for errors and warnings. Returns each problem with its line and column.",
      inputSchema: { source },
    },
    ({ source }) => text(checkCreature(source, kits)),
  );

  server.registerTool(
    "render_creature",
    {
      description:
        "Draw a creature as the viewer sees it, at one or more moments, and return the pictures. " +
        "Time 0 is the rest pose; creatures that read `time` move between moments. It can " +
        "also draw a variant, and the creature from several sides.",
      inputSchema: {
        source,
        variant: z
          .string()
          .optional()
          .describe("A variant's name, to draw it instead of the creature's own genes."),
        views: z
          .array(z.enum(Object.keys(VIEWS) as [string, ...string[]]))
          .max(MAX_VIEWS)
          .optional()
          .describe("Where to see it from, drawn side by side in each picture. Default: front."),
        times: z
          .array(z.number().min(0))
          .max(MAX_RENDER_TIMES)
          .optional()
          .describe(`Values of \`time\` in seconds, at most ${MAX_RENDER_TIMES}. Default [0].`),
      },
    },
    ({ source, times, variant, views }) => ({
      content: toMcpContent(
        renderCreature(source, times ?? [], undefined, { variant, views }, kits),
      ),
    }),
  );

  server.registerTool(
    "list_genes",
    {
      description: "List a creature's genes: the values the user can change, with their ranges.",
      inputSchema: { source },
    },
    ({ source }) => text(listGenes(source, kits)),
  );

  server.registerTool(
    "check_family",
    {
      description:
        "Check that a creature and its variants morph into each other smoothly (nothing pops " +
        "in or out, jumps or changes colour suddenly), are about the same size, breed and dance " +
        "well. Use it on every creature with variants. Returns a report of what passed and " +
        "what failed.",
      inputSchema: { source },
    },
    async ({ source }) => text(await checkFamily(source, kits)),
  );

  server.registerTool(
    "save_creature",
    {
      description:
        `Save the finished creature as <Name>.genie in ${options.saveDir}. It's checked and put ` +
        "in the standard layout first; a creature with errors isn't saved. Saving again replaces " +
        "the earlier file. A kit (a file starting with `kit <Name>`) is saved the same way, and " +
        "creatures with a `use <Name>` line then find it there.",
      inputSchema: { source },
    },
    ({ source }) => {
      const result = finishCreature(source, kits);
      if ("problem" in result) return text(result.problem);
      const { name, warnings } = result.finished;
      const file = join(options.saveDir, `${name}.genie`);
      writeFileSync(file, result.finished.source);
      return text(
        warnings.length > 0
          ? `Saved ${name} to ${file}, with warnings:\n${warnings.join("\n")}`
          : `Saved ${name} to ${file}.`,
      );
    },
  );

  server.registerPrompt(
    "design_creature",
    {
      description: "Design a GenoCode creature from a description.",
      argsSchema: { description: z.string().describe("What the creature should be like.") },
    },
    ({ description }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text:
              "Follow the genocode-creatures skill, and use this server's tools to check, draw " +
              `and save the creature. Design this creature: ${description}`,
          },
        },
      ],
    }),
  );

  return server;
}
