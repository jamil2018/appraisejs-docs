---
title: "Where changes are saved"
description: "Distinguish authored records, registered definitions and exported files."
---

Use the editor that owns the change. A new expected heading belongs in a scenario. A shared selector belongs in a locator. A reusable operation belongs in the Step Definitions library.

## Source and project records

The [registration command](/reference/operations/sync-and-scripts/) refreshes built-in Step Definitions from the checkout. Human-authored versions go through draft review. Scenario invocations reference a specific published version.

## Run inputs

The runner works from a frozen selection. After changing a record, create another run to capture the new inputs. Preserve the original report for comparison.

## Exported files

An export is a separate distribution of the selected behavior. Editing generated files cannot update the saved scenario or an earlier run. Make the correction in AppraiseJS, verify it in a new run, then produce a fresh export. See the [core export contract](https://github.com/jamil2018/appraisejs-core/blob/2c147a06a925963ee3922ff11c80aaf002e3b8a2/docs/repository-export-runtime.md).
