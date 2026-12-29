---
title: "Environments"
description: "Run one scenario against different base URLs."
---

An environment gives a project a base URL. When a test opens `/`, the browser visits the home page at that address.

## Add a destination

1. Open **Settings → Manage environments**. Check the project at the top of the list.
2. Choose **New environment**. Give it a recognizable name such as `Local` and enter the site’s full base URL, including the protocol and port.
3. Choose **Save**. Open the address from the list and check that you reached the expected site.

For the [one-page sample](/getting-started/quick-start/), use `http://127.0.0.1:4173`. For the [Journey shop](/getting-started/journey/#start-the-sample-shop) with a cart, use `http://127.0.0.1:4174`. If registration already created **Local**, [check its address](/run-and-analyze/settings/) before adding another entry.

### From Chat

Type the name and address in one message:

```text
Create an environment named "Staging" with base URL https://staging.example.com
```

Chat answers: Created the environment “Staging” with base URL https://staging.example.com.

## Switch targets

Choose the environment in [Create run](/run-and-analyze/test-runs/). A path that starts with `/` follows the environment. A full address doesn’t:

| Step opens                      | Run on `Local`                  | Run on `Staging`                   |
| ------------------------------- | ------------------------------- | ---------------------------------- |
| `/cart`                         | `http://127.0.0.1:4174/cart`    | `https://staging.example.com/cart` |
| `https://shop.example.com/cart` | `https://shop.example.com/cart` | `https://shop.example.com/cart`    |

Use paths in your steps so that one test works everywhere. Check for full addresses before you point a test at a new site, because it may still act on the old one.

## Next step

[Run one test against two environments](/run-and-analyze/test-runs/) and [compare the reports](/run-and-analyze/reports/#compare-two-reports) to see whether a failure belongs to your code or to one site.
