---
title: "Locator groups"
description: "Keep selectors for one route together and distinguish identical controls on different pages."
---

A locator group gives a set of selectors a page context. The home page and the search page may both have an `h1`, but a change to one shouldn’t change the other.

## Create a group with its first locator

1. In the module, choose **Locators → New locator**.
2. Enter the element name and selector. Under **Group Resolution**, select **Create new group**.
3. Enter `Home page` for **Locator Group Name** and `/` for **Route**. Confirm the selected [module](/build-tests/modules/) and choose **Save Locator**.

## Reuse a group

For the next element on the same page, choose **Use existing group** and select **Home page**. For a different route such as `/search`, create a group for that page. [Inspect the saved locators](/build-tests/locators/) before changing a shared selector.
