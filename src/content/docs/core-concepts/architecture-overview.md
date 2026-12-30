---
title: "From a scenario to a report"
description: "Trace the saved scenario, frozen run inputs and recorded evidence."
---

When you start a test run, AppraiseJS records which scenario, locator, step versions and environment the browser should use. Later edits leave the original [run and report records](/reference/architecture/data-model-and-reporting/) intact.

## Before execution

The local app stores project records in SQLite. The scenario references published Step Definitions and supplies values for each invocation. Test selection resolves the suite and scenarios.

## During execution

AppraiseJS freezes inputs into a run package called a **runtime capsule**. The runner checks prerequisites and starts an execution attempt. Follow progress in **Run cockpit** or inspect technical logs.

## After execution

The report links observed results to the selected scenarios. Compare the [execution lifecycle](/reference/architecture/execution-lifecycle/) with the [report model](/reference/architecture/data-model-and-reporting/) when debugging missing evidence.
