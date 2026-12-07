import type { ImageMetadata } from "astro";
import wiipartyrecomp from "../assets/shots/wiipartyrecomp.png";
import nivra from "../assets/shots/nivra.png";
import pool from "../assets/shots/pool.png";

export type Category = "recomp" | "apps" | "games" | "certs";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "recomp", label: "Reverse engineering" },
  { id: "apps", label: "Apps" },
  { id: "games", label: "Games" },
  { id: "certs", label: "Certifications" },
];

export interface Project {
  name: string;
  tagline: string;
  category: Category;
  site: string;
  source: string;
  icon: string;
  shot: ImageMetadata;
}

export const projects: Project[] = [
  {
    name: "Wii Party Recomp",
    tagline: "Wii Party, native on PC with no emulator.",
    category: "recomp",
    site: "https://wiipartyrecomp.arelkair.dev",
    source: "https://github.com/arelkair/wiiparty-recomp",
    icon: "/icons/wiipartyrecomp.svg",
    shot: wiipartyrecomp,
  },
  {
    name: "Nivra",
    tagline: "A private organizer that lives in your browser.",
    category: "apps",
    site: "https://nivra.arelkair.dev",
    source: "https://github.com/arelkair/nivra",
    icon: "/icons/nivra.svg",
    shot: nivra,
  },
  {
    name: "Pool",
    tagline: "8-ball against a friend with a four-letter code.",
    category: "games",
    site: "https://pool.arelkair.dev",
    source: "https://github.com/arelkair/pool",
    icon: "/icons/pool.svg",
    shot: pool,
  },
];
