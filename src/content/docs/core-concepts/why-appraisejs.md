---
title: "Reviewing changes"
description: "Use the original requirement and the observed result to decide whether the application or its test needs to change."
---

A failed assertion records a difference between the expected and observed behavior. The requirement tells you whether that difference was intentional.

## Review a change

In the [Northstar Books walkthrough](/getting-started/northstar/), a bookstore’s home page heading changes from **New arrivals** to **Best sellers**. The [failed step](/getting-started/viewing-reports/#find-the-first-difference) shows that the page loaded and the heading changed.

If the team approved the new wording, revise the expectation and run the test again. If visitors should still see **New arrivals**, report the change as a regression. Keep the original report in either case.

## Choose a workflow

Use [Chat](/getting-started/chat/) to locate related tests. If the expected behavior is clear, [edit the scenario](/build-tests/test-cases/) in Workspace. If the change needs agreement, the [Journey preview](/getting-started/journey/) guides you through reviewing requirements and scenarios with a connected provider. You authorize the run separately.
