---
title: Assertions
description: "Choose a check that can catch the mistake you care about. A visible heading can still contain the wrong text."
---

Choose a check that can catch the mistake you care about. A visible heading can still contain the wrong text.

[How to read the inputs](/reference/step-references/step-parameter-conventions/) · [Core catalog](https://github.com/jamil2018/appraisejs-core/tree/8bbf04adead263e818fd866fb74f6044141cdc2b/packages/cucumber-runtime/src/step-definitions)

## Active state assertion

### assert element active

`Then the element {string} should have active status {boolean}`

- `elementName` (locator) e.g. `"example-locator"`
- `isActive` (boolean) e.g. `true`

Definition `browser.active.state.assertion.assert.element.active@1`

## Element property assertion

### Assert accessible

Assert that the resolved target exposes an accessible name and role.

`Then the {string} element should have an accessible name`

- `target` (locator) — Locator reference to inspect. e.g. `"start-button"`

Definition `browser.assertions.accessible@1`

### Assert field value

Assert the exact value of a form control.

`Then the {string} input value should equal {string}`

- `target` (locator) — Locator reference to inspect. e.g. `"title-input"`
- `value` (string) — Expected value. e.g. `"Meditate"`

Definition `browser.assertions.value@1`

### assert element attribute

Assert an element attribute exactly, using an empty string for a missing attribute

`Then the {string} element attribute {string} should equal {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `attribute` (string) e.g. `"example"`
- `expected` (string) e.g. `"example"`

Definition `browser.element.property.assertion.assert.element.attribute@1`

### assert element bounding box

Assert an element bounding-box x, y, width, and height using rounded pixels

`Then the {string} element bounding box should be x {int} y {int} width {int} height {int}`

- `elementName` (locator) e.g. `"example-locator"`
- `x` (number) e.g. `1`
- `y` (number) e.g. `1`
- `width` (number) e.g. `1`
- `height` (number) e.g. `1`

Definition `browser.element.property.assertion.assert.element.bounding.box@1`

### assert element class

Assert whether an element class list contains a class name

`Then the {string} element should {boolean} have class {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `shouldHave` (boolean) e.g. `true`
- `className` (string) e.g. `"example"`

Definition `browser.element.property.assertion.assert.element.class@1`

### assert element count

Assert the number of elements matched by a locator

`Then the {string} locator should match {int} elements`

- `elementName` (locator) e.g. `"example-locator"`
- `expected` (number) e.g. `1`

Definition `browser.element.property.assertion.assert.element.count@1`

### assert element css property

Assert a computed CSS property value for an element

`Then the {string} element css property {string} should equal {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `property` (string) e.g. `"example"`
- `expected` (string) e.g. `"example"`

Definition `browser.element.property.assertion.assert.element.css.property@1`

## Element state assertion

### Assert checked state

Assert the exact checked state of a form control.

`Then the {string} element checked status should be {boolean}`

- `target` (locator) — Locator reference to inspect. e.g. `"complete-checkbox"`
- `checked` (boolean) — Expected checked state. e.g. `true`

Definition `browser.assertions.checked@1`

### assert element attached

Assert whether an element is attached to the DOM

`Then the {string} element attached status should be {boolean}`

- `elementName` (locator) e.g. `"example-locator"`
- `expected` (boolean) e.g. `true`

Definition `browser.element.state.assertion.assert.element.attached@1`

### assert element editable

Assert whether an input or content-editable element is editable

`Then the {string} element editable status should be {boolean}`

- `elementName` (locator) e.g. `"example-locator"`
- `expected` (boolean) e.g. `true`

Definition `browser.element.state.assertion.assert.element.editable@1`

### assert element empty

Assert whether an input value or element text is empty

`Then the {string} element empty status should be {boolean}`

- `elementName` (locator) e.g. `"example-locator"`
- `expected` (boolean) e.g. `true`

Definition `browser.element.state.assertion.assert.element.empty@1`

### assert element enabled

Assert whether an element is enabled for interaction

`Then the {string} element enabled status should be {boolean}`

- `elementName` (locator) e.g. `"example-locator"`
- `expected` (boolean) e.g. `true`

Definition `browser.element.state.assertion.assert.element.enabled@1`

### assert element focused

Assert whether an element currently has document focus

`Then the {string} element focused status should be {boolean}`

- `elementName` (locator) e.g. `"example-locator"`
- `expected` (boolean) e.g. `true`

Definition `browser.element.state.assertion.assert.element.focused@1`

## Visibility assertion

### Assert absent or hidden

Assert that a resolved target is absent from the DOM or not visible.

`Then the {string} element should be hidden or absent`

- `target` (locator) — Locator reference to inspect. e.g. `"error-message"`

Definition `browser.assertions.hidden@1`

### Assert persisted result

Assert that a persisted result is represented by the resolved target.

`Then the persisted {string} element should be visible`

- `target` (locator) — Locator reference containing the persisted result. e.g. `"completion"`

Definition `browser.assertions.persisted@1`

### assert element visible

`Then the visibility status of the {string} element should be {boolean}`

- `elementName` (locator) e.g. `"example-locator"`
- `isVisible` (boolean) e.g. `true`

Definition `browser.assertions.visibility@1`

### Assert visible

Assert that a resolved locator is visible.

`Then the {string} element should be visible`

- `target` (locator) — Locator reference to inspect. e.g. `"confirmation"`

Definition `browser.assertions.visible@1`

## Browser assertion

### Assert no browser errors

Assert that the page emitted no console errors or uncaught page errors during the scenario.

`Then the browser should have no console or page errors`

Definition `browser.assertions.no-console-errors@1`

### Assert no failed network requests

Assert that the page emitted no failed requests or HTTP error responses during the scenario.

`Then the browser should have no failed network requests`

Definition `browser.assertions.no-failed-network-requests@1`

### Assert no horizontal overflow

Assert that the document width fits within the configured viewport.

`Then the page should have no horizontal overflow`

Definition `browser.assertions.no-horizontal-overflow@1`

### assert browser cookie

Assert a browser cookie value for the current page URL

`Then the browser cookie {string} should equal {string}`

- `name` (string) e.g. `"example"`
- `expected` (string) e.g. `"example"`

Definition `browser.browser.assertion.assert.browser.cookie@1`

### assert full url

Assert whether the complete current page URL equals an expected URL

`Then the full page url should equal {string}`

- `expected` (string) e.g. `"example"`

Definition `browser.browser.assertion.assert.full.url@1`

### assert local storage value

Assert a localStorage key value for the current page origin

`Then local storage key {string} should equal {string}`

- `key` (string) e.g. `"example"`
- `expected` (string) e.g. `"example"`

Definition `browser.browser.assertion.assert.local.storage.value@1`

### assert page title

Assert the current browser page title exactly

`Then the page title should equal {string}`

- `expected` (string) e.g. `"example"`

Definition `browser.browser.assertion.assert.page.title@1`

### assert session storage value

Assert a sessionStorage key value for the current page origin

`Then session storage key {string} should equal {string}`

- `key` (string) e.g. `"example"`
- `expected` (string) e.g. `"example"`

Definition `browser.browser.assertion.assert.session.storage.value@1`

### assert url contains

Assert whether the complete current page URL contains expected text

`Then the full page url should contain {string}`

- `expected` (string) e.g. `"example"`

Definition `browser.browser.assertion.assert.url.contains@1`

## Text assertion

### Assert text

Assert that a resolved target contains expected text.

`Then the {string} element should contain the text {string}`

- `target` (locator) — Locator reference to inspect. e.g. `"Page heading"`
- `text` (string) — Expected text. e.g. `"New arrivals"`

In the [recorded bookstore test](/getting-started/viewing-reports/#find-the-first-difference), the locator selects the main heading. The check passes when the heading contains `New arrivals` and fails when the heading reads `Best sellers`.

Definition `browser.assertions.text@1`

### Assert ordered texts

Assert that a reviewed collection locator has exactly the expected text values in document order.

`Then the {string} elements should have ordered texts {string}`

- `target` (locator) — Reviewed collection locator whose text values are compared in document order. e.g. `"inventory-item-names"`
- `expectedTexts` (json) — Ordered array of expected text values. e.g. `["Sauce Labs Backpack","Sauce Labs Bike Light"]`

Definition `browser.assertions.ordered.texts@1`

### assert element contains text

`Then the element {string} should {boolean} contain the text {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `shouldContain` (boolean) e.g. `true`
- `elementText` (string) e.g. `"example"`

Definition `browser.assertions.text-contains@1`

### assert element contains stored variable text

`Then the element {string} should contain the text inside the stored variable {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.text.assertion.assert.element.contains.stored.variable.text@1`

### assert element equals text

`Then the element {string} should {boolean} equal the text {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `shouldEqual` (boolean) e.g. `true`
- `elementText` (string) e.g. `"example"`

Definition `browser.text.assertion.assert.element.equals.text@1`

## Download assertion

### assert download path available

Assert whether a stored local download path is available and non-empty

`Then the downloaded path in variable {string} should be available`

- `variableName` (string) e.g. `"example"`

Definition `browser.download.assertion.assert.download.path.available@1`

### assert downloaded filename

Assert a suggested download filename stored by a download action

`Then the downloaded filename in variable {string} should equal {string}`

- `variableName` (string) e.g. `"example"`
- `expected` (string) e.g. `"example"`

Definition `browser.download.assertion.assert.downloaded.filename@1`

### assert stored download filename

Assert the suggested filename on a stored Playwright download handle

`Then the download in variable {string} should have suggested filename {string}`

- `variableName` (string) e.g. `"example"`
- `expected` (string) e.g. `"example"`

Definition `browser.download.assertion.assert.stored.download.filename@1`

## Navigation assertion

### assert url route equals

`Then the url route should be equal to {string}`

- `route` (string) e.g. `"/books"`

Definition `browser.navigation.assertion.assert.url.route.equals@1`
