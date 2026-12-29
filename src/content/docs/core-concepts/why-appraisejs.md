---
title: "Reviewing changes"
description: "Use the original requirement and the observed result to decide whether the application or its test needs to change."
---

A failed assertion records a difference between the expected and observed behavior. The requirement tells you whether that difference was intentional.

## Review a change

In the [Northstar Books walkthrough](/getting-started/northstar/), a bookstore’s home page heading changes from **New arrivals** to **Best sellers**. The [failed step](/getting-started/viewing-reports/#find-the-first-difference) shows that the page loaded and the heading changed.

If the team approved the new wording, revise the expectation and run the test again. If visitors should still see **New arrivals**, report the change as a regression. Keep the original report in either case.

## Choose a workflow

Ask [Chat](/chat/failures-and-reruns/) why the test failed. The answer separates what was expected from what the page did, which is the question you need to settle.

- **The app is wrong.** Fix it, then type `Rerun that check`. Review the approved check and type `Allow and rerun` to run it again.
- **The expectation is out of date.** [Edit the scenario](/build-tests/test-cases/) in Workspace, or start a new [Journey](/chat/run-a-journey/) if the test is locked.
- **Nobody is sure.** Look up the original requirement in [Project knowledge](/journeys/reports/#find-a-requirement-later) and take it to the person who owns the feature.
