import type { Metadata } from "next";
import {
  A, B, Bullets, Code, GetDockPops, Guide, H2, H3, InlineCode, Steps, Warning, type FaqItem,
} from "../../../components/guides/Guide";

/* Guide: customize and organize the Mac Dock. Draft 2 approved for a preview (2026-12-29).
   Keyword targets: customize mac dock, mac dock app, mac dock folders, folders in dock mac,
   can you make folders on mac dock, how to group apps on mac dock, mac dock stacks. */

const PATH = "/guides/customize-mac-dock";
const TITLE = "How to customize and organize your Mac Dock";
const DESCRIPTION =
  "Make your Mac Dock tidier and more useful: settings worth changing, folders and stacks, spacers, icon styles, and how to put folders of apps in the Dock.";

export const metadata: Metadata = {
  title: "How to Customize and Organize Your Mac Dock",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    siteName: "DockPops",
    locale: "en_US",
    title: "How to Customize and Organize Your Mac Dock",
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: "/og/en.png", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image", title: "How to Customize and Organize Your Mac Dock", description: DESCRIPTION, images: ["/og/en.png"] },
};

const FAQ: FaqItem[] = [
  {
    q: "How do I reset the Dock to how it came?",
    a: "In Terminal, run \"defaults delete com.apple.dock; killall Dock\". This removes every change you've made, including the apps you added, so take a screenshot of your Dock first.",
  },
  {
    q: "Why do apps I didn't add keep showing up in my Dock?",
    a: "Those are recent apps. Turn off Show suggested and recent apps in Dock in System Settings › Desktop & Dock.",
  },
  {
    q: "Can I have more than one Dock?",
    a: "Not in macOS. With DockPops, each Pop works like a small Dock of its own, opened from its icon or a keyboard shortcut.",
  },
  {
    q: "Where did Launchpad go?",
    a: "macOS 27 doesn't have it. Apple replaced it with the Apps view in Spotlight in macOS 26 Tahoe.",
  },
];

const SPACER =
  `defaults write com.apple.dock persistent-apps -array-add '{"tile-type"="spacer-tile";}'; killall Dock`;

