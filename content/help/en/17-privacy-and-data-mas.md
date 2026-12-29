# Where DockPops keeps your data

<!-- anchor: privacy-and-data -->

Everything DockPops knows about you stays on your Mac. There are no analytics, no tracking, no cloud sync, and no telemetry. The only exceptions are listed under "What DockPops sends out" below — the main one is the Assistant, which can use Apple's Private Cloud Compute.

## What DockPops stores

- **Your Pops** — names, contents, sort orders, colors, icon choices.
- **Per-Pop preferences** — each Pop's view, columns, sort order, styling, Dock icon settings, and which Dock icons it shows with.
- **Launch counts** — how often you've opened each app from DockPops. Used for the **Most Used** sort order, and included with your requests to the Assistant (see below).
- **Onboarding state** — whether you've seen the welcome sheet.
- **Purchase status** — a single flag indicating you've bought Premium.

## Where it's stored

- In DockPops's own storage on your Mac — its database and preferences.
- Images you import (custom Dock icons and Pop backgrounds) are kept in DockPops's shared folder on your Mac, `~/Library/Group Containers/`.
- Nothing is stored on any DockPops server. We don't have a server.

## What DockPops sends out

Almost nothing. The complete list of network activity DockPops can produce:

- **Favicon fetches** — when you save a link to a Pop, DockPops fetches a small icon file (`/favicon.ico`) from the site's domain so the link looks right in your grid. One short request per saved URL, to the link's own host. No other data is included.
- You click an item that opens a URL (your browser sends the request, not DockPops).
- You click **Download DockPops Companion** in the Multiple Dock Icons tab (a normal browser download to GitHub).
- You buy Premium or Restore your purchase (StoreKit talks to Apple's servers — DockPops never sees your Apple ID or payment info).
- You email support (only when you choose to).
- You use the Assistant on a Mac where Apple's Private Cloud Compute is available (see below).
- In places where the law requires it, DockPops asks macOS for your age range. DockPops doesn't store or share it.

Aside from favicon fetches and the Assistant, DockPops never reaches the internet on its own.

## SmartyPops

SmartyPops uses Apple Intelligence on your Mac (macOS 26 or later). Its model runs entirely on your Mac; your Pops and apps never leave the device. If your Mac doesn't support Apple Intelligence, SmartyPops uses a built-in, offline method based on your installed apps' categories.

## The Assistant and Private Cloud Compute

The Assistant (macOS 27, Premium) uses Apple Intelligence to answer your requests. When Apple's **Private Cloud Compute** is available, DockPops uses it; otherwise the request is answered by the model on your Mac. There's no DockPops setting for this choice. If the model on your Mac isn't available — for example, while it's still downloading — the Assistant can still answer through Private Cloud Compute when that's available.

With each request, DockPops sends:

- what you typed, and the conversation so far;
- the selected Pop's settings and its items — their names and kinds, app categories, and how often you've opened them from DockPops;
- the names of your other Pops and how many items each holds;
- the names of the apps installed on your Mac, so the Assistant can find the ones you ask for.

Private Cloud Compute is Apple's service. Apple designs it to use your data only to answer your request, and not to store it. DockPops has no server of its own and never sees or keeps your requests. The conversation is kept in memory while the setup window is open and is gone when you close it.

## Share Extension

When you share a link from Safari into DockPops, the Share Extension reads only the URL you explicitly shared. It does not read your browsing history, your open tabs, or anything else.

## Analytics, tracking, telemetry

DockPops contains no analytics SDKs, no crash reporters that phone home, and no usage tracking. If something goes wrong and you'd like to share a crash log, macOS will offer to send the report to Apple — and from Apple to us — at your discretion.

## Your data on a new Mac

When you install DockPops on a new Mac (or reset your current one), your Pops are not transferred automatically. To rebuild your setup, recreate your Pops by hand. Premium purchase status comes back via [Restore Purchase](16-restore-purchase.md).

## Privacy manifest

DockPops ships with an Apple-required Privacy Manifest declaring no data collection. You can review it in the app bundle at `DockPops.app/Contents/Resources/PrivacyInfo.xcprivacy`.

## Related topics

- [Restore your purchase on a new Mac](16-restore-purchase.md)
- [Get app suggestions for a Pop](15-smartypops.md)
- [Change a Pop by asking (Assistant)](21-assistant.md)
- [Save a link from any app into a Pop](14-share-from-safari.md)
