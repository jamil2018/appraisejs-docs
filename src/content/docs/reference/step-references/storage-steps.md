---
title: Storage, files and diagnostics
description: "Capture a value before a later step needs it. Use disposable data for cookies, storage and downloads."
---

Capture a value before a later step needs it. Use disposable data for cookies, storage and downloads.

[How to read the inputs](/reference/step-references/step-parameter-conventions/) · [Core catalog](https://github.com/jamil2018/appraisejs-core/tree/8bbf04adead263e818fd866fb74f6044141cdc2b/packages/cucumber-runtime/src/step-definitions)

## Browser state

### clear browser cookies

Clear every cookie in the current browser context

`When the user clears all browser cookies`

Definition `browser.browser.state.clear.browser.cookies@1`

### clear web storage

Clear both localStorage and sessionStorage for the current page origin

`When the user clears local and session storage`

Definition `browser.browser.state.clear.web.storage@1`

### go forward

Navigate forward to the next page in browser history

`When the user goes forward to the next page`

Definition `browser.browser.state.go.forward@1`

### navigate to stored url

Navigate to a URL read from a stored runtime variable

`When the user navigates to the url in variable {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.browser.state.navigate.to.stored.url@1`

### set browser cookie

Set a cookie for the current page URL

`When the user sets the browser cookie {string} to {string}`

- `name` (string) e.g. `"example"`
- `value` (string) e.g. `"example"`

Definition `browser.browser.state.set.browser.cookie@1`

### set local storage value

Set a localStorage key and string value for the current page origin

`When the user sets local storage key {string} to {string}`

- `key` (string) e.g. `"example"`
- `value` (string) e.g. `"example"`

Definition `browser.browser.state.set.local.storage.value@1`

### set session storage value

Set a sessionStorage key and string value for the current page origin

`When the user sets session storage key {string} to {string}`

- `key` (string) e.g. `"example"`
- `value` (string) e.g. `"example"`

Definition `browser.browser.state.set.session.storage.value@1`

### set storage from variable

Set a localStorage key from a stored runtime variable

`When the user sets local storage key {string} from variable {string}`

- `key` (string) e.g. `"example"`
- `variableName` (string) e.g. `"example"`

Definition `browser.browser.state.set.storage.from.variable@1`

### Set viewport size

Set the browser viewport to an exact width and height.

`When the user sets the viewport to width {int} and height {int}`

- `width` (number) — Viewport width in pixels. e.g. `390`
- `height` (number) — Viewport height in pixels. e.g. `844`

Definition `browser.viewport.set@1`

## Store

### store element text

Store an element's text content inside a runtime variable

`When the user stores the {string} element text inside the variable {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.store.store.element.text@1`

### store text input text

Store a text input value inside a runtime variable

`When the user stores the {string} text input value inside the variable {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.store.store.text.input.text@1`

### store textarea text

Store a textarea value inside a runtime variable

`When the user stores the {string} textarea input value inside the variable {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.store.store.textarea.text@1`

## Data diagnostics

### capture page screenshot

Capture a full-page screenshot and store its base64 bytes in a variable

`When the user captures a full page screenshot in variable {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.data.diagnostics.capture.page.screenshot@1`

### log stored variable

Log a stored runtime variable as JSON for test diagnostics

`When the user logs the stored variable {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.data.diagnostics.log.stored.variable@1`

### store current url

Store the current browser page URL in a runtime variable

`When the user stores the current url in variable {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.data.diagnostics.store.current.url@1`

### store element attribute

Store an element attribute value in a runtime variable

`When the user stores attribute {string} from the {string} element in variable {string}`

- `attribute` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.data.diagnostics.store.element.attribute@1`

### store page title

Store the current browser page title in a runtime variable

`When the user stores the page title in variable {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.data.diagnostics.store.page.title@1`

## Downloads

### click and store download

Click an element, wait for its download, and store the Playwright download handle for later save or assertion

`When the user clicks the {string} element and stores the download in {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.downloads.click.and.store.download@1`

### click and wait for download

Click an element, wait for its download, and store the suggested filename and local path

`When the user clicks the {string} element and stores the download filename in {string} and path in {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `filenameVariable` (string) e.g. `"example"`
- `pathVariable` (string) e.g. `"example"`

Definition `browser.downloads.click.and.wait.for.download@1`

### save download to path

Save the most recently captured Playwright download handle to a file path

`When the user saves the download in variable {string} to {string}`

- `downloadVariable` (string) e.g. `"example"`
- `targetPath` (string) e.g. `"example"`

Definition `browser.downloads.save.download.to.path@1`

### wait for download event

Wait for the next download and store its Playwright handle for later save or inspection

`When the user waits for a download and stores it in {string}`

- `variableName` (string) e.g. `"example"`

Definition `browser.downloads.wait.for.download.event@1`

## Structured operations

### run structured locator operation

Run an allowlisted uncommon locator operation with JSON argument array, JSON options object, and {"$stored":"name"} value references; arbitrary JavaScript is forbidden

`When the user runs locator operation {string} on the {string} element with arguments {string} and options {string}`

- `operation` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`
- `argumentsJson` (string) e.g. `"example"`
- `optionsJson` (string) e.g. `"example"`

Definition `browser.structured.operations.run.structured.locator.operation@1`

### run structured page operation

Run an allowlisted uncommon page operation with JSON argument array, JSON options object, and {"$stored":"name"} value references; arbitrary JavaScript is forbidden

`When the user runs page operation {string} with arguments {string} and options {string}`

- `operation` (string) e.g. `"example"`
- `argumentsJson` (string) e.g. `"example"`
- `optionsJson` (string) e.g. `"example"`

Definition `browser.structured.operations.run.structured.page.operation@1`
