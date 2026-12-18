import type { IconName } from "./icons";
import { downloadUrl } from "./releases";

export interface Profile {
  name: string;
  label?: string;
  href: string;
  icon: IconName;
  use: string;
}

export const pages = [
  ["/work", "Work"],
  ["/about", "About"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export const profiles: Profile[] = [
  { name: "X", label: "Message me", href: "https://x.com/arelkair", icon: "x", use: "X is the quickest way to reach me" },
  { name: "GitHub", href: "https://github.com/arelkair", icon: "github", use: "Source code, releases and bug reports" },
  { name: "Discord", href: "https://discord.com/users/1505398694810357830", icon: "discord", use: "Direct messages" },
  { name: "YouTube", href: "https://www.youtube.com/@arelkair", icon: "youtube", use: "My channel" },
  { name: "TikTok", href: "https://www.tiktok.com/@arelkair", icon: "tiktok", use: "My profile" },
];

export interface Moment {
  date: string;
  label: string;
  text: string;
  link: [string, string];
}

export const timeline: Moment[] = [
  { date: "2026-05", label: "May 2026", text: "I published my first web page.", link: ["Open Hello World", "https://helloworld.arelkair.dev"] },
  { date: "2026-06", label: "June 2026", text: "I started this site. It has been rebuilt several times since.", link: ["See its source", "https://github.com/arelkair/home"] },
  {
    date: "2026-07",
    label: "July 2026",
    text: "I finished Introduction to Cybersecurity, a course by Cisco Networking Academy.",
    link: ["Verify it on Credly", "https://www.credly.com/badges/390ed8b6-5d51-4f74-a8ae-1e4c30a2f7c3"],
  },
  {
    date: "2026-09",
    label: "September 2026",
    text: "I released the first public build of Wii Party Recomp. The first Linux version came three days later.",
    link: ["Read the first release", "https://github.com/arelkair/wiiparty-recomp/releases/tag/v0.1.0-alpha"],
  },
  {
    date: "2026-12",
    label: "December 2026",
    text: "Version 0.1.30-alpha is out, the 31st release in under three months.",
    link: ["Download it", downloadUrl],
  },
];

export const tools: [string, string][] = [
  ["Python", "The recompiler, for PowerPC and for the audio chip"],
  ["C++", "The translated game, the engine that stands in for the Wii, and the launcher"],
  ["Direct3D 11 and OpenGL", "Graphics on Windows and on Linux"],
  ["SDL3", "Windows, sound and controllers"],
  ["Astro and TypeScript", "This site, which sends no JavaScript to your browser"],
];
