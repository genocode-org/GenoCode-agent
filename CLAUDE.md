# GenoCode-agent: notes for Claude

An AI agent that designs GenoCode creatures from a description, with Claude. It is built on
`@genocode/core` from npm. See [README.md](README.md) for how to run it.

## Commands

- `npm run check`: build, type-check, test and check formatting, as CI does. Run it before every
  pull request.
- `npx vitest run <file>`: run one test file.
- The tests never call the Claude API, and new tests must not either. Running the agent itself
  needs `ANTHROPIC_API_KEY` or `ant auth login`.

## Rules to follow

- **Branches and pull requests.** `main` is protected: every change goes through a pull request
  from a branch named `type/short-topic` (`feat`, `fix`, `docs`, `chore` or `release`), filling in
  the pull request template. Pull requests are squash-merged. The full rules are in
  [GenoCode's CONTRIBUTING.md](https://github.com/genocode-org/GenoCode/blob/main/CONTRIBUTING.md).
- **Changes that need a new core.** If a change needs something new in `@genocode/core` or
  `@genocode/render`, make it in the GenoCode repository first, with the same branch name, and
  release it there. Until then, try it with `npm link ../GenoCode/packages/core`.
- **One space between things.** Any code a tool writes or changes puts one space between things:
  no column alignment, no two spaces before a comment. Indentation (2 spaces) stays. Spacing a
  person types by hand is theirs.
- **Text is for a first-time user.** Messages, help and settings say in plain words what they do,
  with no jargon the user has not met and no "as in the original".
- **Nothing from DancerDNA,** and nothing that refers to files outside this repository.
- **The `genocode-creatures` skill** lives in `plugin/skills/genocode-creatures`, and
  `.claude/skills` links to it. Only its author adds rules to it. Its `docs/` are copies of GenoCode's docs and must match them:
  `npm run skill-docs` copies them from GitHub, and `npm run skill-docs:check` compares them.
- **`directory/` is built, not written.** It's the plugin's edition for the Claude plugin directory,
  made from `plugin/` by `npm run directory`. After any change to `plugin/`, run it; `npm run check`
  fails while it's out of date.
- The language itself is defined in GenoCode's
  [docs/LANGUAGE.md](https://github.com/genocode-org/GenoCode/blob/main/docs/LANGUAGE.md).
