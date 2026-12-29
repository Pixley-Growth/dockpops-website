# Change a Pop's popover appearance

<!-- anchor: customize-pop-appearance -->

Each Pop can have its own look — a theme, a background, a border, and its own app-name labels — plus its own column layout and sort order in the popover. These settings live in the setup window's inspector.

Two toggles sit at the bottom left of the preview. **Desktop Picture** shows your current desktop picture behind the Pop, so you can style it over your wallpaper. **Dock Icon Preview** shows the Pop's Dock icon beside the bubble.

## To open the inspector

1. Open the setup window (press **Command-Shift-O**, or right-click the Dock icon and choose **DockPops**).
2. Select the Pop you want to customize.
3. Look at the right column — the inspector. (If it's hidden, click **Inspector** — the paintbrush — in the toolbar, or press **Option-Command-I**.)

At the top of the inspector is the Pop's **theme**, and below it three tabs, one for each part of the Pop:

- **Background** — the Pop's bubble: its **Fill** and its **Border**.
- **Icons** — how the icons inside it show: **Layout**, **Icon Style**, **Labels**, and **Advanced**.
- **Dock** — the Pop's Dock icon (see [Choose a Pop's Dock icon style](10-dock-icon-options.md)).

Styling a Pop is Premium. Without Premium you can still try any look in the setup window; **Unlock Premium to keep this look** appears under the Pop. A look you tried and didn't keep goes away when you close the setup window or start styling another Pop.

## Theme

The quickest way to restyle a Pop, and it sits above the tabs because a theme changes every part at once — the background, the border, the labels, and the icon colors. Click the theme menu to choose:

- **Default** — the standard translucent popover.
- The built-in themes, shown as small previews.
- **PopFX** — themes with a live, moving background.
- **My Themes** — any looks you've saved yourself. Saving a theme is Premium.

Change any setting and the menu shows **New Theme**, meaning the look no longer matches a theme. Click **Save** beside it to keep the look as your own theme; it then appears under My Themes and can be applied to any Pop. To rename a saved theme, click its name in the theme grid; to delete it, point at it and click the **×**.

## Background tab

### Fill

Choose a **fill** for the popover:

- **Color** — pick a single color.
- **Gradient** — pick **Linear** or **Radial**, then build the gradient on the bar: click the bar to add a color stop, drag a stop to move it, click a stop to recolor it, and drag it downward to remove it. Linear gradients also have an **Angle** slider.
- **Image** — click the well, or drop a picture onto it, to use your own photo. Choose a **Fit** (Fill, Tile, or Stretch). The **Overlay** slider lightens or darkens the photo to keep labels readable.
- **PopFX** — a live background that moves and responds to your pointer: arcs, curtains, waves, marble, snow, embers, falling code and more. Pick an effect, then a palette bubble (or **+** to mix your own). **Animate** sets the motion — **Off**, **Slow**, **Medium**, or **Fast** — and **Advanced** holds the effect's finer sliders. With **Off**, the background moves only under your pointer. Motion pauses when Reduce Motion or Low Power Mode is on.

**Color** offers a row of soft flat colors; **Gradient** a row of gradient bubbles, each showing the gradient it applies. The first, glassy bubble is the default — the plain popover material. Pick the **+** well for any color you like: a color you choose in the panel is remembered and joins the row for every Pop. In the Gradient row, the **+** bubble saves the gradient you've built in the editor below. To forget a saved color or gradient, drag it off the row, or right-click it and choose Remove. The Border's color rows offer the same choices.

For Color and Gradient, the **Glass Effect** slider runs from clear glass on the left (a light tint over the popover material, with your desktop showing through) to matte on the right (the color at full strength over a flat, neutral backing that keeps pastel colors soft), with every shade of tint in between.

Every Pop also gets a little depth for free — a soft sheen at the top, the color easing off toward the bottom, and a touch of shade along the lower edge.

### Border

Pick how the popover's edge is treated — **None**, **Bevel**, **Line**, or **Frame**:

- **None** leaves the edge flat.
- **Bevel** is the soft, lit glass rim every Pop gets by default. The **Depth** slider makes it bigger or smaller.
- **Line** draws an outline at a thickness — **Thin**, **Medium**, or **Thick** — in a **Color** or a **Gradient**, with the same rim along its edges. Depth sets how pronounced that rim is.
- **Frame** treats the popover like a print: pick **Tape** (a strip of washi over the top edge), **Pin** (a pushpin on a white border), **Ink** (a hand-drawn line with crop marks), **Corners** (four photo corners), or **Marker** (a rough black band). **Scale** sets the size of the art, and Depth the rim under it.

