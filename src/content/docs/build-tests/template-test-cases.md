---
title: "Scenario templates"
description: "Reuse the sequence of a scenario while choosing inputs for each test scenario."
---

If three pages need the same navigation and heading check, save the sequence as a scenario template. Keep each expected heading specific to its page.

Parts of the app still call these **Case Templates**. They’re the same thing.

## Create the template

In **Dashboard → Quick Actions**, choose **Create Case Template**. Enter a title such as `Page heading check` and describe what should vary. Choose **Add first step**, pick a Step Definition and fill its inputs. Add the assertion and choose **Save**.

<span id="use-it-for-a-case"></span>

## Use it for a scenario

In a module, open **Test scenarios → New scenario → Use an existing case template**. Pick the template and review the resulting steps. Check the path, locator, expected text and suite for this scenario. Confirm it appears in the [run selection](/run-and-analyze/test-runs/) before relying on it.

In Chat, name the test and the template:

```text
Create test case "Cart heading" from template "Page heading check"
```

Open the new test and check its inputs before you run it.

## A worked example

One template, three tests:

| Test         | Path                    | Expected heading |
| ------------ | ----------------------- | ---------------- |
| Home heading | `/`                     | `New arrivals`   |
| Cart heading | `/cart`                 | `Your cart`      |
| Book heading | `/books/paper-lanterns` | `Paper Lanterns` |

Each test gets its own copy of the steps. Changing the template later doesn’t change tests you already made from it.

## Keep steps together

To group steps in the template graph, zoom out until the cards are visible. Hold **Shift** and drag around them. Choose **Create flow block**, give it a name and select **Group selected nodes**. New scenarios keep the order and blocks. Review each scenario’s inputs before saving.

## Next step

[Put the tests in a suite](/build-tests/test-suites/) and run them together.
