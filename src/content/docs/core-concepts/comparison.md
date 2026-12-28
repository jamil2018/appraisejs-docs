---
title: "Authoring workflows"
description: "Compare a visual test, a managed Journey and a standalone Playwright test."
---

An agent, a visual editor and a code file can all describe the same check. The workflow you pick decides who writes the steps, where you change them and where you read the result.

| Workflow                | Who writes the steps        | Where you make changes             | Where you verify the result            |
| ----------------------- | --------------------------- | ---------------------------------- | -------------------------------------- |
| Journey, often in Chat  | Your agent, and you approve | In the Journey, before you approve | The Journey’s results and final report |
| Visual editor           | You                         | Steps and locators in Workspace    | The run and its saved report           |
| Playwright in your repo | You, or a coding agent      | Test code and fixtures             | Output from your runner or CI job      |

## How to decide

- Choose a [Journey](/getting-started/journey/) for most new behavior. The agent does the exploring and the building, and you agree what counts as working before a test exists.
- Choose the [visual editor](/getting-started/creating-tests/) when you know the exact steps, or need something a Journey can’t do yet, such as a [flow with several actions](/journeys/what-you-can-check/).
- Keep Playwright in your repository when you need direct control of fixtures and setup. You can still [export approved tests](/run-and-analyze/github-actions/) next to it.

## The same check, three ways

Take “a visitor who orders Paper Lanterns is told that Paper Lanterns is on its way”:

- **In Chat**, you type that sentence and the page’s address. You then approve one requirement and one scenario.
- **In the editor**, you save a locator for the button and one for the message, then add a navigation step, a click and a text check.
- **In Playwright**, you write a file with the same three calls and review it as code.

A separate run can help diagnose an issue. Only execution linked to the approved Journey can satisfy that Journey’s evidence review.
