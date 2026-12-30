---
title: "Tags"
description: "Select a cross-section of test scenarios across suites."
---

Use a tag when a run should cut across modules. For example, a smoke run might include a bookstore’s home page heading and a checkout check.

## Create and attach a tag

Open the [local tag form](http://127.0.0.1:3000/tags/create) with your project selected. Enter `Smoke` as the name and `@smoke` as the expression. Choose **Save**. An expression is one word that starts with `@`, with no spaces.

AppraiseJS trims spaces around the name and expression before checking for duplicates. If a save is interrupted, check the tag list before retrying.

Or type it in Chat:

```text
Create a tag named "Smoke" with expression @smoke
```

Chat answers: Created the tag “Smoke” with expression @smoke.

In the test scenario editor select **Smoke** under **Filter Tags**. Continue and save the scenario. You can also tag a suite when all its scenarios belong in that selection.

## A worked example

| Test                       | Suite          | Tagged `@smoke`? |
| -------------------------- | -------------- | ---------------- |
| Visitors see New arrivals  | Storefront     | Yes              |
| Search finds a title       | Storefront     | No               |
| Cart shows the added book  | Checkout smoke | Yes              |
| Discount code lowers total | Checkout smoke | No               |

A run of `@smoke` includes two tests from two features. If you select two tags, the run includes every test that has either one, not only tests that have both.

## Check the scope

In **Create run**, choose **By Tags** and select the tag. Check the selection before starting. If one directly tagged scenario belongs to several active suites, choose [By Test Suites](/run-and-analyze/test-runs/) to identify the intended suite.

## Next step

[Start a run by tag](/run-and-analyze/test-runs/#select-the-scope). For a check on every push, [export the project to GitHub Actions](/run-and-analyze/github-actions/).
