# Where DockPops keeps your data

<!-- anchor: privacy-and-data -->

Everything DockPops knows about you stays on your Mac. There are no analytics, no tracking, no cloud sync, and no telemetry. The few things that do go online — update checks and your license check — are listed below.

## What DockPops stores

- **Your Pops** — names, contents, sort orders, colors, icon choices.
- **Per-Pop preferences** — each Pop's view, columns, sort order, styling, Dock icon settings, and which Dock icons it shows with.
- **Launch counts** — how often you've opened each app from DockPops. Used on your Mac for the **Most Used** sort order and by the Assistant. Never sent anywhere.
- **Onboarding state** — whether you've seen the welcome sheet.
- **Your license** — your license key and when it was last checked.

## Where it's stored

- In DockPops's own storage on your Mac — its database and preferences.
- Images you import (custom Dock icons and Pop backgrounds) are kept in DockPops's shared folder on your Mac, `~/Library/Group Containers/`.
- Nothing is stored on any DockPops server. We don't have a server.

## What DockPops sends out

Almost nothing. The complete list of network activity DockPops can produce:

- **Favicon fetches** — when you save a link to a Pop, DockPops fetches a small icon file (`/favicon.ico`) from the site's domain so the link looks right in your grid. One short request per saved URL, to the link's own host. No other data is included.
- You click an item that opens a URL (your browser sends the request, not DockPops).
- **Update checks** — DockPops checks for a new version when it opens and once a day, from DockPops's update page on GitHub. You can also choose **DockPops → Check for Updates…**.
- **Your license** — when you activate or deactivate a license, and now and then to confirm it's still valid, DockPops contacts the license service (Polar, or Lemon Squeezy for older licenses) with your license key.
- You email support (only when you choose to).

Aside from favicon fetches, update checks, and license checks, DockPops never reaches the internet on its own.

## SmartyPops

SmartyPops uses Apple Intelligence on your Mac (macOS 26 or later). Its model runs entirely on your Mac; your Pops and apps never leave the device. If your Mac doesn't support Apple Intelligence, SmartyPops uses a built-in, offline method based on your installed apps' categories.

## The Assistant

The Assistant (macOS 27, Premium) runs only on your Mac, using the Apple Intelligence model on the device. Your requests, your Pops, and your apps never leave the Mac. The conversation is kept in memory while the setup window is open and is gone when you close it.

## Share Extension

When you share a link from Safari into DockPops, the Share Extension reads only the URL you explicitly shared. It does not read your browsing history, your open tabs, or anything else.

## Analytics, tracking, telemetry

DockPops contains no analytics SDKs, no crash reporters that phone home, and no usage tracking. If something goes wrong and you'd like to share a crash log, macOS will offer to send the report to Apple — and from Apple to us — at your discretion.

## Your data on a new Mac

When you install DockPops on a new Mac (or reset your current one), your Pops are not transferred automatically. To rebuild your setup, recreate your Pops by hand. To unlock Premium again, enter your license key — see [Use your license on a new Mac](16-restore-purchase.md).

## Privacy manifest

DockPops ships with an Apple-required Privacy Manifest declaring no data collection. You can review it in the app bundle at `DockPops.app/Contents/Resources/PrivacyInfo.xcprivacy`.

## Related topics

- [Use your license on a new Mac](16-restore-purchase.md)
- [Get app suggestions for a Pop](15-smartypops.md)
- [Change a Pop by asking (Assistant)](21-assistant.md)
- [Save a link from any app into a Pop](14-share-from-safari.md)
