# AppraiseJS Docs

The documentation website for [AppraiseJS](https://github.com/jamil2018/appraisejs-core) — a tool for designing browser tests visually, generating real Playwright and Cucumber artifacts, and keeping execution local-first.

The site is built with [Astro](https://astro.build) and the [Starlight](https://starlight.astro.build) documentation theme, styled with Tailwind CSS v4, and deployed to Vercel.

## Project Structure

```
.
├── public/                     # Static assets served as-is
│   ├── logo.svg
│   └── docs/media/             # Screenshots and videos used in docs pages
├── src/
│   ├── components/             # Shared Astro components (landing page, demos, doc UI)
│   │   └── overrides/          # Starlight component overrides (Head, theme controls)
│   ├── content/
│   │   └── docs/               # Documentation pages (.md / .mdx)
│   │       ├── getting-started/
│   │       ├── core-concepts/
│   │       ├── build-tests/
│   │       ├── run-and-analyze/
│   │       └── reference/
│   ├── content.config.ts       # Starlight content collection config
│   ├── pages/robots.txt.ts     # Generated robots.txt
│   ├── plugins/                # Custom remark/Starlight plugins (nomnoml diagrams)
│   ├── scripts/                # Client-side scripts (e.g. image lightbox)
│   ├── styles/                 # theme.css, global.css, custom.css, landing.css
│   └── utils/
├── astro.config.mjs            # Astro + Starlight config and sidebar
├── package.json
└── tsconfig.json
```

Starlight renders every `.md` or `.mdx` file in `src/content/docs/` as a route based on its file path. The sidebar navigation is defined explicitly in `astro.config.mjs`.

## Getting Started

Requires Node.js 22.23.4 or newer and npm 9.6.5 or newer. Run all commands from the repository root.

```bash
npm install
npm run dev
```

The dev server runs at `localhost:4321`.

## Commands

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build the production site to `./dist/`           |
| `npm run preview`         | Preview the build locally before deploying       |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

Treat `npm run build` as the main validation step before submitting changes; there is no dedicated test script.

## Authoring Content

- Add documentation pages under `src/content/docs/` using lowercase kebab-case filenames (for example `quick-start.mdx`).
- Register new pages in the sidebar by editing the `sidebar` array in `astro.config.mjs`.
- Place screenshots and videos under `public/docs/media/`, mirroring the docs route they belong to. Optimize large media before committing.
- Diagrams can be authored with [nomnoml](https://nomnoml.com/) fenced code blocks via the custom `starlight-nomnoml` plugin, or with [Mermaid](https://mermaid.js.org/).

## SEO Configuration

Canonical URLs, the sitemap, and `robots.txt` are derived from the site URL. Set one of `SITE_URL`, `PUBLIC_SITE_URL`, or `URL` in the deployment environment to the production docs URL:

```bash
SITE_URL=https://docs.yourdomain.com
```

If none is set, the build falls back to `https://appraisejs-docs.vercel.app`.

## Learn More

- [Starlight documentation](https://starlight.astro.build/)
- [Astro documentation](https://docs.astro.build)
- [Astro Discord](https://astro.build/chat)

## Updating the app walkthrough

The [Northstar Books catalog](public/docs/media/getting-started/northstar/index.json) records the core revision, project, route, task, outcome, caption and documentation pages for each capture. Use `AppScreen` in MDX and keep the catalog in sync. The `journey-*` captures use a scripted stand-in for the AI provider, so say so in the caption when a capture shows the assistant’s work. Run `node scripts/check-docs-media.mjs` and `npm run build` after editing a guide.

Capture in an isolated project with disposable data. Keep fresh-project drafts separate from a prepared suite. The two recorded results came from running the same Chromium check against headings of “New arrivals” and “Best sellers”. Recheck the first-case save restriction on a fresh project before removing the draft guidance. Recordings are silent and user-controlled. Include the complete sequence in the surrounding text or caption and review each frame for private information.

To refresh the eight step lists, run `node scripts/step-reference.mjs ../appraisejs` with the path to a trusted, installed core checkout at the intended revision. The generator loads the core Step Definitions through that checkout’s TypeScript loader. Review the diff, update the reference overview count and revision, and rebuild. The site build itself needs no core checkout.
