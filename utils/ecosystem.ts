// The apps of the ecosystem section. Text lives in the locales under
// `ecosystem.apps.<key>`; adding an app is one entry here plus its two
// descriptions and its logo in public/ecosystem/.

export type EcosystemApp = {
  key: string;
  name: string;
  logo: string;
  repo: string;
  stack: string[];
  // Where it runs besides the browser.
  platforms?: string[];
  // Forks name the project they build on.
  upstream?: { name: string; url: string };
};

export type EcosystemGroup = { key: string; apps: EcosystemApp[] };

export const ecosystem: EcosystemGroup[] = [
  {
    key: "apps",
    apps: [
      {
        key: "bifrost",
        name: "Bifrost",
        logo: "/ecosystem/bifrost.svg",
        repo: "https://github.com/zurdi15/bifrost",
        stack: ["FastAPI", "Go", "Vue 3", "Capacitor"],
        platforms: ["Android"],
      },
      {
        key: "norna",
        name: "Norna",
        logo: "/ecosystem/norna.svg",
        repo: "https://github.com/zurdi15/norna",
        stack: ["Go", "Vue 3", "Audhumla"],
        platforms: ["PWA"],
        upstream: { name: "Vikunja", url: "https://vikunja.io" },
      },
      {
        key: "turtletrips",
        name: "TurtleTrips",
        logo: "/ecosystem/turtletrips.svg",
        repo: "https://github.com/zurdi15/turtletrips",
        stack: ["FastAPI", "Vue 3", "Audhumla"],
        platforms: ["PWA"],
      },
      {
        key: "berserk",
        name: "Berserk",
        logo: "/ecosystem/berserk.svg",
        repo: "https://github.com/zurdi15/berserk",
        stack: ["FastAPI", "Vue 3", "Audhumla"],
        platforms: ["Android", "Wear OS"],
      },
      {
        key: "muninn",
        name: "Muninn",
        logo: "/ecosystem/muninn.webp",
        repo: "https://github.com/zurdi15/muninn",
        stack: ["FastAPI", "Vue 3", "Audhumla"],
      },
      {
        key: "reorganizer",
        name: "Reorganizer",
        logo: "/ecosystem/reorganizer.svg",
        repo: "https://github.com/zurdi15/reorganizer",
        stack: ["FastAPI", "Vue 3", "Audhumla"],
        platforms: ["PWA"],
      },
    ],
  },
  {
    key: "foundations",
    apps: [
      {
        key: "audhumla",
        name: "Audhumla",
        logo: "/ecosystem/audhumla.svg",
        repo: "https://github.com/zurdi15/audhumla",
        stack: ["Vue 3", "TypeScript", "Tailwind 4"],
      },
      {
        key: "syn",
        name: "Syn",
        logo: "/ecosystem/syn.svg",
        repo: "https://github.com/zurdi15/syn",
        stack: ["Go", "React"],
        upstream: { name: "Authelia", url: "https://www.authelia.com" },
      },
    ],
  },
];
