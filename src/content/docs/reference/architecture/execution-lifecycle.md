---
title: "Execution lifecycle"
description: "Follow a selected scenario through preparation, execution and report matching."
---

An independent run starts with a saved selection. A Journey run starts from the approved plan for its cycle. Both use a **runtime capsule**, a frozen package of execution inputs.

## Resolve selection

The run records selected scenarios, step versions, locators, environment identity and expected scenario identifiers. Each scenario occurs once in its capsule. For tag selection, an active tagged suite supplies context. When a directly tagged scenario belongs to more than one active suite, select a suite explicitly.

## Start an attempt

AppraiseJS checks prerequisites before running the recorded command. A run can have a pending result while individual steps are already visible. Use the attempt identifier to distinguish progress messages from a final result.

## Match evidence

Compatible Journey scenarios can share a TestRun while retaining separate browser contexts and test results. Matching uses the frozen selection tags even if the report order changes. A failure outside the scenarios can leave verdicts unknown despite passing steps.

Independent runs provide diagnostic evidence. Journey execution also requires its cycle binding and evidence review. For execution limits see the [runtime contract](https://github.com/jamil2018/appraisejs-core/blob/2c147a06a925963ee3922ff11c80aaf002e3b8a2/docs/test-run-runtime.md).
