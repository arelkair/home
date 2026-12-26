import { steps } from "./translation";

export const words = ["38A00000", "7C8903A6", "80C30000", "7CA53214", "38630004", "4200FFF4", "7CA32B78", "4E800020"];

export const layers = [
  { id: "screen", label: "Screen", title: "What you see", text: "A game running on your PC, with no emulator." },
  { id: "source", label: "C++", title: "What I generate", text: "C++ that takes the same steps as the original.", code: steps.flatMap((step) => step.to) },
  { id: "machine", label: "PowerPC", title: "What the game was", text: "Instructions for the PowerPC processor inside a Wii.", code: steps.flatMap((step) => step.from) },
  { id: "bytes", label: "Disc", title: "What is on the disc", text: "Bytes. This is where I start.", code: words },
];
