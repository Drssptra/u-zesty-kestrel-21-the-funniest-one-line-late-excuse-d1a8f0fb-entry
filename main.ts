import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry I'm late — my elevator got stuck, and the only other passenger insisted on finishing his TED Talk about punctuality.";

console.log(entry);

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
  } catch {
    // Keep going: one unwritable target should not stop the other write.
  }
}
