---
title: "Environments"
description: "Run one scenario against different base URLs."
---

An environment gives a project a base URL. When a test opens `/`, the browser visits the home page at that address.

## Add a destination

1. Open **Settings → Manage environments**. Check the project at the top of the list.
2. Choose **New environment**. Give it a recognizable name such as `Local` and enter the site’s full base URL, including the protocol and port.
3. Choose **Save**. Open the address from the list and check that you reached the expected site.

For the [sample bookstore](/getting-started/quick-start/), use `http://127.0.0.1:4173`. If registration already created **Local**, [check its address](/run-and-analyze/settings/) before adding another entry.

## Switch targets

Choose the environment in [Create run](/run-and-analyze/test-runs/). A relative path follows the selected base URL. An absolute destination in the scenario can still send the browser to the original site. Review the steps before running against a different target.
