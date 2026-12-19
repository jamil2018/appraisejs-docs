# AppraiseJS Journey landing mockup

Run `npm ci` and then `sh mockups/preview.sh` from the repository root. Open [the local preview](http://127.0.0.1:48617/studies/order.html). The script copies the mockup into the local build output after Astro finishes. A normal build leaves the published homepage unchanged.

Scroll past the heading to reveal the silent Acme walkthrough. Reduced motion keeps the report poster in place until Play is selected. With JavaScript disabled, the page shows a static review instead.

The walkthrough and GitHub Actions status are illustrative. The lower comparison uses local Playwright results from disposable checkout fixtures in [receipt-results.json](receipt-results.json). The AppraiseJS compiler at core revision c054c351 generated Playwright and Selenium source. Only the Playwright output was executed.

The [export diagram](acme/export.svg) animates the intended release targets in sequence on scroll. Reduced motion and no-script previews show the complete diagram. Playwright and Selenium are implemented in the reviewed compiler. Cypress support is planned before release. Verify it against the release build before publishing. Framework icons come from [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0/icons) under the [MIT license](acme/devicon-LICENSE.txt).

## Rendering the demos

The preview uses the MP4 files and PNG posters in `mockups/acme/`. You only need to render when a scene changes. Run commands from the repository root. Install dependencies with `npm ci`. Rendering uses the locally installed Google Chrome via Playwright, plus `ffmpeg` with libx264 and `ffprobe` on PATH. No running web server, account or API key is needed. The preview script also uses Python 3.

| Command | Result |
| --- | --- |
| `npm run video:check` | Probe and decode all three existing videos and six posters without launching Chrome. |
| `npm run video:render` | Render and check all variants and create review sheets under `mockups/.video-review/`. |
| `npm run video:render -- journey` | Render both Journey sizes. Use `wide` or `phone` for a single size. |
| `npm run video:render -- chat` | Render just the Chat demo. |
| `npm run video:render -- chat --write` | Render again and copy the checked Chat MP4 and both posters into `mockups/acme/`. Substitute `journey` or `all` as needed. |

### How the frames are made

[video.cjs](video.cjs) defines the sizes, durations and review timestamps. [render-acme.cjs](render-acme.cjs) loads local Geist 400 and 500 fonts into a blank Chrome page. It draws the Journey scene and supplies shared Canvas 2D helpers to [render-chat.cjs](render-chat.cjs). Each frame is drawn at a specific time in seconds. To change the pacing, edit the timeline cues, keeping the text readable between transitions. Use measured text widths for the caret, spring motion for arrivals and short pauses for agent responses.

| Variant | Canvas units | Pixel density | Encoded size | Duration |
| --- | --- | --- | --- | --- |
| Wide Journey | 540 × 366 | 4× | 2160 × 1464 | 15.4 s |
| Phone Journey | 350 × 362 | 3× | 1050 × 1086 | 15.4 s |
| Chat | 480 × 480 | 2× | 960 × 960 | 23 s |

The renderer pipes PNG frames to FFmpeg at 30 fps and encodes a silent H.264 MP4 with yuv420p, CRF 14 and fast start. Each variant has a `NAME-opening.png` for the initial state and a `NAME.png` showing the final report for reduced motion. The harness checks the stream count, dimensions, codecs, pixel format, frame count, frame rate and duration. It also decodes each file to catch damaged media.

### Review before updating the preview

1. Inspect each `*-review.jpg` from left to right and watch the staged MP4. Check text, clipping, motion, timing and the transition into the final poster. Metadata checks cannot detect missing text or incorrect results.
2. For Journey, check both layouts through the test review and result. For Chat, start with a single composer. The sent message rises as the composer docks below. The agent acknowledges the request, streams the answer, then reveals the report. Check all 20 illustrative timings in groups of four, the 80% pass rate and the final four failures. Keep the pointer out of the film.
3. Use `--write` for the reviewed variants. Run `npm run video:check` and `npm run build`. Restart the preview script to refresh its copies. A production build alone clears the preview files from `dist/`.
4. Check [order.html](order.html) on desktop and phone. [acme.js](acme.js) selects the phone film at 510px and below. [chat-demo.js](chat-demo.js) keeps both section headings and the export diagram static. Each paragraph types when its text column comes into view. The Chat video appears after its paragraph finishes and the caret disappears. Autoplay waits for the reveal and sufficient visibility. Check Pause, Play, Replay, scrolling away and back, and reduced motion. Keep the video descriptions in sync with the scenes.
