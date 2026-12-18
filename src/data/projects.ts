import type { ImageMetadata } from "astro";
import type { IconName } from "./icons";
import { downloadUrl } from "./releases";
import type { Key } from "../i18n";
import wiiIcon from "../assets/work/wiiparty-icon.png";

export type Block =
  | { p: Key }
  | { files: [string, Key][] }
  | { figure: ImageMetadata; alt: Key };

export interface Project {
  slug: string;
  name: string;
  href: string;
  status: "statusLive" | "statusDev";
  since: Key;
  summary: Key;
  lead: Key;
  stack: string[];
  links: [Key, string, IconName][];
  icon: ImageMetadata;
  facts: [Key, string][];
  progress?: [Key, number, Key][];
  sections: { title: Key; blocks: Block[] }[];
}

export const projects: Project[] = [
  {
    slug: "wii-party-recomp",
    name: "Wii Party Recomp",
    href: "https://wiipartyrecomp.arelkair.dev",
    status: "statusDev",
    since: "monthSep",
    summary: "wiiSummary",
    lead: "wiiLead",
    stack: ["C++", "Python", "Direct3D 11", "OpenGL", "SDL3"],
    links: [
      ["linkOpen", "https://wiipartyrecomp.arelkair.dev", "out"],
      ["linkSource", "https://github.com/arelkair/wiiparty-recomp", "code"],
      ["linkDownload", downloadUrl, "download"],
    ],
    icon: wiiIcon,
    facts: [
      ["factRuns", "Windows 10 and 11, 64-bit. Linux is experimental"],
      ["factDisc", "Your own copy from Europe or the USA. Japan is experimental"],
      ["factSpace", "About 5 GB of free space and 4 GB of memory"],
      ["factTime", "About 10 minutes to build on a 6-core processor"],
      ["factLicense", "GPL-3.0-or-later"],
    ],
    progress: [
      ["pToolchain", 100, "pToolchainNote"],
      ["pRuntime", 100, "pRuntimeNote"],
      ["pGraphics", 100, "pGraphicsNote"],
      ["pAudio", 100, "pAudioNote"],
      ["pFlow", 90, "pFlowNote"],
      ["pInput", 80, "pInputNote"],
      ["pPc", 80, "pPcNote"],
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

