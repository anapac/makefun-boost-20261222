import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const { posts } = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as {
  posts: string[];
};
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(out, { recursive: true });
const valid = posts.filter((p) => p.startsWith("https://x.com/leo_thoomaz/status/"));
writeFileSync(join(out, "tuesday.txt"), valid.join("\n") + "\n");
console.log(`Tuesday boost: ${valid.length} post(s) in the entry`);
