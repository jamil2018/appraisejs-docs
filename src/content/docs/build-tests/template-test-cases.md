---
title: "Case Templates"
description: "Reuse the sequence of a scenario while choosing inputs for each test case."
---

If three pages need the same navigation and heading check, save the sequence as a Case Template. Keep each expected heading specific to its page.

## Create the template

In **Dashboard → Quick Actions**, choose **Create Case Template**. Enter a title such as `Page heading check` and describe what should vary. Choose **Add first step**, pick a Step Definition and fill its inputs. Add the assertion and choose **Save**.

## Use it for a case

In a module, open **Test scenarios → New scenario → Use an existing case template**. Pick the template and review the resulting steps. Check the path, locator, expected text and suite for this case. Confirm it appears in the [run selection](/run-and-analyze/test-runs/) before relying on it.
