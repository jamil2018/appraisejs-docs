---
title: "Step inputs"
description: "Read the difference between a sentence placeholder and a typed editor input."
---

The sentence for **Assert text** contains two `{string}` placeholders. The editor gives those positions different jobs. **target** references a saved locator. **text** is the expected phrase.

## Supply the right type

| Type | What to supply |
| --- | --- |
| locator | Choose a saved element such as **Page heading**. |
| string | Enter the literal text or path, such as `New arrivals` or `/`. |
| boolean | Choose true or false. |
| number | Supply a numeric value in the units specified by the step. |
| json | Follow the selected definition’s structure and validation rules. |

## Read example inputs

Examples illustrate the input format. Replace sample locators and values with ones from your application. For [Assert text](/reference/step-references/assertion-steps/#assert-text), selecting a heading as the target and entering `New arrivals` checks that the heading contains those words. Keep credential values out of ordinary text fields. Use an authorized configured credential where a step specifically requires one.

The suffix in `browser.assertions.text@1` identifies version 1. A later definition can have a different contract. Check the exact version when comparing two cases.

[Browse the catalog](/reference/)
