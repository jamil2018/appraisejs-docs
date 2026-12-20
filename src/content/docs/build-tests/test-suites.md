---
title: "Test suites"
description: "Group cases that should run together and verify their selection."
---

A suite answers a practical question. Which tests should run before we open the storefront?

## Create a suite

Expand **Catalog → Test suites** and choose **New suite**. Name it `Storefront`, select the module if prompted and save. If you’re starting with no cases, add them later in the manual editor.

## Attach a case

Open [Create scenario](/build-tests/test-cases/) from the dashboard or edit an existing case. Under **Test Suites**, select **Storefront**, continue to the flow and save. Return to the suite list to check its scenario count.

## Inspect the selection

Open **Create run → By Test Suites**. Expand the suite and confirm the intended cases. When a case belongs to multiple suites and a tag selection is ambiguous, choose the suite explicitly. [See the selection dialog](/run-and-analyze/test-runs/).
