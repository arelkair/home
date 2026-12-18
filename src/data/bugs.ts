import { releaseUrl } from "./releases";

export interface Bug {
  title: string;
  cause: string;
  fix: string;
  link: [string, string];
}

export const bugs: Bug[] = [
  {
    title: "The game ran slower while you were playing it",
    cause: "The frame rate dropped only when the window had focus. The emulated Bluetooth was asking every remote whether it wanted to wake up, even remotes already connected. That made up to 80,000 input reads a second.",
    fix: "It now asks only the remotes that are not connected. The player who reported it measured about 200 reads a second and a steady frame rate.",
    link: ["Read the full story", "/blog/slower-when-you-play"],
  },
  {
    title: "Picking a Mii at triple resolution crashed the game",
    cause: "The graphics card copies some pictures back to memory. On a busy card a copy could arrive late and land on top of data the game had just loaded there.",
    fix: "Each copy now checks that its destination has not changed before it is written. The same player confirmed the crash was gone.",
    link: ["Release notes for 0.1.25", releaseUrl("0.1.25")],
  },
  {
    title: "The install stopped at 39%",
    cause: "The launcher left out one source file that the build asks for, so every clean install of two versions failed. It went unnoticed until a tester posted the install log.",
    fix: "The file is included since 0.1.30, and a failed install now saves its log and adds it to the report.",
    link: ["Read the full story", "/blog/stopped-at-39"],
  },
];
