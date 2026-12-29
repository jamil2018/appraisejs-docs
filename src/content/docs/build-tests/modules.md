---
title: "Modules"
description: "Organize suites and locators by the product area they describe."
---

A module groups the tests and locators for one product area. In **Workspace**, choose **+** beside **Modules**. Enter a name, such as `Catalog` for a bookstore. Leave the parent empty for a top-level module and choose **Save**.

In Chat, type `Create a module named "Checkout"`.

## Choose a boundary

Group tests that change together. A catalog page and its search filters might share one module. Checkout usually deserves another because it has its own forms, effects and release checks.

For the sample shop, that gives you:

- **Catalog**, with a `Storefront` suite and the locators for the home and book pages.
- **Checkout**, with a `Checkout smoke` suite and the locators for the cart and confirmation pages.

When a checkout change breaks something, you open one module and see its tests, runs and reports together.

## Find work in a module

Expand the module. Select [Test suites](/build-tests/test-suites/) to group scenarios, [Test scenarios](/build-tests/test-cases/) to inspect steps or [Locators](/build-tests/locators/) to see which scenarios use an element. **Runs** and **Reports** narrow execution history to that module.

Use **All scenarios** if a scenario seems missing. Check the selected project and clear any filters before creating a duplicate.

## Next step

[Group the module’s tests into a suite](/build-tests/test-suites/).
