---
title: "Test suites"
description: "Group scenarios that should run together and verify their selection."
---

A suite groups test scenarios you want to run together. For example, a bookstore might keep its home page checks in a suite called **Storefront**.

## Create a suite

In **Workspace**, expand a [module](/build-tests/modules/), choose **Test suites → New suite** and enter a name. Confirm the module and save. You can leave a suite empty while you [draft the first test](/getting-started/creating-tests/).

In Chat, name the module it belongs to:

```text
Create a suite named "Checkout smoke" in module "Checkout"
```

Chat answers: Created the test suite “Checkout smoke”.

<span id="attach-a-case"></span>

## Attach a scenario

Attach the scenario before you [start a Journey](/getting-started/quick-start/#before-you-start-a-journey). Once the project has a Journey, existing scenarios and suites are locked. Put new tests in a new suite.

Edit an existing [test scenario](/build-tests/test-cases/). Under **Test Suites**, select the suite, continue to the flow and save. Check the scenario count in the suite list. A draft does not count as a runnable scenario.

To add several at once from Chat, put each name in quotes:

```text
Add cases "Pay by card", "Pay by invoice" to suite "Checkout smoke" in module "Checkout"
```

## Suite or tag?

Use a suite for tests that belong to one feature. Use a [tag](/build-tests/tags/) for a selection that crosses features, such as the ten tests you run before every release. A test can have both.

## Inspect the selection

Open **Create run → By Test Suites**. Expand the suite and confirm the intended scenarios. When a scenario belongs to multiple suites and a tag selection is ambiguous, choose the suite explicitly. [See the selection dialog](/run-and-analyze/test-runs/).

## Next step

[Run the suite](/run-and-analyze/test-runs/). Afterwards, ask Chat `Check the latest test results for checkout` to see how it did.
