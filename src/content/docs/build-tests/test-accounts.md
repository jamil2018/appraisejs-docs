---
title: "Test accounts"
description: "Test pages behind a sign-in without putting a password in a test."
---

A test you write yourself can sign in to your site. The username and password stay out of the test, so you can share or export it safely.

Use an account made for testing. Never use a real customer’s account or your own.

## Add the sign-in steps

In the [test editor](/getting-started/creating-tests/), start with the page that has the sign-in form:

1. **Navigate to URL** with the path of the page, such as `/login`.
2. [**Fill configured credential**](/reference/step-references/input-steps/#fill-configured-credential) with the locator of the username field.
3. **Fill configured credential** again, with the locator of the password field.
4. A click step for the sign-in button.
5. **Assert text** for something only a signed-in visitor sees.

The last step matters. Without it, a rejected sign-in can look like a pass.

## Provide the account

AppraiseJS looks for the account in two places. The environment comes first.

### In the environment

This works on macOS, Windows and Linux.

1. Open **Settings → Manage environments** and edit the environment.
2. Enter the **Username**. In **Password environment variable**, enter a name such as `APPRAISE_STAGING_PASSWORD`. This is the name of the variable, not the password.
3. Stop AppraiseJS. Set the variable in the same terminal, then start AppraiseJS again.

On macOS or Linux:

```sh
read -rs APPRAISE_STAGING_PASSWORD && export APPRAISE_STAGING_PASSWORD
npm run start
```

In PowerShell:

```powershell
$env:APPRAISE_STAGING_PASSWORD = Read-Host "Password"
npm run start
```

On macOS and Linux, type the password and press **Enter**. It doesn’t show on the screen or stay in your shell history.

### On this computer

On macOS and Windows, you can save the account when you run the test. If the environment has no account, the run form shows **Save a test account for automation**. Enter the **Test username** and **Test password**, then choose **Save test account**.

AppraiseJS keeps it in macOS Keychain or Windows Credential Manager. The account belongs to one project, one environment and that environment’s address. If the address changes, save it again.

## What it doesn’t do

- **It doesn’t sign tests in for you.** Only a test with these steps signs in.
- **It doesn’t apply to Journey tests.** They start signed out. You can sign in so that the assistant can [explore a page](/journeys/what-you-can-check/#sign-in-while-exploring), but the tests don’t inherit that session.
- **It doesn’t cover every sign-in.** A test of a password form says nothing about single sign-on or a code sent by email.

## If the sign-in fails

A report with the label **Environment problem** often means that the account is missing. Check that the variable is set in the terminal that started AppraiseJS, and that its name matches the environment. If the site rejected the account, sign in yourself in a private window to check it.
