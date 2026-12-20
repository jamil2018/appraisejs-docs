---
title: Input and keyboard
description: "Choose a step that matches the control. A dropdown label is the visible text, while its value can be a different string."
---

Choose a step that matches the control. A dropdown label is the visible text, while its value can be a different string.

[How to read the inputs](/reference/step-references/step-parameter-conventions/) · [Core catalog](https://github.com/jamil2018/appraisejs-core/tree/8bbf04adead263e818fd866fb74f6044141cdc2b/packages/cucumber-runtime/src/step-definitions)

## Forms

### choose radio control

Check a radio button or radio control element

`When the user chooses the {string} radio control`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.forms.choose.radio.control@1`

### fill content editable element

Fill a contenteditable rich-text element with text

`When the user fills the content editable {string} element with {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `value` (string) e.g. `"example"`

Definition `browser.forms.fill.content.editable.element@1`

### fill date input

Fill a date or datetime input with an ISO-compatible value

`When the user fills the {string} date input with {string}`

- `elementName` (locator) e.g. `"example-locator"`
- `value` (string) e.g. `"example"`

Definition `browser.forms.fill.date.input@1`

### select dropdown option by index

Select a dropdown option using its zero-based index

`When the user selects option index {int} from the {string} dropdown`

- `index` (number) e.g. `1`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.forms.select.dropdown.option.by.index@1`

### select dropdown option by label

Select a dropdown option using its visible label text

`When the user selects label {string} from the {string} dropdown`

- `label` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.forms.select.dropdown.option.by.label@1`

### select dropdown option by value

Select a dropdown option using its HTML value

`When the user selects value {string} from the {string} dropdown`

- `value` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.forms.select.dropdown.option.by.value@1`

### upload file

Upload a local file path through a file input element

`When the user uploads the file {string} through the {string} input`

- `filePath` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.forms.upload.file@1`

### upload stored file

Upload a file path read from a stored runtime variable

`When the user uploads the file path in variable {string} through the {string} input`

- `variableName` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.forms.upload.stored.file@1`

## Input

### Fill field

Replace a field value through a resolved locator.

`When the user fills in the {string} input field with value {string}`

- `target` (locator) — Locator reference to fill. e.g. `"title-input"`
- `value` (string) — Value to enter. e.g. `"Meditate"`

Definition `browser.forms.fill@1`

### Fill configured credential

Fill a field with the credential resolved from the selected environment at runtime.

`When the user fills the {string} field with the configured environment credential`

- `target` (locator) — Locator reference for the credential field. e.g. `"password-input"`

Definition `browser.forms.fill.configured.credential@1`

### check

`When the user checks the {string} checkbox`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.input.check@1`

### clear

`When the user clears the {string} field`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.input.clear@1`

### fill input with stored value

`When the user fills in the {string} input with data from the stored variable {string}`

- `fieldName` (locator) e.g. `"example-locator"`
- `variableName` (string) e.g. `"example"`

Definition `browser.input.fill.input.with.stored.value@1`

### select dropdown option

`When the user selects the {string} option of the {string} dropdown`

- `optionName` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.input.select.dropdown.option@1`

### uncheck

`When the user unchecks the {string} checkbox`

- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.input.uncheck@1`

## Keyboard

### hold keyboard key down

Hold a keyboard key down until a matching key-up step is used

`When the user holds the {string} keyboard key down`

- `key` (string) e.g. `"example"`

Definition `browser.keyboard.hold.keyboard.key.down@1`

### Press keyboard key

Press a portable Playwright keyboard key or chord.

`When the user presses the keyboard shortcut {string}`

- `key` (string) — Key or chord such as Tab, Enter, or Shift+Tab. e.g. `"Tab"`

Definition `browser.keyboard.press@1`

### press key on element

Press one key or a Playwright key combination while an element is targeted

`When the user presses the {string} key on the {string} element`

- `key` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`

Definition `browser.keyboard.press.key.on.element@1`

### release keyboard key

Release a keyboard key that was held down

`When the user releases the {string} keyboard key`

- `key` (string) e.g. `"example"`

Definition `browser.keyboard.release.keyboard.key@1`

### type text sequentially

Type text into an element one key at a time with a delay in milliseconds

`When the user types {string} sequentially into the {string} element with delay {int} milliseconds`

- `value` (string) e.g. `"example"`
- `elementName` (locator) e.g. `"example-locator"`
- `delay` (number) e.g. `1`

Definition `browser.keyboard.type.text.sequentially@1`
