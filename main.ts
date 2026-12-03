import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `5 minutes or less a day, at your desk, no equipment. All moves seated or supported, gentle ranges only, never bounce \u2014 stop if anything hurts.
Mon RELEASE 10:00: ear-to-shoulder 15s x2/side, shoulder rolls 10 back, chin tucks 8x3s.
Tue REST 10:00: gaze 20ft away 20s x3, slow blinks 10, sit tall, blade squeeze 5s x5.
Wed MOBILISE 14:00: seated march 20, chair twist 20s/side, ankle circles 10 each way.
Thu RESET 10:00: breathe in 4 out 6 x5, wrist circles 10 each way, palm press 15s x2, finger spreads 10.
Fri CHAIN 14:00: neck half-circles 5 each way, overhead reach 15s, hamstring stretch 20s/leg, arch-round back 8.
Sat STRENGTH 10:00: chin tucks 10x5s, blade squeezes 10x5s, slow calf raises 10.
Sun LOCK-IN 16:00: repeat your best day slowly, note what helped, set next week's reminder.`;

// Gate self-check: UTF-8 text, 1-1000 chars, not only whitespace,
// and no trailing newline (the entry contract is exact bytes).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars`);
}
if (ENTRY.endsWith("\n") || ENTRY.endsWith("\r")) {
  throw new Error("entry gate failed: trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
