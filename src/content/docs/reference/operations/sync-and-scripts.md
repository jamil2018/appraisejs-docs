---
title: "Refresh built-in steps"
description: "Refresh built-in steps or connect an external MCP client from a core checkout."
---

Complete [fresh database setup](/getting-started/installation/) first. In the new core checkout, clear any shell override for `DATABASE_URL` and check that `.env` points to this installation’s database.

```sh
npm run sync-step-definitions
```

## Check the summary

Read the counts for seeded, repaired and unchanged definitions. An unchanged count can be expected on a second run. Investigate errors before starting tests. Open the [library](http://127.0.0.1:3000/step-definitions) and search for the intended version.

## If a scenario is missing

This command registers built-ins. To locate an authored scenario, check the selected project, module, suite and draft state. Review [how AppraiseJS stores authored changes](/reference/architecture/synchronization-pipeline/) before editing files outside the app.

## Connect an MCP client

Use this optional setup to give an external agent access to AppraiseJS tools through the Model Context Protocol (MCP). Signing in to an AI provider in AppraiseJS is a separate step.

Leave `npm run dev:web` running. In another terminal in the same checkout, print the client settings and expected capabilities.

```sh
npm run setup:mcp
npm run setup:agent
```

- **Streamable HTTP** — Run `npm run dev:mcp` alongside the web app. Register the printed local endpoint with your client. The default is `http://127.0.0.1:3010/mcp`.
- **Standard input and output (stdio)** — Use the printed command and arguments for the checkout’s CLI. If the local CLI hasn’t been built, run `npm run build:appraisejs` and print the settings again. For Codex, check the existing registration before using the suggested add command.

Reconnect the client or start a new task. Ask the client to run `project_diagnostic` for the registered target. Check that it identifies the intended project and available tools before starting work.
