---
title: "Locator groups"
description: "Keep selectors for one route together and distinguish identical controls on different pages."
---

A locator group gives a set of selectors a page context. The home page and the search page may both have an `h1`, but a change to one shouldn’t change the other.

## Create a group with its first locator

1. In the module, choose **Locators → New locator**.
2. Enter the element name and selector. Under **Group Resolution**, select **Create new group**.
3. Enter `Home page` for **Locator Group Name** and `/` for **Route**. Confirm the selected [module](/build-tests/modules/) and choose **Save Locator**.

To create the group on its own, type it in Chat:

```text
Create a locator group "Cart page" in module "Checkout" for route "/cart"
```

Chat answers: Created the locator group “Cart page” for route /cart.

## A worked example

| Group        | Route               | Locator        | Selector |
| ------------ | ------------------- | -------------- | -------- |
| Home page    | `/`                 | `Page heading` | `h1`     |
| Cart page    | `/cart`             | `Page heading` | `h1`     |
| Confirmation | `/orders/confirmed` | `Page heading` | `h1`     |

All three use the same selector today. If the cart’s heading later becomes an `h2`, you change one locator and the tests for the other two pages stay as they were.

## Reuse a group

For the next element on the same page, choose **Use existing group** and select **Home page**. For a different route such as `/search`, create a group for that page. [Inspect the saved locators](/build-tests/locators/) before changing a shared selector.

## Next step

[Pick an element in Chromium](/build-tests/locators/#pick-an-element-in-chromium) instead of typing its selector.
