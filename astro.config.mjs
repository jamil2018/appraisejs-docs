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
      logo: {
        src: "./public/logo.svg",
        alt: "",
      },
      description:
        "AppraiseJS documentation for visual test modeling, orchestration, execution, and reporting workflows.",
      customCss: [
        "./src/styles/theme.css",
        "./src/styles/global.css",
        "./src/styles/custom.css",
      ],
      components: {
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
            { label: "Why AppraiseJS?", link: "/getting-started/overview/" },
            { label: "Release walkthrough", link: "/getting-started/northstar/" },
          ],
        },
        {
          label: "Draft a first test",
          collapsed: true,
          items: [
            { label: "1. Install AppraiseJS", link: "/getting-started/installation/" },
            { label: "2. Register the bookstore", link: "/getting-started/quick-start/" },
            { label: "3. Save the two-step check", link: "/getting-started/creating-tests/" },
            { label: "4. Follow a recorded run", link: "/getting-started/running-tests/" },
            { label: "5. Read the report", link: "/getting-started/viewing-reports/" },
          ],
        },
        {
          label: "Guided Journey",
          collapsed: true,
          items: [
            { label: "Plan your first Journey", link: "/getting-started/journey/" },
            { label: "Run tests and close the Journey", link: "/getting-started/finish-journey/" },
          ],
        },
        {
          label: "How-to guides",
          collapsed: true,
          items: [
            { label: "Test your own site", link: "/getting-started/onboarding/" },
            { label: "Connect an AI provider", link: "/getting-started/chat/" },
            { label: "Compare two runs", link: "/getting-started/manual-testing/" },
            { label: "Investigate a failure", link: "/getting-started/troubleshooting/" },
          ],
        },
        {
          label: "Core concepts",
          collapsed: true,
          items: [
            { label: "Overview", link: "/core-concepts/" },
            {
              label: "Why AppraiseJS",
              link: "/core-concepts/why-appraisejs/",
            },
            { label: "Comparison", link: "/core-concepts/comparison/" },
            { label: "Architecture Overview", link: "/core-concepts/architecture-overview/" },
          ],
        },
        {
          label: "Build tests",
          collapsed: true,
          items: [
            { label: "Overview", link: "/build-tests/" },
            { label: "Modules", link: "/build-tests/modules/" },
            { label: "Environments", link: "/build-tests/environments/" },
            { label: "Locator Groups", link: "/build-tests/locator-groups/" },
            { label: "Locators", link: "/build-tests/locators/" },
            { label: "Test Suites", link: "/build-tests/test-suites/" },
            { label: "Test Cases", link: "/build-tests/test-cases/" },
            {
              label: "Step categories",
              link: "/build-tests/template-step-groups/",
            },
            { label: "Step Definitions", link: "/build-tests/template-steps/" },
            {
              label: "Case Templates",
              link: "/build-tests/template-test-cases/",
            },
            { label: "Tags", link: "/build-tests/tags/" },
          ],
        },
        {
          label: "Run and analyze",
          collapsed: true,
          items: [
            { label: "Overview", link: "/run-and-analyze/" },
            { label: "Test Runs", link: "/run-and-analyze/test-runs/" },
            { label: "Reports", link: "/run-and-analyze/reports/" },
            { label: "Dashboard", link: "/run-and-analyze/dashboard/" },
            { label: "Settings", link: "/run-and-analyze/settings/" },
          ],
        },
        {
          label: "Reference",
          collapsed: true,
          items: [
            { label: "Overview", link: "/reference/" },
            {
              label: "Step References",
              collapsed: true,
              items: [
                {
                  label: "Parameter Conventions",
                  link: "/reference/step-references/step-parameter-conventions/",
                },
                { label: "Click and pointer actions", link: "/reference/step-references/click-steps/" },
                { label: "Input and keyboard", link: "/reference/step-references/input-steps/" },
                {
                  label: "Navigation and tabs",
                  link: "/reference/step-references/navigation-steps/",
                },
                { label: "Wait Steps", link: "/reference/step-references/wait-steps/" },
                { label: "Storage and downloads", link: "/reference/step-references/storage-steps/" },
                { label: "Hover Steps", link: "/reference/step-references/hover-steps/" },
                {
                  label: "Random Data Steps",
                  link: "/reference/step-references/random-data-steps/",
                },
                {
                  label: "Assertion Steps",
                  link: "/reference/step-references/assertion-steps/",
                },
              ],
            },
            {
              label: "Advanced Architecture",
              collapsed: true,
              items: [
                {
                  label: "Execution Lifecycle",
                  link: "/reference/architecture/execution-lifecycle/",
                },
                {
                  label: "Where changes are saved",
                  link: "/reference/architecture/synchronization-pipeline/",
                },
                {
                  label: "Data and Reporting Model",
                  link: "/reference/architecture/data-model-and-reporting/",
                },
                {
                  label: "Runtime Services and APIs",
                  link: "/reference/architecture/runtime-services-and-apis/",
                },
              ],
            },
            {
              label: "Advanced Operations",
              collapsed: true,
              items: [
                {
                  label: "Refresh built-in steps",
                  link: "/reference/operations/sync-and-scripts/",
                },
                {
                  label: "Publish a step",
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
