# AppraiseJS Journey landing mockup

Run `npm ci` and then `sh mockups/preview.sh` from the repository root. Open [the local preview](http://127.0.0.1:48617/studies/order.html). The script copies the mockup into the local build output after Astro finishes. A normal build leaves the published homepage unchanged.

Scroll past the heading to reveal the silent Acme walkthrough. Reduced motion keeps the report poster in place until Play is selected. With JavaScript disabled, the page shows a static review instead.

The walkthrough and GitHub Actions status are illustrative. The lower comparison uses local Playwright results from disposable checkout fixtures in [receipt-results.json](receipt-results.json). Playwright and Selenium excerpts came from the AppraiseJS native compiler at core revision c054c351. Only the Playwright output was executed.

The included MP4 files and posters are ready to use. To regenerate them, keep the preview running and run `node mockups/render-acme.cjs` with Playwright available to Node, Chrome installed and ffmpeg on PATH.