## Icons tab

### Layout

**Sort order** chooses how items appear in the popover (this doesn't change how they're stored — just how they're displayed):

- **Manual** — the order you set in the setup window
- **A–Z** — alphabetical by name
- **Most Used** (Premium) — apps you open most often, first
- **Recently Added** (Premium) — newest items at the top (uses each file's date-added)

**View** shows the Pop's items as a **Grid** of icons with the name underneath (the default), as a **List** of rows with the icon beside the name, as **Tiles**: large square cells with a big icon and the name on up to three lines, or as a **Honeycomb**: round icons packed like the app grid on Apple Watch. List is the better choice for documents and folders, where the file name carries the information: a long name that would be cut short under a small icon reads in full on a row. Tiles suit a small Pop of favourites you want to see at a glance. In a Honeycomb, the icon under the pointer grows and its neighbors make room; its name appears above it. With Reduce Motion on, only that icon grows, without the motion. List, Tiles and Honeycomb are Premium features.

**Popover columns** works in every view. By default DockPops picks a column count that fits the Pop's contents (**Auto**, recommended); you can fix it instead. A List starts as a single column and adds a second and third as the Pop grows; you can fix it to 1, 2, or 3. Grid, Tiles and Honeycomb offer 2 to 5 columns. In a Honeycomb that's the widest row; the rows between are one shorter. Each view remembers its own column choice, so switching back to Grid restores what you had there. Auto is free; a fixed column count is Premium.

**Icon size** (Grid only) scales this Pop's icons, and the Pop with them, from 75% to 200%. It starts at the Popover size every Pop shares (Settings › Popover); move the slider and this Pop keeps its own size. The slider snaps to 100% as you pass it and stops at the largest size that still fits the screen. At 75%, name labels hide. The organizer shows the Pop at its size as you drag. The reset button on the card returns the Pop to the shared size. Free for everyone.

### Icon Style

- **Icon Background** — a soft plate behind each icon. In Tiles it's the tile's card. Choose **None** for no plate, **Automatic** for the standard plate, or a color (or **+** for any color). Once a color is picked, **Light**, **Normal**, and **Heavy** set how strong it is.
- **Hover highlight** — how an icon lights up when you point at it. Choose **None**, **Automatic** (the standard neutral highlight), or a color. **Light**, **Normal**, and **Heavy** set its strength.

These apply in every view except Honeycomb, whose icons have no plate or highlight; the icon you point at grows instead. The highlight and plate colors are Premium; the rest is free. The reset button on the card returns both rows to this Pop's defaults.

### Labels

**Show** chooses when the app names appear in a Grid: **Always**, **On hover** (macOS-Dock style — the name shows only when you point at an icon), or **Off**. List and Tiles always show the names. A Honeycomb shows a name **On hover**, or not at all (**Off**). While Show is Off, the font settings below are dimmed.

Set the font, weight, size, and color of the app-name labels for this Pop. Leave any control on its default to inherit the global setting from Settings.

**Label Backdrop** puts a soft band behind each name — **Off**, **Auto**, or a color — for extra contrast over busy backgrounds. The font, size, and color are Premium; Show and Label Backdrop are free.

When no label color is set, DockPops picks one that stays readable over the Pop's background automatically: light labels on dark colors and photos, dark labels on light ones. Photo backgrounds also get a soft shadow behind the text. Set a color to override this.

### Advanced

For a Grid or a Honeycomb, **Grid spacing** sets how tightly icons pack. For a List, **Column width**, **Row height**, and **Icon size**; for Tiles, **Tile size** and **Icon size**. The reset button returns them to the defaults.

## Dock tab

The Dock tab, including which Pops this Pop's Dock icon also shows (**Show with this icon**), is covered in [Choose a Pop's Dock icon style](10-dock-icon-options.md).

## Related topics

- [Choose a Pop's Dock icon style](10-dock-icon-options.md)
- [Add each Pop as its own Dock icon](06-add-pops-to-dock.md)
- [Open every item in a Pop with one click](11-open-all-apps.md)
