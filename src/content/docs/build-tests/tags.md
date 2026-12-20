---
title: "Tags"
description: "Select a cross-section of test cases across suites."
---

Use a tag when a run should cut across modules. For example, a smoke run might include a bookstore’s home page heading and a checkout check.

## Create and attach a tag

Open the [local tag form](http://127.0.0.1:3000/tags/create) with your project selected. Enter `Smoke` as the name and `@smoke` as the expression. Choose **Save**.

In the test case editor select **Smoke** under **Filter Tags**. Continue and save the case. You can also tag a suite when all its cases belong in that selection.

## Check the scope

In **Create run**, choose **By Tags** and select the tag. Check the selection before starting. If one directly tagged case belongs to several active suites, choose [By Test Suites](/run-and-analyze/test-runs/) to identify the intended suite.
