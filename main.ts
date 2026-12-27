// A bowl with a handle: specific scene, unexpected turn, one line.
// Sixteen candidates were written and compared this round; this one landed fastest.
// Edit alpha this session: hook kept, wording tightened under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "The gust flipped me inside out at the bus stop, so I finished the commute as a rain-collecting bowl with a handle and no dignity." + "\n");
// Edit beta this session: final line locked at 129 characters.
