/** Every guide, newest first: the guides page lists them and the sitemap includes them.
    Add a guide here when you add its page under app/(en)/guides/. */
export const GUIDES = [
  {
    path: "/guides/launchpad-on-mac",
    title: "Launchpad on Mac: where it went, and how to group your apps again",
    summary: "macOS 27 has no Launchpad. What replaced it, and three ways to put your apps into groups again.",
  },
  {
    path: "/guides/customize-mac-dock",
    title: "How to customize and organize your Mac Dock",
    summary: "The settings worth changing, stacks, folders of apps, spacers and icon styles.",
  },
] as const;
