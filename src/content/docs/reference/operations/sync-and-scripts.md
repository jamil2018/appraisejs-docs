---
title: "Refresh built-in steps"
description: "Run the supported Step Definition sync in a core checkout and verify the library."
---

From the core checkout, verify the SQLite destination in `.env` and your shell. Back up existing data before applying an upgrade. Complete [database setup](/getting-started/installation/) first.

```sh
npm run sync-step-definitions
```

## Check the summary

Read the counts for seeded, repaired and unchanged definitions. An unchanged count can be expected on a second run. Investigate errors before starting tests. Open the [library](http://127.0.0.1:3000/step-definitions) and search for the intended version.

## If a scenario is missing

This command registers built-ins. To locate an authored case, check the selected project, module, suite and draft state. Review [how AppraiseJS stores authored changes](/reference/architecture/synchronization-pipeline/) before editing files outside the app.
