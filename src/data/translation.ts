export interface Step {
  says: string;
  from: string[];
  to: string[];
}

export const steps: Step[] = [
  {
    says: "Start the total at zero and note how many numbers there are.",
    from: ["li    r5, 0", "mtctr r4"],
    to: ["c.r[5] = 0x0u;", "c.ctr = c.r[4];"],
  },
  {
    says: "Read one number from memory.",
    from: ["lwz   r6, 0(r3)"],
    to: ["ea = c.r[3] + 0x0u;", "c.r[6] = wp::rd32(ea);"],
  },
  {
    says: "Add it to the total.",
    from: ["add   r5, r5, r6"],
    to: ["c.r[5] = c.r[5] + c.r[6];"],
  },
  {
    says: "Move to the next number and repeat until none are left.",
    from: ["addi  r3, r3, 4", "bdnz  80004008"],
    to: ["c.r[3] = c.r[3] + 0x4u;", "c.ctr--;", "if (c.ctr != 0) {", "  WP_POLL(c);", "  goto L_80004008;", "}"],
  },
  {
    says: "Hand back the total.",
    from: ["mr    r3, r5", "blr"],
    to: ["c.r[3] = c.r[5] | c.r[5];", "return;"],
  },
];
