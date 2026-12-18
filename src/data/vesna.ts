export interface Phase {
  title: string;
  text: string;
  done: number;
  total: number;
}

export const vesna = {
  name: "Vesna Linux",
  path: "/work/vesna-linux",
  summary: "An independent Linux distribution, built from source and based on no other.",
  aim: "The goal is the performance of Gentoo without the effort: programs tuned for your processor, ready to install or compiled on your PC with your own options.",
  audience: "You will be able to change every part of it, whether you are new to Linux or know it well.",

  notice: {
    title: "Vesna Linux is not available yet",
    text: "It stays private until there is something to show. There is no ISO, no download, no installer, no public repository and no active domain.",
  },

  phases: [
    { title: "Repository and build environment", text: "An isolated place to build in, and tests from the first day.", done: 1, total: 1 },
    { title: "A base system that boots", text: "Own toolchain, minimal tools, kernel and a disk image.", done: 1, total: 1 },
    { title: "Package manager and self-hosting", text: "The first version of the manager, then Vesna rebuilding itself.", done: 4, total: 20 },
    { title: "Complete package manager", text: "Binary repositories, signed packages and a way back after an update.", done: 0, total: 1 },
    { title: "Graphics and first desktop", text: "Mesa, Wayland and PipeWire, with KDE Plasma or Hyprland. Not decided.", done: 0, total: 1 },
    { title: "Installer and ISO", text: "The first image that other people can install.", done: 0, total: 1 },
    { title: "Build farm", text: "Servers that compile the packages.", done: 0, total: 1 },
    { title: "Own desktop", text: "Comfortable to use, with a premium look.", done: 0, total: 1 },
  ] satisfies Phase[],

  estimate: "This is an estimate that counts phases, not effort. The phases are not the same size, so it does not say how much time is left.",

  built: [
    ["Build environment", "Isolated inside WSL2, with no access to Windows"],
    ["Toolchain", "Own cross toolchain: binutils 2.47, GCC 16.2 and glibc 2.44"],
    ["Basic tools", "bash 5.3, coreutils 9.12, util-linux 2.42, kmod, findutils, grep, sed and ncurses"],
    ["Kernel", "Linux 6.18.68, with the amdgpu driver as a module"],
    ["Startup", "Own init, and an ext4 image that boots to a shell in QEMU"],
    ["Audit", "Checks that Vesna built every file in the system, with nothing left from another distribution"],
    ["Tests", "More than 200 automatic checks"],
    ["Full rebuild", "One command, from nothing, in about 14 minutes on a Ryzen 5 7600X"],
  ],

  current: {
    title: "Now: the package manager",
    text: "It is written in Rust and is called vesna for now. Recipes are TOML files, each package is built in isolation and without network, and an install either finishes or leaves the system as it was, even if the power goes out.",
    done: ["Project skeleton", "Safe hashing of files", "Atomic writes and safe paths", "Recipe format and its validation"],
    next: ["Install, update and remove packages", "Rebuild Vesna with its own toolchain", "32-bit support"],
    targets: "The targets are to start in under 10 ms and answer a query in under 50 ms. They are targets, not results.",
  },

  plan: [
    ["Compatibility", "The whole Linux ecosystem: glibc, Flatpak, AppImage, Steam and Proton"],
    ["File system", "ext4 by default"],
    ["Kernel", "The 6.18 long-term series, with support for AMD graphics"],
    ["Processors", "A generic x86-64 base that starts on any 64-bit PC, and versions for znver4 and x86-64-v3 only where a benchmark proves they help"],
    ["Repositories", "core, extra, multilib for the 32-bit libraries Steam needs, and testing"],
    ["Installer", "vesnainstall, in the style of archinstall, with a choice of desktop"],
    ["Minimal profile", "Only a terminal, for the most performance"],
    ["Desktops", "Any desktop or window manager, and one of its own in the long term"],
    ["Addresses", "The domain vesnalinux.org is planned but not registered. The repositories of the vesnalinux organization on GitHub are private"],
  ],
};

const shares = vesna.phases.map(({ done, total }) => done / total);

export const finishedPhases = shares.filter((share) => share === 1).length;
export const vesnaProgress = Math.floor((shares.reduce((sum, share) => sum + share, 0) / shares.length) * 100);
