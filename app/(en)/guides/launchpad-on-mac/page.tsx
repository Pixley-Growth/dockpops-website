import type { Metadata } from "next";
import { A, B, Bullets, GetDockPops, Guide, H2, H3, Steps, Table, Warning, type FaqItem } from "../../../components/guides/Guide";

/* Guide: Launchpad on Mac. Draft 2 approved for a preview (2026-12-29); the macOS facts follow
   Apple's macOS 27 guide "View and open apps on Mac" (mh35840/27). Keyword targets: launchpad mac,
   launchpad macbook, launchpad macos, does macos 27 have launchpad, how to get launchpad back. */

const PATH = "/guides/launchpad-on-mac";
const TITLE = "Launchpad on Mac: where it went, and how to group your apps again";
const DESCRIPTION =
  "Launchpad is gone in macOS 27, and so are its folders. What replaced it, what you can still do, and how to group your apps into folders again.";

export const metadata: Metadata = {
  title: "Where Is Launchpad on Mac? macOS 27 Explained",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    siteName: "DockPops",
    locale: "en_US",
    title: "Where Is Launchpad on Mac? macOS 27 Explained",
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: "/og/en.png", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image", title: "Where Is Launchpad on Mac? macOS 27 Explained", description: DESCRIPTION, images: ["/og/en.png"] },
};

const FAQ: FaqItem[] = [
  {
    q: "Does macOS 27 have Launchpad?",
    a: "No. macOS 27 uses the Apps view in Spotlight, the same as macOS 26 Tahoe. Apple hasn't said Launchpad will return.",
  },
  {
    q: "Did I lose my apps when Launchpad went away?",
    a: "No. Only the Launchpad layout is gone. Every app is still in your Applications folder.",
  },
  {
    q: "Can I get my old Launchpad folders back?",
    a: "Not in the Apps view. You can rebuild them as folders of aliases in the Dock, or as Pops in DockPops.",
  },
  {
    q: "Where is the Launchpad icon in the Dock?",
    a: "The Apps icon replaced it. If you removed it, drag Apps back to the Dock from the Applications folder.",
  },
  {
    q: "Can I sort apps into folders inside the Applications folder?",
    a: "It's best not to. Moving apps out of the top level of Applications can stop them updating or opening properly. Use aliases or DockPops instead.",
  },
];

