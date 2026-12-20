// Run from the docs root with a trusted, installed core checkout as the argument.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const cwd = process.argv[2];
if (!cwd) throw new Error("Pass the path to an AppraiseJS core checkout.");
const revision = execFileSync("git", ["rev-parse", "HEAD"], {
  cwd,
  encoding: "utf8",
}).trim();
const steps = JSON.parse(
  execFileSync(
    process.execPath,
    [
      "--import",
      "tsx",
      "--input-type=module",
      "-e",
      "import {builtInStepDefinitions} from './packages/cucumber-runtime/src/step-definitions/index.ts';console.log(JSON.stringify(builtInStepDefinitions))",
    ],
    { cwd, encoding: "utf8", maxBuffer: 8_000_000 },
  ),
);
const pages = [
  [
    "click",
    "Click and pointer actions",
    ["click", "pointer"],
    "Use a saved locator for a button or link. Reach for coordinates only when the position itself is part of the check.",
  ],
  [
    "input",
    "Input and keyboard",
    ["forms", "input", "keyboard"],
    "Choose a step that matches the control. A dropdown label is the visible text, while its value can be a different string.",
  ],
  [
    "navigation",
    "Navigation and tabs",
    ["navigation", "tabs frames dialogs"],
    "Use / to open the selected environment’s home page. Check the active tab after a popup opens.",
  ],
  [
    "wait",
    "Waits and synchronization",
    ["synchronization", "wait"],
    "Wait for the state the next step depends on. A fixed delay can finish before a slow request returns.",
  ],
  [
    "storage",
    "Storage, files and diagnostics",
    [
      "browser state",
      "store",
      "data diagnostics",
      "downloads",
      "structured operations",
    ],
    "Capture a value before a later step needs it. Use disposable data for cookies, storage and downloads.",
  ],
  [
    "hover",
    "Hover",
    ["hover"],
    "Hover over a menu trigger, then check that its submenu appears with a visibility assertion.",
  ],
  [
    "random-data",
    "Random data",
    ["random data"],
    "Generate the value once. Reuse the stored variable when checking what the page saved.",
  ],
  [
    "assertion",
    "Assertions",
    [
      ...new Set(
        steps
          .map((d) => d.human.groupId)
          .filter((g) => g.endsWith("assertion")),
      ),
    ],
    "Choose a check that can catch the mistake you care about. A visible heading can still contain the wrong text.",
  ],
];
const code = (value) => "`" + value + "`";
function entry({ identity, intent, human, inputs, agent }) {
  const lines = ["### " + intent.title];
  // Older definitions repeat the signature and field names as descriptions.
  if (!intent.description.startsWith("Template step "))
    lines.push(intent.description);
  lines.push(
    code(human.keywordCompatibility.join(" / ") + " " + human.signature.trim()),
  );
  if (inputs.length) {
    const example = agent.examples[0]?.inputs ?? {};
    const fields = inputs.map(({ name, type, required, description }) => {
      const hint = description.includes(" used by ") ? "" : " — " + description;
      const sample = Object.hasOwn(example, name)
        ? " e.g. " + code(JSON.stringify(example[name]))
        : "";
      return (
        "- " +
        code(name) +
        " (" +
        type +
        (required ? "" : ", optional") +
        ")" +
        hint +
        sample
      );
    });
    lines.push(fields.join("\n"));
  }
  lines.push("Definition " + code(identity.id + "@" + identity.version));
  return lines.join("\n\n");
}
const output = new Map();
for (const [slug, title, groups, intro] of pages) {
  const sections = [
    [
      "---",
      "title: " + title,
      "description: " + JSON.stringify(intro),
      "---",
    ].join("\n"),
    intro,
    "[How to read the inputs](/reference/step-references/step-parameter-conventions/) · [Core catalog](https://github.com/jamil2018/appraisejs-core/tree/" +
      revision +
      "/packages/cucumber-runtime/src/step-definitions)",
  ];
  for (const group of groups) {
    const matches = steps.filter((d) => d.human.groupId === group);
    if (!matches.length) throw new Error("Empty group " + group);
    if (groups.length > 1)
      sections.push("## " + group[0].toUpperCase() + group.slice(1));
    for (const step of matches) {
      const text = entry(step);
      sections.push(groups.length > 1 ? text : text.slice(1));
    }
  }
  output.set(slug, sections.join("\n\n") + "\n");
}
for (const step of steps) {
  if (
    pages.filter(([, , groups]) => groups.includes(step.human.groupId))
      .length !== 1
  )
    throw new Error("Check grouping for " + step.identity.id);
}
for (const [slug, body] of output)
  writeFileSync(
    "src/content/docs/reference/step-references/" + slug + "-steps.md",
    body,
  );
console.log("Wrote", steps.length, "definitions across", output.size, "pages.");
