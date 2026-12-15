import type { ImageMetadata } from "astro";
import type { Key } from "../i18n";
import wiiIcon from "../assets/work/wiiparty-icon.png";

export type Block =
  | { p: Key }
  | { files: [string, Key][] }
  | { groups: [Key, Key][] }
  | { figure: ImageMetadata; alt: Key; portrait?: boolean };

export interface Project {
  slug: string;
  name: string;
  href: string;
  short: string;
  detail: string;
  status: "statusLive" | "statusDev";
  since: Key;
  summary: Key;
  lead: Key;
  stack: string[];
  links: [Key, string][];
  cover?: { src: ImageMetadata; alt: Key };
  icon?: ImageMetadata;
  facts: [Key, string][];
  progress?: [Key, number][];
  sections: { title: Key; blocks: Block[] }[];
}

export const projects: Project[] = [
  {
    slug: "wii-party-recomp",
    name: "Wii Party Recomp",
    href: "https://wiipartyrecomp.arelkair.dev",
    short: "Static recompilation of Wii Party for native PC.",
    detail: "In development, about 93% complete.",
    status: "statusDev",
    since: "monthSep",
    summary: "wiiSummary",
    lead: "wiiLead",
    stack: ["C++", "Python", "Direct3D 11", "OpenGL", "SDL3"],
    links: [
      ["linkOpen", "https://wiipartyrecomp.arelkair.dev"],
      ["linkSource", "https://github.com/arelkair/wiiparty-recomp"],
      ["linkDownload", "https://github.com/arelkair/wiiparty-recomp/releases"],
    ],
    icon: wiiIcon,
    facts: [
      ["factRuns", "Windows, Linux"],
      ["factLicense", "GPL-3.0-or-later"],
    ],
    progress: [
      ["pToolchain", 100],
      ["pRuntime", 100],
      ["pGraphics", 100],
      ["pAudio", 100],
      ["pFlow", 90],
      ["pInput", 80],
      ["pPc", 80],
    ],
    sections: [
      { title: "wiiWhatTitle", blocks: [{ p: "wiiWhat1" }] },
      { title: "wiiNowTitle", blocks: [{ p: "wiiNow1" }, { p: "wiiNow2" }] },
      {
        title: "wiiHowTitle",
        blocks: [
          { p: "wiiHow1" },
          { p: "wiiHow2" },
          {
            files: [
              ["recompiler/", "wRecompiler"],
              ["engine/src/core", "wCore"],
              ["engine/src/gpu", "wGpu"],
              ["engine/src/audio", "wAudio"],
              ["engine/src/input", "wInput"],
              ["games/wiiparty/", "wGame"],
            ],
          },
        ],
      },
      { title: "wiiCopyTitle", blocks: [{ p: "wiiCopy1" }] },
      { title: "wiiNextTitle", blocks: [{ p: "wiiNext1" }, { p: "wiiNext2" }] },
    ],
  },
];

export const overallProgress = 93;