export default function CustomizeDockGuide() {
  return (
    <Guide
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      updatedISO="2026-12-29"
      appliesTo="for macOS 27 Golden Gate (most of it also works on macOS 14 and later)"
      faq={FAQ}
    >
      <p>
        The Dock does more than most people use it for. This guide starts with the built-in settings worth
        changing, then covers folders, stacks and spacers, and ends with how to put real folders of apps in
        your Dock.
      </p>

      <H2 id="system-settings">Start with System Settings</H2>
      <p>Open <B>System Settings › Desktop &amp; Dock</B>. These settings make the biggest difference:</p>
      <Bullets>
        <li><B>Size and Magnification.</B> A smaller Dock with magnification on leaves more room on screen and still gives you big icons under the pointer.</li>
        <li><B>Position on screen.</B> Left or right gives a wide screen more height for your windows.</li>
        <li><B>Automatically hide and show the Dock.</B> The Dock slides away until you move the pointer to the edge of the screen.</li>
        <li><B>Show suggested and recent apps in Dock.</B> Turn this off and apps you&apos;ve quit stop piling up next to the Trash. This one change tidies most Docks.</li>
        <li><B>Minimize windows into application icon.</B> Minimized windows go into their app&apos;s icon instead of filling the right side of the Dock.</li>
      </Bullets>

      <H2 id="keep-what-you-use">Keep only what you use</H2>
      <p>
        Remove an app by dragging its icon out of the Dock until <B>Remove</B> appears, then letting go. You
        can also Control-click it and choose <B>Options › Remove from Dock</B>. The app stays installed.
      </p>
      <p>
        To keep an app that&apos;s open, Control-click its icon and choose <B>Options › Keep in Dock</B>. Drag
        icons to reorder them.
      </p>
      <p>
        A useful rule: keep the apps you open every day in the Dock, and open everything else with Spotlight
        (<B>Command-Space</B>, then type a few letters).
      </p>

      <H2 id="icon-style">Change how the icons look (macOS 26 Tahoe and macOS 27)</H2>
      <p>
        In <B>System Settings › Appearance</B>, the icon and widget style can be <B>Default</B>, <B>Dark</B>,{" "}
        <B>Clear</B> or <B>Tinted</B>. Tinted gives every icon the same colour, for a calm, even look. The
        setting changes icons everywhere, not only in the Dock.
      </p>

      <H2 id="folders-and-stacks">Folders and stacks in the Dock</H2>
      <p>
        The right side of the Dock, past the line near the Trash, holds folders. Apple calls a folder there
        a <B>stack</B>. Your Downloads folder is the one most people have.
      </p>
      <p>Drag any folder from Finder there to add it. Then Control-click it to choose:</p>
      <Bullets>
        <li><B>Display as.</B> <em>Folder</em> shows a folder icon; <em>Stack</em> shows the newest item on top.</li>
        <li><B>View content as.</B> <em>Fan</em> is an arc of items, <em>Grid</em> is a scrolling grid, and <em>List</em> is a menu.</li>
        <li><B>Sort by.</B> Name, date added, date modified, date created or kind.</li>
      </Bullets>

      <H3 id="folder-of-apps">Can you make a folder of apps in the Dock?</H3>
      <p>Yes, with a workaround:</p>
      <Steps>
        <li>In Finder, make a new folder and name it, for example &ldquo;Work&rdquo;.</li>
        <li>
          Open the Applications folder, then hold <B>Option</B> and <B>Command</B> and drag each app you want
          into your new folder. The pointer shows a small curved arrow: you&apos;re making an alias, a
          shortcut, and the app stays where it is.
        </li>
        <li>Drag the folder to the right side of the Dock.</li>
        <li>Control-click it and choose <B>Display as › Folder</B> and <B>View content as › Grid</B>.</li>
      </Steps>
      <Warning title="Leave your apps in the Applications folder.">
        Dragging without holding Option and Command <em>moves</em> the app. Many apps expect to stay in
        Applications: they can stop updating, App Store updates can fail, and some won&apos;t open properly.
        If Finder moves an app by mistake, press <B>Command-Z</B> right away, or drag it back to Applications.
      </Warning>
      <p>
        The limits: it only works on the right side of the Dock, every folder gets the same plain icon, the
        order follows the sort options rather than your own, and new apps have to be added by hand.
      </p>

      <H3 id="desktop-stacks">Desktop stacks are something else</H3>
      <p>
        <B>Stacks</B> also has a second meaning on a Mac. Control-click the desktop and choose{" "}
        <B>Use Stacks</B>, and macOS piles the files on your desktop by kind (images, documents and so on).
        It tidies the desktop, not the Dock.
      </p>

      <H2 id="spacers">Add spaces between icons</H2>
      <p>
        A blank space splits the Dock into groups, like work apps and personal apps. Open <B>Terminal</B> and
        run:
      </p>
      <Code>{SPACER}</Code>
      <p>
        A blank tile appears at the end of your apps. Drag it where you want it. To remove it, drag it out of
        the Dock like any icon. For a half-width space, use <InlineCode>small-spacer-tile</InlineCode> in place
        of <InlineCode>spacer-tile</InlineCode>.
      </p>

      <H2 id="dockpops">Put folders of apps in your Dock with DockPops</H2>
      <p>
        The built-in Dock can&apos;t make a folder of apps with its own icon, kept in the order you choose,
        among your apps. DockPops can. We make it, and here&apos;s what it adds:
      </p>
      <Bullets>
        <li><B>Folders of apps, files and links.</B> In DockPops, a folder is called a <B>Pop</B>. Click its Dock icon and its contents open in a grid right above it. Add apps from a list of everything on your Mac. A Pop holds shortcuts, so your apps stay in the Applications folder, and you don&apos;t need aliases.</li>
        <li><B>An icon you can recognize.</B> A Pop&apos;s Dock icon shows the icons of the apps inside it and updates as you change the Pop. With <B>Multiple Dock Icons</B>, each Pop gets its own icon, and you can place it among your apps.</li>
        <li><B>Your order.</B> Drag items into any order, or sort by name, most used or recently added.</li>
        <li><B>Your look.</B> Themes, colours, gradients, image backgrounds and live <B>PopFX</B> backgrounds; Grid, List, Tiles or Honeycomb views; fonts for the labels.</li>
        <li><B>Faster than the Dock.</B> Give a Pop a keyboard shortcut and it opens at your pointer from any app. <B>Open All</B> launches everything in a Pop at once. Prefer a clear Dock? DockPops can live in the menu bar instead.</li>
      </Bullets>
      <GetDockPops location="guide_customize_dock" />
      <p>
        Looking for Launchpad? See <A href="/guides/launchpad-on-mac">Launchpad on Mac: where it went, and how
        to group your apps again</A>.
      </p>
    </Guide>
  );
}
