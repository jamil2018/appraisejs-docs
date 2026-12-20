---
title: "Choose an authoring workflow"
description: "Compare a visual test, a managed Journey and a standalone Playwright test."
---

Start with how you want to review a change. The same heading check can be expressed as a visual scenario, an approved Journey requirement or an assertion in your own repository.

| Workflow | Where you make changes | Where you verify the result |
| --- | --- | --- |
| Manual scenario | Edit steps and locators in Workspace. | Open the run and saved report. |
| Journey preview | Review criteria and scenario proposals with a connected provider. | Check Results in the approved Journey. |
| Standalone Playwright | Edit test code and fixtures in your repository. | Read the output from your runner or CI job. |

## How to decide

Choose [manual authoring](/getting-started/creating-tests/) when the steps are already clear. Choose a [Journey](/getting-started/journey/) when you want to review the scope before preparing tests. Keep framework-specific fixtures in your own test suite when you need direct control over their lifecycle.

A separate run can help diagnose an issue. Only execution linked to the approved Journey can satisfy that Journey’s evidence review.
