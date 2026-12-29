# Add each Pop as its own Dock icon

<!-- anchor: add-pops-to-dock -->

By default, all your Pops live behind a single DockPops icon. You can also pin each Pop to your Dock as its own icon — every Pop you've created sitting in your Dock side by side, each with its own custom icon.

This is called **Multiple Dock Icons**. Setup takes three short steps.

## Three-step setup

In the setup window, click **Multiple Dock Icons** in the sidebar (under Tools). Each step has its own status card.

### 1. Install DockPops Companion

DockPops Companion is a small free app, made by us, that creates one tiny launcher app per Pop and keeps each launcher's icon in sync as your Pops change. It runs in the background, talks only to DockPops locally on your Mac, and never sends data anywhere.

In the Multiple Dock Icons tab, click **Download DockPops Companion** and open the resulting `.dmg`. Drag **DockPopsCompanion** into your **Applications** folder, then open it once from Finder so macOS registers it.

The card shows **DockPops Companion installed** as soon as DockPops can see it. If you've just installed and it still says "Not installed," click **Refresh** — sometimes macOS takes a few seconds to index a new app.

### 2. Allow access

Click **Allow access**. macOS will show a folder picker pointing at `~/Applications/DockPops`. Click **Allow** without changing the selection.

You only do this once. DockPops remembers and won't ask again unless you move or delete the folder.

### 3. Drag a Pop to your Dock

DockPops gives you three places to drag a Pop from. Any of them works the same way — pick whichever is closest to where you already are:

- **The Multiple Dock Icons tab.** You'll see a row of icons, one per Pop. Drag any one of them.
- **The sidebar.** Drag any Pop row in the organizer sidebar straight to the Dock.
- **The inspector.** On the inspector's **Dock** tab, drag the icon preview at the top of the **Dock Icon** card.

Drop the icon between your existing Dock apps. The launcher pins there immediately. Click it anytime to open just that Pop's popover, and the icon updates automatically whenever you add or remove apps from the Pop.

## Show several Pops behind one Dock icon (Premium)

This is step 4, and it's optional. A Pop's Dock icon can also show other Pops; swipe in its popover to move between them. In the Multiple Dock Icons tab, open **Also Show in This Icon** and tick the Pops each icon should also show. You can do the same on the inspector's **Dock** tab, in the **Show with this icon** card: the Pops you check there join that Pop's own Dock icon.

## After setup: adjust the main DockPops icon

Once your Pops are in your Dock, the original DockPops icon may feel redundant. The Multiple Dock Icons tab has an **After Setup: Adjust the Main Icon** section near the bottom — pick one of three states:

- **Normal** — the main icon shows a live preview and clicking it opens the popover. This is the default.
- **Setup Shortcut** — the main icon becomes the standard DockPops icon, and clicking it opens this setup window instead of the popover. (Equivalent to choosing **Sky** under **Settings → Dock Icon → App Icon** and setting **Settings → Behavior → Dock Icon opens** to **Setup window**.)
- **Move DockPops to the Menu Bar** — DockPops leaves the Dock entirely and lives in the menu bar. DockPops restarts to switch. See [Use DockPops from the menu bar](08-menu-bar-mode.md).

Pick another option anytime to switch back — the section always reflects the current state.

## Related topics

- [Hide the main DockPops icon](08-menu-bar-mode.md)
- [Choose a Pop's Dock icon style](10-dock-icon-options.md)
- [Where DockPops keeps your data](17-privacy-and-data.md)
