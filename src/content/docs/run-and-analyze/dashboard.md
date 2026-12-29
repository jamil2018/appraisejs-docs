---
title: "Dashboard"
description: "Use project counts and recent execution health to choose a run to investigate."
---

Choose **Workspace → Dashboard** and check the project name. The dashboard covers the selected project. Switch projects to see another site’s results. **Workspace inventory** counts scenarios, suites and active runs. A suite can exist before any test has run.

## Check recent results

Look at **Attention Needed** for failed runs, failing tests, flaky tests and unexecuted suites. An empty history gives you no evidence about application quality.

A test counts as flaky when it failed, passed and failed again within the last seven days without being changed. A test that broke and stayed broken is a failing test. The list updates the next time a test runs.

**Execution Health** uses reported scenarios from completed runs. Recent scenario metrics cover seven days. A scenario can appear in more than one suite. Open **All project runs** to inspect a specific selection and **All project reports** for saved evidence.

## Choose the next action

Use **Quick Actions** to [create a scenario](/build-tests/test-cases/) or [configure a run](/run-and-analyze/test-runs/). After a fix, compare two named reports instead of relying on the dashboard percentage alone.

## Ask instead of looking

In [Chat](/getting-started/chat/), `/runs` gives you the last seven days counted by result, `/report` links to the latest report and `Show recent failed runs` lists what needs attention.

## An example morning check

1. Open **Attention Needed**. Say it lists one failed run and one unexecuted suite.
2. Open the failed run’s report and read its [failure label](/run-and-analyze/reports/#what-the-failure-labels-mean). **Environment problem** means fix the site and run again. **Likely a bug** means check the app.
3. [Run the suite](/run-and-analyze/test-runs/) that has never run. Until you do, you know nothing about what it covers.
