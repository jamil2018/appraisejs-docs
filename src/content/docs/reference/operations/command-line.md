---
title: "Command line"
description: "Commands and settings for running, checking and connecting an AppraiseJS installation."
---

Run these commands in your AppraiseJS folder. You don’t need them for everyday work in the app.

## Run the app

| Command | What it does |
| --- | --- |
| `npm run dev:web` | Starts the app for trying it out. |
| `npm run build` | Prepares the faster production version. |
| `npm run start` | Starts the production version. Run `npm run build` first. |
| `npm run launcher -- open` | Starts or reuses the server and opens your browser. [See all launcher commands](/getting-started/installation/#open-from-a-shortcut). |
| `npm run migrate-db` | Prepares or updates the database. It refuses a database from 0.4.0. |
| `npm run sync-step-definitions` | [Refreshes the built-in steps](/reference/operations/sync-and-scripts/). |
| `npm run install-playwright -- chromium` | Installs a test browser. You can also name `firefox` or `webkit`. |

## The `appraisejs` command

This command comes with the source checkout. While 1.0 is unpublished, `npx appraisejs` fetches an older version that doesn’t match, so run the local one:

```sh
node packages/appraisejs/dist/cli.js --help
```

If the file doesn’t exist, run `npm run build:appraisejs`. AppraiseJS must be running for the commands that read or change a project.

| Command | What it does |
| --- | --- |
| `doctor` | Checks the installation and that the app can be reached. |
| `project add <folder or address>` | Registers a project. Add `--display-name "My store"` to name it. |
| `project list` | Lists the registered projects. |
| `test-run diagnose --run-id <id> --target <project>` | Explains the state of one run. |
| `launcher open`, `install`, `stop` or `remove` | The same as `npm run launcher`. |
| `mcp` | Serves AppraiseJS to an MCP client over standard input and output. |
| `mcp-http` | Serves it at `http://127.0.0.1:3010/mcp`. |
| `mcp-call <tool>` | Calls one MCP tool, for checking a connection. |
| `locator-graph query` | Reads how locators, steps and tests are connected. |

Add `--json` to `doctor`, `project` and `test-run` for output that a script can read. Add `--help` to any command to see its options.

`appraisejs add step` from 0.4.0 no longer exists. [See what replaced it](/getting-started/from-0-4/#steps).

To give an external coding agent access, [connect an MCP client](/reference/operations/sync-and-scripts/#connect-an-mcp-client).

## Settings you can turn on

Set these environment variables in the terminal before you start AppraiseJS.

| Variable | What it does |
| --- | --- |
| `APPRAISE_LOCAL_CLAUDE_JOURNEY_ENABLED=true` | Turns on [Claude Code](/getting-started/providers/#claude-code). |
| `APPRAISE_GITHUB_CLI_ENABLED=1` | Lets AppraiseJS [read pull requests](/guides/review-code-changes/#open-a-pull-request) through the GitHub CLI. |
| `APPRAISE_GITHUB_BRANCH_WRITE_ENABLED=1` | Also lets you [push a branch](/guides/review-code-changes/#push-a-branch-and-open-a-draft). |
| `DATABASE_URL` | The database file. It’s normally set in `.env`. |

[Exported tests](/run-and-analyze/github-actions/) use two more, in GitHub or wherever you run them:

| Variable | What it does |
| --- | --- |
| `APPRAISE_BASE_URL` | The site to test. Required. |
| `APPRAISE_ALLOW_CHANGES=true` | Runs the tests that can change data. Leave it out unless [that’s safe on the site](/run-and-analyze/github-actions/#tests-that-change-data). |
