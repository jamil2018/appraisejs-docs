---
title: "Step Definitions"
description: "Choose a versioned action or assertion from the published library."
---

A Step Definition describes one operation and the inputs it accepts. In a scenario, an invocation pairs a specific version with your values. For the [sample bookstore](/getting-started/quick-start/), [Navigate to URL](/reference/step-references/navigation-steps/#navigate-to-url) takes `/` and [Assert text](/reference/step-references/assertion-steps/#assert-text) takes the heading locator and `New arrivals`.

## What a test looks like in steps

The check that catches the bug in the [sample shop](/getting-started/journey/) needs only a few:

| Step                                                                            | Inputs                                                | Why                            |
| ------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------ |
| [Navigate to URL](/reference/step-references/navigation-steps/#navigate-to-url) | `/books/paper-lanterns`                               | Start on the book’s page       |
| A click step from the [step reference](/reference/#find-a-step)                 | The locator for the order button                      | Do what the visitor does       |
| [Assert text](/reference/step-references/assertion-steps/#assert-text)          | The message’s locator, `Paper Lanterns is on its way` | Check what the visitor is told |

The last step is the one that matters. Without a check at the end, a test passes whenever the click works, even if the page says something wrong.

## Find a published step

Open the [local Step Definitions library](http://127.0.0.1:3000/step-definitions) with your project selected. Filter by category and compare the readable sentence, input count and version. In **Scenario flow**, use the plus control and select that definition. Check the inputs on the [test scenario](/build-tests/test-cases/#edit-the-flow) before [running a saved scenario](/run-and-analyze/test-runs/).

## Change a behavior

Published versions are immutable. For a human-authored definition, create a new version draft, validate its inputs and review the preview before publishing. Source-managed definitions change with the source release. Existing scenarios retain their exact references.

[See the library and draft editor](/reference/operations/install-template-steps-with-cli/) or [browse the step catalog](/reference/).

## Next step

[Write a two-step test](/getting-started/creating-tests/), or [save a sequence you use often](/build-tests/template-test-cases/).
