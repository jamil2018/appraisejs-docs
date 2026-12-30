---
title: "Limits and safety"
description: "Where AppraiseJS 1.0 needs your attention and which data stays on your computer."
---

Read this page before you rely on AppraiseJS for a team or a release.

## Before you test a real site

- **Full autonomy can allow changes without asking.** Use it only on a test site where every order, payment and deletion is acceptable. Never use it on a live store or with real customer data. [Compare the settings](/getting-started/autonomy/).
- **Exported tests run without your approval.** Journey tests that change data, and other tests that click or press keys, are skipped unless you set `APPRAISE_ALLOW_CHANGES=true`. Set it only for a site where that is safe. [Read about tests that change data](/run-and-analyze/github-actions/#tests-that-change-data).
- Test only sites you own or have permission to test.

## Release status

- AppraiseJS 1.0 isn’t released yet. These docs match [one revision of its development branch](/getting-started/installation/#get-the-matching-version).
- There’s no upgrade from 0.4.0. [See what changed](/getting-started/from-0-4/).

## Tests

- A [first test](/getting-started/quick-start/) checks that a page opens and still has its chosen heading or title.
- A [Journey test](/journeys/what-you-can-check/) starts signed out, opens one page and takes one action at most.
- After a project’s first Journey, its [existing tests are locked](/getting-started/troubleshooting/#an-edit-to-a-saved-test-is-refused). Tests you add later stay editable, and Journeys don’t use them.
- A test that Chat writes is [based on what you say](/chat/write-a-test/#check-what-was-saved), not on the page. AppraiseJS marks it **Not reviewed**.
- During a Journey run, [some requests can’t be sent](/getting-started/autonomy/#what-permission-doesnt-cover) even if you allow them.
- A test that has run can’t be deleted.
- A pass covers only what the test checked. A test of password sign-in says nothing about single sign-on.

## CI export

- The [Playwright export](/run-and-analyze/github-actions/#before-you-export) works for projects with up to 50 saved tests.
- Some tests are [left out](/run-and-analyze/github-actions/#tests-that-are-left-out), such as those with a hover step, a custom step or what looks like a password.
- A Journey missing approved, prepared scenarios blocks the export for the whole project.
- Selenium has no whole-project export. [Download one compatible prepared test](/run-and-analyze/reports/#inspect-the-prepared-source) at a time. On Windows, use the browser download for single files.

## Your computer and your data

- AppraiseJS is for one person on one computer. It accepts connections only from that computer, so don’t expose it to a network.
- Tests, runs and reports are stored on your computer.
- With a connected provider, your messages and relevant project information go to that provider. [See what it receives](/getting-started/providers/#what-the-provider-receives).
- Claude Code and Grok Build don’t work on Linux. Windows can’t isolate them as strictly as macOS. [Compare providers](/getting-started/providers/).

## Teams

- People share tests [through Git](/guides/share-tests-with-git/), each with their own copy of AppraiseJS. There is no shared server. Git records an author. A local approval doesn’t identify the person who accepted it.
- Pull request review keeps draft notes in your browser. With [branch writes enabled](/guides/review-code-changes/#push-a-branch-and-open-a-draft), you can push and open a draft in separate steps. Resolving a competing label creates a local branch. Merge on GitHub.
