---
title: "Runtime diagnostics"
description: "Identify which local run resource provides progress, logs, diagnostics or artifacts."
---

Start with **Test Run Details** and record the run ID, selected project and attempt. The local UI uses several resources under `/api/test-runs/[runId]/`. Use the run ID shown in the details when correlating logs. The address bar can contain a different record identifier.

## Find the right resource

| Route suffix | Purpose |
| --- | --- |
| `progress` | Progress updates for the run cockpit. |
| `logs` | Technical log stream for an active run. |
| `diagnostics` | Run diagnostics for investigating evidence issues. |
| `trace/[testCaseId]` | Trace viewer for an eligible recorded case. |
| `download` | Available run artifacts. |

Keep the server on loopback. These are internal application routes and require the correct project context. Use **View technical logs** or **Download recorded run artifacts** for normal troubleshooting.

## Missing artifacts

An interrupted stream can leave the UI behind the saved state. Reopen the run and compare its status with the report. Verified Journey designs use anonymous Chromium and do not supply traces or screenshots. Check the [runtime evidence rules](https://github.com/jamil2018/appraisejs-core/blob/f83734bce43995b33713001715620cc1e08251cb/docs/test-run-runtime.md) before assuming an artifact is missing.
