// Every location in the Mikaverse, desktop-style.
// path: route, label: icon/start-menu text, title: window title bar text,
// glyph: which pixel icon to draw (see Desktop.jsx / Taskbar.jsx).

export const LOCATIONS = [
  { path: "/", label: "Spawn Point", title: "C:\\Mikaverse\\SpawnPoint.exe", glyph: "portal" },
  { path: "/shop", label: "Cosmic Shop", title: "C:\\Mikaverse\\CosmicShop.exe", glyph: "cart" },
  { path: "/codex", label: "The Codex", title: "C:\\Mikaverse\\Codex.exe", glyph: "book" },
  { path: "/storyhub", label: "Storytelling HUB", title: "C:\\Mikaverse\\StoryHub.exe", glyph: "scroll" },
  { path: "/lore", label: "Lore & Characters", title: "C:\\Mikaverse\\Lore.exe", glyph: "moon" },
  { path: "/miko", label: "Miko's Page", title: "C:\\Mikaverse\\Miko.exe", glyph: "paw" },
  { path: "/featureMe", label: "Feature Me", title: "C:\\Mikaverse\\FeatureMe.exe", glyph: "star" },
  { path: "/adhd", label: "ADHD Resource Hub", title: "C:\\Mikaverse\\ADHDHub.exe", glyph: "bulb" },
  { path: "/about", label: "About Mikachu", title: "C:\\Mikaverse\\AboutMikachu.txt", glyph: "id" },
  { path: "/contact", label: "Contact Us", title: "C:\\Mikaverse\\Contact.exe", glyph: "mail" },
];

export const RADIO = {
  label: "Velvet Rift Radio",
  sublabel: "112.9 FM",
  title: "C:\\Mikaverse\\VelvetRiftRadio.exe",
  glyph: "radio",
  kitUrl: "https://mikachu29.gumroad.com/l/qihrbl",
};

export function locationForPath(pathname) {
  return (
    LOCATIONS.find((loc) => loc.path === pathname) ||
    LOCATIONS.find((loc) => loc.path.toLowerCase() === pathname.toLowerCase()) ||
    LOCATIONS[0]
  );
}
