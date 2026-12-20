---
title: Click and pointer actions
description: "Use a saved locator for a button or link. Reach for coordinates only when the position itself is part of the check."
---

Use a saved locator for a button or link. Reach for coordinates only when the position itself is part of the check.

[How to read the inputs](/reference/step-references/step-parameter-conventions/) · [Core catalog](https://github.com/jamil2018/appraisejs-core/tree/8bbf04adead263e818fd866fb74f6044141cdc2b/packages/cucumber-runtime/src/step-definitions)

## Click

### double click

`When the user double clicks on the {string} element`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.click.double.click@1`

### right click

`When the user right clicks on the {string} element`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.click.right.click@1`

### Click element

Click a resolved locator target.

`When the user clicks on the {string} element`

- `target` (locator) — Locator reference to click. e.g. `"submit-button"`

Definition `browser.mouse.click@1`

## Pointer

### Focus element

Move keyboard focus to a resolved locator.

`When the user focuses the {string} element`

- `target` (locator) — Locator reference to focus. e.g. `"title-input"`

Definition `browser.keyboard.focus@1`

### blur element

Remove keyboard focus from an element

`When the user blurs the {string} element`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.pointer.blur.element@1`

### capture element screenshot

Capture an element screenshot and store its base64 bytes in a variable

`When the user captures a screenshot of the {string} element in the variable {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.pointer.capture.element.screenshot@1`

### click element coordinates

Click an x and y coordinate relative to a locator element

`When the user clicks coordinates x {int} and y {int} inside the {string} element`

- `x` (number) e.g. `1`
- `y` (number) e.g. `1`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.pointer.click.element.coordinates@1`

### click page coordinates

Click an exact x and y page coordinate with the mouse pointer

`When the user clicks page coordinates x {int} and y {int}`

- `x` (number) e.g. `1`
- `y` (number) e.g. `1`

Definition `browser.pointer.click.page.coordinates@1`

### drag element to element

Drag a source locator and drop it onto a target locator

`When the user drags the {string} element onto the {string} element`

- `sourceName` (locator) e.g. `"example-locator"`
- `targetName` (locator) e.g. `"example-locator"`

Definition `browser.pointer.drag.element.to.element@1`

### force click element

Force click an element when actionability checks must be bypassed deliberately

`When the user force clicks the {string} element`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.pointer.force.click.element@1`

### scroll element into view

Scroll until the target element is inside the viewport

`When the user scrolls the {string} element into view`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.pointer.scroll.element.into.view@1`

### scroll page by offset

Scroll the page horizontally and vertically by pixel offsets

`When the user scrolls the page by x {int} and y {int}`

- `x` (number) e.g. `1`
- `y` (number) e.g. `1`

Definition `browser.pointer.scroll.page.by.offset@1`
