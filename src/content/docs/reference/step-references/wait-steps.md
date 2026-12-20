---
title: Waits and synchronization
description: "Wait for the state the next step depends on. A fixed delay can finish before a slow request returns."
---

Wait for the state the next step depends on. A fixed delay can finish before a slow request returns.

[How to read the inputs](/reference/step-references/step-parameter-conventions/) · [Core catalog](https://github.com/jamil2018/appraisejs-core/tree/8bbf04adead263e818fd866fb74f6044141cdc2b/packages/cucumber-runtime/src/step-definitions)

## Synchronization

### wait for dialog

Wait for the next browser dialog and store its message in a runtime variable

`When the user waits for a dialog and stores its message in {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.synchronization.wait.for.dialog@1`

### wait for element state

Wait for an element to become attached, detached, visible, or hidden

`When the user waits for the {string} element state to be {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `state` (string) e.g. `"visible"`

Definition `browser.synchronization.wait.for.element.state@1`

### wait for element text

Wait until an element contains expected text

`When the user waits for the {string} element to contain text {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `expectedText` (string) e.g. `"example"`

Definition `browser.synchronization.wait.for.element.text@1`

### wait for input value

Wait until an input element equals an expected value

`When the user waits for the {string} input value to equal {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `expectedValue` (string) e.g. `"example"`

Definition `browser.synchronization.wait.for.input.value@1`

### wait for load state

Wait for load, domcontentloaded, or networkidle page state

`When the user waits for page load state {string}`

- `state` (string) e.g. `"domcontentloaded"`

Definition `browser.synchronization.wait.for.load.state@1`

### wait for popup

Wait for a popup event and store the opened page in a runtime variable

`When the user waits for a popup and stores it in {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.synchronization.wait.for.popup@1`

### wait for request

Wait for an outgoing HTTP request whose URL contains expected text

`When the user waits for a request url containing {string}`

- `urlPart` (string) e.g. `"example"`

Definition `browser.synchronization.wait.for.request@1`

### wait for response

Wait for an HTTP response whose URL contains text and status equals the expected code

`When the user waits for a response url containing {string} with status {int}`

- `urlPart` (string) e.g. `"/books"`
- `status` (number) e.g. `200`

Definition `browser.synchronization.wait.for.response@1`

### wait for url

Wait until the current URL contains expected text

`When the user waits for the url to contain {string}`

- `expected` (string) e.g. `"example"`

Definition `browser.synchronization.wait.for.url@1`

## Wait

### wait for element

Wait for an element to become visible

`When the user waits for the element {string} to become visible`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.wait.wait.for.element@1`

### wait for element to disappear

Wait for an element to become hidden or detached

`When the user waits for the {string} element to disappear`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.wait.wait.for.element.to.disappear@1`

### wait for url route

Wait for the current URL path to match a route

`When the user waits for the route {string} to be loaded`

- `route` (string) e.g. `"/books"`

Definition `browser.wait.wait.for.url.route@1`

### Wait for duration

Wait for a bounded number of seconds.

`When the user waits for {int} seconds`

- `duration` (number) — Duration in seconds. e.g. `1`

Definition `browser.waits.duration@1`

### Wait for page

Wait for the current page load state.

`When the user waits for the current page to be loaded`

Definition `browser.waits.page-ready@1`

### Wait with timeout

Wait using a bounded millisecond timeout.

`When the user waits for {int} milliseconds`

- `timeout` (number) — Timeout in milliseconds. e.g. `1000`

Definition `browser.waits.timeout@1`
