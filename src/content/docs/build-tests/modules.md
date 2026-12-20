---
title: "Modules"
description: "Organize suites and locators by the product area they describe."
---

A module groups the tests and locators for one product area. In **Workspace**, choose **+** beside **Modules**. Enter a name, such as `Catalog` for a bookstore. Leave the parent empty for a top-level module and choose **Save**.

## Choose a boundary

Group tests that change together. A catalog page and its search filters might share one module. Checkout usually deserves another because it has its own forms, effects and release checks.

## Find work in a module

Expand the module. Select [Test suites](/build-tests/test-suites/) to group cases, [Test scenarios](/build-tests/test-cases/) to inspect steps or [Locators](/build-tests/locators/) to see which cases use an element. **Runs** and **Reports** narrow execution history to that module.

Use **All scenarios** if a case seems missing. Check the selected project and clear any filters before creating a duplicate.
