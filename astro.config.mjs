// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";

import tailwindcss from "@tailwindcss/vite";
import starlightNomnoml from "./src/plugins/starlight-nomnoml";

const rawSiteUrl =
  process.env.SITE_URL ??
  process.env.PUBLIC_SITE_URL ??
  process.env.URL ??
  "https://appraisejs-docs.vercel.app";
const site = rawSiteUrl.startsWith("http")
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    starlight({
      plugins: [starlightNomnoml()],
      title: "AppraiseJS",
      favicon: "/docs/favicon.svg",
      logo: {
        light: "./src/assets/docs/logo-light.svg",
        dark: "./src/assets/docs/logo-dark.svg",
        alt: "",
      },
      description:
        "AppraiseJS is an operating system for quality engineering. Author, review and run end-to-end tests with your AI agents, and see exactly what each test checks.",
      customCss: [
        "./src/styles/theme.css",
        "./src/styles/global.css",
        "./src/styles/custom.css",
        "./src/styles/docs-layout.css",
      ],
      components: {
        Sidebar: "./src/components/overrides/Sidebar.astro",
        PageTitle: "./src/components/overrides/PageTitle.astro",
        Head: "./src/components/overrides/Head.astro",
        Header: "./src/components/overrides/Header.astro",
      },
      head: [
        {
          tag: "meta",
          attrs: {
            name: "robots",
            content:
              "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
          },
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/jamil2018/appraisejs-core",
        },
      ],
      sidebar: [
        {
          label: "Get started",
          collapsed: true,
          items: [
            {
              label: "What is AppraiseJS?",
              link: "/getting-started/overview/",
            },
            { label: "Install", link: "/getting-started/installation/" },
            {
              label: "Run your first Journey",
              link: "/getting-started/journey/",
            },
            {
              label: "Fix, rerun and close it",
              link: "/getting-started/finish-journey/",
            },
            {
              label: "Register your app",
              link: "/getting-started/onboarding/",
            },
            {
              label: "Connect an AI provider",
              link: "/getting-started/providers/",
            },
            {
              label: "Find your way around",
              link: "/getting-started/workspace-tour/",
            },
            {
              label: "What changed from 0.4.0",
              link: "/getting-started/from-0-4/",
            },
            { label: "Find a guide", link: "/guides/" },
          ],
        },
        {
          label: "Work in Chat",
          collapsed: true,
          items: [
            { label: "What Chat can do", link: "/getting-started/chat/" },
            { label: "Run a Journey from Chat", link: "/chat/run-a-journey/" },
            {
              label: "Ask Chat to write a test",
              link: "/chat/write-a-test/",
            },
            {
              label: "Failures and reruns",
              link: "/chat/failures-and-reruns/",
            },
            { label: "Messages Chat understands", link: "/chat/commands/" },
          ],
        },
        {
          label: "Journeys",
          collapsed: true,
          items: [
            { label: "How Journeys work", link: "/journeys/" },
            {
              label: "What a Journey can check",
              link: "/journeys/what-you-can-check/",
            },
            { label: "Autonomy", link: "/getting-started/autonomy/" },
            { label: "Journey Reports", link: "/journeys/reports/" },
          ],
        },
        {
          label: "Write tests yourself",
          collapsed: true,
          items: [
            {
              label: "Check one page quickly",
              link: "/getting-started/quick-start/",
            },
            {
              label: "Write a test step by step",
              link: "/getting-started/creating-tests/",
            },
            {
              label: "Run a saved test",
              link: "/getting-started/running-tests/",
            },
            {
              label: "Read the report",
              link: "/getting-started/viewing-reports/",
            },
            {
              label: "Compare two runs",
              link: "/getting-started/manual-testing/",
            },
            {
              label: "Northstar Books walkthrough",
              link: "/getting-started/northstar/",
            },
          ],
        },
        {
          label: "Build tests",
          collapsed: true,
          items: [
            { label: "Overview", link: "/build-tests/" },
            { label: "Test scenarios", link: "/build-tests/test-cases/" },
            {
              label: "Set up a project",
              items: [
                {
                  label: "Project settings",
                  link: "/run-and-analyze/settings/",
                },
                { label: "Environments", link: "/build-tests/environments/" },
                {
                  label: "Test accounts",
                  link: "/build-tests/test-accounts/",
                },
                { label: "Modules", link: "/build-tests/modules/" },
              ],
            },
            {
              label: "Organize tests",
              items: [
                { label: "Test suites", link: "/build-tests/test-suites/" },
                { label: "Tags", link: "/build-tests/tags/" },
              ],
            },
            {
              label: "Find page elements",
              items: [
                { label: "Locators", link: "/build-tests/locators/" },
                {
                  label: "Locator groups",
                  link: "/build-tests/locator-groups/",
                },
              ],
            },
            {
              label: "Reuse steps and tests",
              items: [
                {
                  label: "Step definitions",
                  link: "/build-tests/template-steps/",
                },
                {
                  label: "Step categories",
                  link: "/build-tests/template-step-groups/",
                },
                {
                  label: "Scenario templates",
                  link: "/build-tests/template-test-cases/",
                },
              ],
            },
          ],
        },
        {
          label: "Run and review",
          collapsed: true,
          items: [
            { label: "Overview", link: "/run-and-analyze/" },
            { label: "Test runs", link: "/run-and-analyze/test-runs/" },
            { label: "Reports", link: "/run-and-analyze/reports/" },
            {
              label: "Investigate a failure",
              link: "/getting-started/troubleshooting/",
            },
            {
              label: "Decide what to retest",
              link: "/guides/decide-what-to-retest/",
            },
            { label: "Dashboard", link: "/run-and-analyze/dashboard/" },
          ],
        },
        {
          label: "CI and teamwork",
          collapsed: true,
          items: [
            {
              label: "Run tests in GitHub Actions",
              link: "/run-and-analyze/github-actions/",
            },
            {
              label: "Share tests through Git",
              link: "/guides/share-tests-with-git/",
            },
            {
              label: "Review code changes",
              link: "/guides/review-code-changes/",
            },
          ],
        },
        {
          label: "Concepts",
          collapsed: true,
          items: [
            { label: "Projects, tests and runs", link: "/core-concepts/" },
            {
              label: "Reviewing changes",
              link: "/core-concepts/why-appraisejs/",
            },
            {
              label: "Authoring workflows",
              link: "/core-concepts/comparison/",
            },
            {
              label: "From a scenario to a report",
              link: "/core-concepts/architecture-overview/",
            },
            { label: "Glossary", link: "/core-concepts/glossary/" },
          ],
        },
        {
          label: "Reference",
          collapsed: true,
          items: [
            { label: "Reference index", link: "/reference/" },
            { label: "Limits and safety", link: "/reference/limits/" },
            {
              label: "Built-in steps",
              collapsed: true,
              items: [
                {
                  label: "Step inputs",
                  link: "/reference/step-references/step-parameter-conventions/",
                },
                {
                  label: "Click and pointer actions",
                  link: "/reference/step-references/click-steps/",
                },
                {
                  label: "Input and keyboard",
                  link: "/reference/step-references/input-steps/",
                },
                {
                  label: "Navigation and tabs",
                  link: "/reference/step-references/navigation-steps/",
                },
                {
                  label: "Waits and synchronization",
                  link: "/reference/step-references/wait-steps/",
                },
                {
                  label: "Storage, files and diagnostics",
                  link: "/reference/step-references/storage-steps/",
                },
                {
                  label: "Hover",
                  link: "/reference/step-references/hover-steps/",
                },
                {
                  label: "Random data",
                  link: "/reference/step-references/random-data-steps/",
                },
                {
                  label: "Assertions",
                  link: "/reference/step-references/assertion-steps/",
                },
              ],
            },
            {
              label: "Runtime and data",
              collapsed: true,
              items: [
                {
                  label: "Execution lifecycle",
                  link: "/reference/architecture/execution-lifecycle/",
                },
                {
                  label: "Where changes are saved",
                  link: "/reference/architecture/synchronization-pipeline/",
                },
                {
                  label: "Run and report records",
                  link: "/reference/architecture/data-model-and-reporting/",
                },
                {
                  label: "Runtime diagnostics",
                  link: "/reference/architecture/runtime-services-and-apis/",
                },
              ],
            },
            {
              label: "Commands and maintenance",
              collapsed: true,
              items: [
                {
                  label: "Command line",
                  link: "/reference/operations/command-line/",
                },
                {
                  label: "Refresh built-in steps",
                  link: "/reference/operations/sync-and-scripts/",
                },
                {
                  label: "Publish a step definition",
                  link: "/reference/operations/install-template-steps-with-cli/",
                },
              ],
            },
          ],
        },
      ],
    }),
    sitemap(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