export default function LaunchpadGuide() {
  return (
    <Guide
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      updated="December 2026"
      updatedISO="2026-12-29"
      appliesTo="for macOS 27 Golden Gate (Launchpad has been gone since macOS 26 Tahoe)"
      faq={FAQ}
    >
      <p>
        If you&apos;re looking for Launchpad, nothing is wrong with your Mac. <B>macOS 27 doesn&apos;t have
        Launchpad.</B> Apple removed it in macOS 26 Tahoe and replaced it with an <B>Apps</B> view in
        Spotlight, and macOS 27 kept that change. Your apps are all still installed. What&apos;s gone is the
        way you had arranged them: the folders, the pages and the order you&apos;d chosen.
      </p>
      <p>
        This guide covers what replaced Launchpad, what it can and can&apos;t do, and three ways to get your
        apps into groups again.
      </p>

      <H2 id="what-replaced-launchpad">What replaced Launchpad</H2>
      <p>In macOS 27, apps live in <B>Spotlight</B>. To browse them:</p>
      <Bullets>
        <li>Click the <B>Apps</B> icon in the Dock, where Launchpad used to sit.</li>
        <li>Or press <B>Command-Space</B> to open Spotlight, then <B>Command-1</B> to show only apps.</li>
      </Bullets>
      <p>
        Apps are grouped by Apple&apos;s categories, like <em>Productivity &amp; Finance</em>, shown along the
        top. Click <B>More</B> (<B>···</B>) to switch between a grid and a list. Type a few letters to find an
        app, and drag any app to the Dock or the desktop to keep it handy.
      </p>

      <H2 id="what-you-cant-do">What you can&apos;t do any more</H2>
      <Bullets>
        <li><B>Make your own folders.</B> The Apps view only has Apple&apos;s categories. The folders you made in Launchpad didn&apos;t carry over.</li>
        <li><B>Arrange apps by hand.</B> You can&apos;t drag apps into an order you choose.</li>
        <li><B>Use pages.</B> There are no swipeable pages of apps.</li>
      </Bullets>

      <H2 id="turn-launchpad-back-on">Can you turn the old Launchpad back on?</H2>
      <p>
        No. During the early macOS Tahoe betas a Terminal command brought the old Launchpad back, but it
        stopped working before release, and it doesn&apos;t work on macOS 26 or macOS 27. Be careful with
        older articles and videos that still suggest it.
      </p>

      <H2 id="group-your-apps">Three ways to group your apps again</H2>
      <p>Which one suits you depends on what you used Launchpad for.</p>

      <H3 id="applications-folder-in-the-dock">1. Put the Applications folder in your Dock (built in, free)</H3>
      <p>This gets you closest to &ldquo;every app in a grid&rdquo;, with nothing to install.</p>
      <Steps>
        <li>Open a Finder window and choose <B>Go › Applications</B>.</li>
        <li>Drag the <B>Applications</B> folder to the right side of your Dock, past the line near the Trash.</li>
        <li>Control-click the new Dock icon and choose <B>View content as › Grid</B>.</li>
      </Steps>
      <p>
        Click it, and a grid of all your apps opens above the Dock. You can&apos;t make folders inside it or
        change its order, though. It&apos;s alphabetical.
      </p>

      <H3 id="folders-of-aliases">2. Make your own folders of aliases in the Dock (built in, free)</H3>
      <p>
        If you mostly used Launchpad folders, like a &ldquo;Work&rdquo; folder or a &ldquo;Photo&rdquo; folder,
        you can rebuild them as folders in the Dock. The trick is to fill them with <B>aliases</B>, small
        shortcuts that point to apps, never the apps themselves.
      </p>
      <Steps>
        <li>In Finder, make a new folder, for example in your Documents folder, and name it &ldquo;Work&rdquo;.</li>
        <li>
          Open the Applications folder. Hold <B>Option</B> and <B>Command</B> and drag each app you want into
          your new folder. The pointer shows a small curved arrow, which means you&apos;re making an alias.
        </li>
        <li>Drag the folder to the right side of your Dock.</li>
        <li>Control-click it and choose <B>View content as › Grid</B> and <B>Display as › Folder</B>.</li>
      </Steps>
      <Warning title="Leave your apps in the Applications folder.">
        Dragging without holding Option and Command <em>moves</em> the app. Many apps expect to stay in
        Applications: they can stop updating, App Store updates can fail, and some won&apos;t open properly.
        If Finder moves an app by mistake, press <B>Command-Z</B> right away, or drag it back to Applications.
      </Warning>
      <p>
        This works, but it takes a few minutes per folder. Every folder icon in the Dock looks the same, and
        you have to add new apps by hand.
      </p>

      <H3 id="dockpops">3. Use DockPops (free, with a one-time Premium upgrade)</H3>
      <p>
        We make DockPops for exactly this. It puts folders of apps in your Dock. Click one and its apps open
        in a grid right above it, much like a Launchpad folder, only in the Dock where you already click.
      </p>
      <Bullets>
        <li><B>Build a folder in seconds.</B> In DockPops, a folder is called a <B>Pop</B>. Make one, click <B>Add Apps…</B> and pick apps from a list of everything on your Mac.</li>
        <li><B>Your apps stay where they are.</B> A Pop holds shortcuts, so nothing moves out of the Applications folder. You don&apos;t need Finder or aliases.</li>
        <li><B>Give each folder its own Dock icon.</B> A Pop&apos;s Dock icon shows the icons of the apps inside it, so you can tell your Work folder from your Photo folder at a glance. With <B>Multiple Dock Icons</B>, every Pop gets its own icon in the Dock.</li>
        <li><B>Arrange it your way.</B> Drag apps into any order. Put files, folders and links in a Pop too.</li>
        <li><B>Open it from the keyboard.</B> Give a Pop a keyboard shortcut and it opens at your pointer, from any app.</li>
        <li><B>Start your day with one click.</B> <B>Open All</B> launches every app in a Pop at once.</li>
      </Bullets>
      <GetDockPops location="guide_launchpad" />
      <p>
        <B>One honest difference:</B> DockPops doesn&apos;t fill your screen with every app the way Launchpad
        did. It shows the groups you make. If what you miss is a full-screen grid of everything, search the
        Mac App Store for &ldquo;Launchpad&rdquo;. Several apps recreate that look.
      </p>

      <H2 id="which-should-you-pick">Which should you pick?</H2>
      <Table
        head={["You miss…", "Try"]}
        rows={[
          ["Seeing every app at once", "The Applications folder in your Dock (option 1), or a full-screen Launchpad-style app"],
          ["Your folders", "Folders of aliases in the Dock (option 2) or DockPops (option 3)"],
          ["Folders you can tell apart, keyboard shortcuts, opening a set of apps together", "DockPops"],
        ]}
      />
      <p>
        Want a tidier Dock overall? See <A href="/guides/customize-mac-dock">How to customize and organize
        your Mac Dock</A>.
      </p>
    </Guide>
  );
}
