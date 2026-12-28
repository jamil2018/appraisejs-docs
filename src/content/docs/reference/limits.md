---
title: "Limits and safety"
description: "Everything AppraiseJS 1.0 can’t do yet, what needs care, and what stays on your computer."
---

Read this page before you rely on AppraiseJS for a team or a release.

## Before you test a real site

- **Full autonomy orders, pays and deletes without asking.** Use it only on a test site where every order, payment and deletion is acceptable. Never use it on a live store or with real customer data. [Compare the settings](/getting-started/autonomy/).
- **Exported tests run without your approval.** Journey tests that change data, and other tests that click or press keys, are skipped unless you set `APPRAISE_ALLOW_CHANGES`. Set it only for a site where that is safe. [Read about tests that change data](/run-and-analyze/github-actions/#tests-that-change-data).
- Test only sites you own or have permission to test.

## Release status

- AppraiseJS 1.0 isn’t released yet. These docs match [one revision of its development branch](/getting-started/installation/#get-the-matching-version).
- Journeys, provider-assisted Chat and Studio are in preview.

## Tests

- A [first test](/getting-started/quick-start/) checks that a page opens and still has its heading, and nothing else.
- A [Journey test](/journeys/what-you-can-check/) starts signed out, opens one page and takes one action at most.
- After a project’s first Journey, its [existing tests are locked](/getting-started/troubleshooting/#an-edit-to-a-saved-test-is-refused). You can still add tests.
- A test that has run can’t be deleted.
- A pass covers only what the test checked. A test of password sign-in says nothing about single sign-on.

## CI export

- The [Playwright export](/run-and-analyze/github-actions/#before-you-export) works for projects with up to 50 saved tests.
- Some tests are [left out](/run-and-analyze/github-actions/#tests-that-are-left-out), such as those with a hover step, a custom step or what looks like a password.
- An unfinished Journey blocks the export for the whole project.
- Selenium has no project export. You can download the source of one prepared test at a time.

## Your computer and your data

- AppraiseJS is for one person on one computer. It accepts connections only from that computer, so don’t expose it to a network.
- Tests, runs and reports are stored on your computer.
- With a connected provider, your messages and relevant project information go to that provider. [See what it receives](/getting-started/providers/#what-the-provider-receives).
- Claude Code and Grok Build don’t work on Linux. Windows can’t isolate them as strictly as macOS. [Compare providers](/getting-started/providers/).

## Teams

- People share tests [through Git](/guides/share-tests-with-git/), each with their own copy of AppraiseJS. There is no shared server.
- Pull request review [reads GitHub](/guides/review-code-changes/#limits) and keeps your notes in your browser.
