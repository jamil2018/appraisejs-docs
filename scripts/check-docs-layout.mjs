// After npm run build and npm run preview, use
// node scripts/check-docs-layout.mjs [preview URL] [chromium|webkit|firefox].
import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";

const baseURL = process.argv[2] ?? "http://localhost:4321";
const engine = process.argv[3] ?? "chromium";
const browserType = { chromium, firefox, webkit }[engine];
assert(browserType, "Expected chromium, firefox or webkit");
const browser = await browserType.launch({ timeout: 30_000 });
const start = "/getting-started/quick-start/";
const reference = "/reference/step-references/assertion-steps/";

// Check hit testing as well as visibility. A fixed header can obscure an
// otherwise visible control at the sidebar and table-of-contents breakpoints.
async function reachable(locator) {
  await locator.waitFor();
  assert(
    await locator.evaluate((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return element.contains(
        document.elementFromPoint(x + width / 2, y + height / 2),
      );
    }),
    "Control covered or outside viewport: " + locator,
  );
}

async function check(width, height, colorScheme) {
  const phone = width < 800;
  const page = await browser.newPage({
    baseURL,
    viewport: { width, height },
    hasTouch: phone,
    colorScheme,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(8000);
  const activate = (locator) => (phone ? locator.tap() : locator.click());
  const menu = page.locator(".sl-menu-button");
  const search = page.locator("button[data-open-modal]");
  const sidebar = page.locator(".top-level");
  const current = async (path) => {
    await page.waitForURL((url) => url.pathname === path);
    await page.locator("main h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(
      await page.locator("html").getAttribute("data-theme"),
      colorScheme,
    );
    assert.equal(
      await sidebar.locator('[aria-current="page"]').getAttribute("href"),
      path,
    );
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Horizontal overflow at " + path,
    );
    await reachable(search);
  };
  try {
    await page.goto("/");
    assert.equal(await page.locator(".chapter-art,.doc-tools").count(), 0);
    await activate(page.locator('header a[href="' + start + '"]'));
    await current(start);
    await reachable(page.locator(".guide-path > a"));
    await reachable(page.locator(".copy-link"));
    assert(await page.locator(".chapter-art svg").first().isVisible());
    if (width >= 480) {
      const copy = await page.locator(".copy-link").boundingBox();
      const plate = await page.locator("#chapter-plate").count();
      assert(plate === 1);
      const cover = await page.locator(".chapter-art").boundingBox();
      assert(
        copy.x + copy.width < cover.x + cover.width * 0.4,
        "Copy link overlaps chapter illustration",
      );
    }
    if (phone) {
      await activate(menu);
      await reachable(sidebar.locator('[aria-current="page"]'));
      await page.keyboard.press("Escape");
      await sidebar.waitFor({ state: "hidden" });
    } else {
      await reachable(page.locator(".doc-tools .install-link"));
      await reachable(page.locator(".doc-tools .repo-link"));
    }
    const toc = page.locator(
      width < 1152 ? "mobile-starlight-toc" : "starlight-toc",
    );
    if (width < 1152) await activate(toc.locator("summary"));
    await activate(toc.locator('a[href="#register-the-site"]'));
    await page.waitForURL("**/#register-the-site");
    await reachable(page.locator("#register-the-site"));

    await activate(search);
    await page.getByPlaceholder("Search", { exact: true }).fill("Assert text");
    await activate(page.locator('dialog a[href^="' + reference + '"]').first());
    await current(reference);
    assert(await page.locator(".chapter-art .lucide-braces").isVisible());
    await page.goBack();
    await current(start);
    console.log(engine, width, colorScheme, "OK");
  } finally {
    await page.close();
  }
}

try {
  for (const [width, height, theme] of [
    [320, 640, "light"],
    [390, 844, "dark"],
    [768, 1024, "light"],
    [800, 700, "light"],
    [1024, 768, "dark"],
    [1265, 712, "light"],
    [1440, 900, "dark"],
  ]) {
    await check(width, height, theme);
  }
} finally {
  await browser.close();
}
