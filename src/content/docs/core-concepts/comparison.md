---
title: "Choose an authoring workflow"
description: "Compare a visual test, a managed Journey and a standalone Playwright test."
---

You can describe the same behavior in the visual editor, review it with an assistant in a Journey or write a test in your repository. The workflow determines where you maintain the check and where you review its results.

| Workflow | Where you make changes | Where you verify the result |
| --- | --- | --- |
| Manual scenario | Edit steps and locators in Workspace. | Open the run and saved report. |
| Journey preview | Review criteria and scenario proposals with a connected provider. | Check Results in the approved Journey. |
| Standalone Playwright | Edit test code and fixtures in your repository. | Read the output from your runner or CI job. |

## How to decide

Choose [manual authoring](/getting-started/creating-tests/) when the steps are already clear. Choose a [Journey](/getting-started/journey/) when you want to review the scope before preparing tests. Keep framework-specific fixtures in your own test suite when you need direct control over their lifecycle.

A separate run can help diagnose an issue. Only execution linked to the approved Journey can satisfy that Journey’s evidence review.
