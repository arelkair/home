export type Kind = "new" | "fix" | "fast";

export interface Release {
  version: string;
  date: string;
  kind: Kind;
  text: string;
}

export const releaseUrl = (version: string) => `https://github.com/arelkair/wiiparty-recomp/releases/tag/v${version}-alpha`;

export const downloadUrl = "https://wiipartyrecomp.arelkair.dev/download";

export const releases: Release[] = [
  { version: "0.1.30", date: "2026-12-14", kind: "fix", text: "Fixes the install that stopped at 39%" },
  { version: "0.1.29", date: "2026-12-07", kind: "new", text: "New controls page and in-game menu, and install errors in the report" },
  { version: "0.1.28", date: "2026-11-28", kind: "new", text: "A check that helps find out if online play can work between different PCs" },
  { version: "0.1.27", date: "2026-11-25", kind: "fix", text: "Fixes a launcher bug that could delete the games folder" },
  { version: "0.1.26", date: "2026-11-23", kind: "new", text: "Discord status, complete problem reports and better screenshots" },
  { version: "0.1.25", date: "2026-11-20", kind: "fix", text: "Stops late graphics copies from overwriting the game's memory" },
  { version: "0.1.24", date: "2026-11-20", kind: "fix", text: "Fixes two install failures on Windows" },
  { version: "0.1.23", date: "2026-11-19", kind: "fix", text: "Fixes the lower frame rate while the window has focus" },
  { version: "0.1.22", date: "2026-11-19", kind: "fast", text: "Board Game Island and the 3D menus run much faster" },
  { version: "0.1.21", date: "2026-11-19", kind: "new", text: "Experimental support for Japanese discs" },
  { version: "0.1.20", date: "2026-11-13", kind: "fast", text: "Fewer stalls on the graphics card, and real controller pictures" },
  { version: "0.1.19", date: "2026-10-25", kind: "new", text: "A controller picture on the Controls page" },
  { version: "0.1.18", date: "2026-10-22", kind: "new", text: "Gamepad buttons are named as printed on the controller" },
  { version: "0.1.17", date: "2026-10-22", kind: "new", text: "Change controls without leaving the game, and Mii names in any script" },
  { version: "0.1.16", date: "2026-10-22", kind: "new", text: "Mouse motion, button icons and one player per gamepad" },
  { version: "0.1.15", date: "2026-10-20", kind: "new", text: "The Miis page accepts any file, also by drag and drop" },
  { version: "0.1.14", date: "2026-10-20", kind: "new", text: "Motion controls with gamepads" },
  { version: "0.1.13", date: "2026-10-14", kind: "fix", text: "Installs in folders with spaces, and downloads no longer hang" },
  { version: "0.1.12", date: "2026-10-13", kind: "fix", text: "Fixes hair color, glasses and eyebrows in the Mii editor" },
  { version: "0.1.11", date: "2026-10-13", kind: "new", text: "A Mii editor in the launcher" },
  { version: "0.1.10", date: "2026-10-13", kind: "new", text: "The PC keys appear on the minigame explanation screens" },
  { version: "0.1.9", date: "2026-10-10", kind: "new", text: "Wii Remote speaker sound and an options menu for the mouse" },
  { version: "0.1.8", date: "2026-10-10", kind: "fast", text: "A faster graphics thread and the last missing hardware parts" },
  { version: "0.1.7", date: "2026-10-10", kind: "fix", text: "Each disc version keeps its own game up to date" },
  { version: "0.1.6", date: "2026-10-07", kind: "fix", text: "Fixes the crashes in Mii selection and several minigames" },
  { version: "0.1.5", date: "2026-10-07", kind: "new", text: "Diagnostics to find the remaining crashes" },
  { version: "0.1.4", date: "2026-10-07", kind: "fix", text: "Fixes crashes and system freezes" },
  { version: "0.1.3", date: "2026-10-06", kind: "fast", text: "A smoother frame rate and faster game logic" },
  { version: "0.1.2", date: "2026-09-29", kind: "new", text: "A launcher that updates itself, and a first Linux version" },
  { version: "0.1.1", date: "2026-09-28", kind: "fast", text: "A new launcher, and a build twice as fast" },
  { version: "0.1.0", date: "2026-09-26", kind: "new", text: "The first public build" },
];

export const linkTo = (version: string) => (version === releases[0].version ? downloadUrl : releaseUrl(version));
