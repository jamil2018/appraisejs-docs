---
title: "Test suites"
description: "Group cases that should run together and verify their selection."
---

A suite groups test cases you want to run together. For example, a bookstore might keep its home page checks in a suite called **Storefront**.

## Create a suite

In **Workspace**, expand a [module](/build-tests/modules/), choose **Test suites → New suite** and enter a name. Confirm the module and save. You can leave a suite empty while you [draft the first test](/getting-started/creating-tests/).

## Attach a case

Edit an existing [test case](/build-tests/test-cases/). Under **Test Suites**, select the suite, continue to the flow and save. Check the scenario count in the suite list. A draft does not count as a runnable case.

## Inspect the selection

Open **Create run → By Test Suites**. Expand the suite and confirm the intended cases. When a case belongs to multiple suites and a tag selection is ambiguous, choose the suite explicitly. [See the selection dialog](/run-and-analyze/test-runs/).
