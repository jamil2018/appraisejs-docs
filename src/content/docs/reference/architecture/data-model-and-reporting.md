---
title: "Run and report records"
description: "Distinguish the authored scenario, the scenario selected for a run and the result recorded in its report."
---

The [manual bookstore example](/getting-started/manual-testing/) has one saved scenario and two separate results. A count of scenarios answers a different question from a count of executions.

## Authored records

A module groups suites and locator groups. A scenario can belong to more than one suite. Its ordered steps store invocations with exact definition references and inputs. Locator references resolve to project elements.

## Execution records

| Record | What it describes |
| --- | --- |
| `TestRun` | The run identity, environment, browser, worker count, status and result. |
| `TestRunTestCase` | The scenario selected for that particular execution and its outcome. |
| `TestRunLog` | Diagnostic messages associated with the run. |

## Report records

A saved report groups the observed features, scenarios, steps and hooks. Match scenario evidence to the original selection before counting a pass. A missing result leaves the behavior unverified. See [execution lifecycle](/reference/architecture/execution-lifecycle/) for how grouped scenarios are matched.
