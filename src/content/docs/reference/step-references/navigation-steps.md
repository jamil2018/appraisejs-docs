---
title: Navigation and tabs
description: "Use / to open the selected environment’s home page. Check the active tab after a popup opens."
---

Use / to open the selected environment’s home page. Check the active tab after a popup opens.

[How to read the inputs](/reference/step-references/step-parameter-conventions/) · [Core catalog](https://github.com/jamil2018/appraisejs-core/tree/8bbf04adead263e818fd866fb74f6044141cdc2b/packages/cucumber-runtime/src/step-definitions)

## Navigation

### go back

`When the user goes back to the previous page`

Definition `browser.navigation.go.back@1`

### Navigate to URL

Navigate to an absolute or environment-relative URL.

`When the user navigates to the {string} url`

- `url` (string) — Destination URL. e.g. `"/"`

Definition `browser.navigation.goto@1`

### navigate to environment base url

Navigate to the base url of the selected environment

`When the user navigates to the base url of the selected environment`

Definition `browser.navigation.navigate.to.environment.base.url@1`

### Reload page

Reload the current browser page.

`When the user reloads the page`

Definition `browser.navigation.reload@1`

## Tabs frames dialogs

### accept next dialog

Accept the next browser alert, confirm, or prompt dialog

`When the user accepts the next browser dialog`

Definition `browser.tabs.frames.dialogs.accept.next.dialog@1`

### answer next prompt dialog

Accept the next browser prompt dialog with supplied text

`When the user answers the next browser prompt with {string}`

- `value` (string) e.g. `"example"`

Definition `browser.tabs.frames.dialogs.answer.next.prompt.dialog@1`

### click and switch to popup

Click an element, wait for a popup tab, and switch the active page to it

`When the user clicks the {string} element and switches to the opened popup`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.tabs.frames.dialogs.click.and.switch.to.popup@1`

### click element inside frame

Click a locator inside an iframe resolved from the shared locator library

`When the user clicks the {string} element inside the {string} frame`

- `elementName` (locator) e.g. `"example-locator"`
- `frameName` (locator) e.g. `"example-locator"`

Definition `browser.tabs.frames.dialogs.click.element.inside.frame@1`

### close current browser tab

Close the current tab and switch to the last remaining browser tab

`When the user closes the current browser tab`

Definition `browser.tabs.frames.dialogs.close.current.browser.tab@1`

### dismiss next dialog

Dismiss the next browser alert, confirm, or prompt dialog

`When the user dismisses the next browser dialog`

Definition `browser.tabs.frames.dialogs.dismiss.next.dialog@1`

### fill element inside frame

Fill a locator inside an iframe resolved from the shared locator library

`When the user fills the {string} element inside the {string} frame with {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `frameName` (locator) e.g. `"example-locator"`
- `value` (string) e.g. `"example"`

Definition `browser.tabs.frames.dialogs.fill.element.inside.frame@1`

### switch browser tab

Switch to a browser tab or popup using its zero-based index

`When the user switches to browser tab {int}`

- `index` (number) e.g. `1`

Definition `browser.tabs.frames.dialogs.switch.browser.tab@1`
