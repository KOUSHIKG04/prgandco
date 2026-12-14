// Compiles content/**/*.md into generated/content.json so the site never reads
// the filesystem at runtime (Cloudflare Workers has none).
//
//   node scripts/build-content.mjs          build once
//   node scripts/build-content.mjs --dev    build, rebuild on change, and run `next dev`
//
// Frontmatter is validated by the site's zod schemas when the JSON is loaded.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = path.resolve(import.meta.dirname, "..");
const contentDir = path.join(root, "content");
const outFile = path.join(root, "generated", "content.json");
const collections = ["services", "insights", "pages", "people", "careers"];

function build() {
  const out = {};
  for (const name of collections) {
    const dir = path.join(contentDir, name);
    // A folder with no entries yet (e.g. careers with no vacancies) may be missing.
    if (!fs.existsSync(dir)) {
      out[name] = [];
      continue;
    }
    out[name] = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .sort()
      .map((file) => {
        const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
        return { file: `content/${name}/${file}`, slug: file.replace(/\.md$/, ""), data, body: content.trim() };
      });
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const json = JSON.stringify(out, null, 2) + "\n";
  // Only write when changed, so the dev server does not reload needlessly.
  if (!fs.existsSync(outFile) || fs.readFileSync(outFile, "utf8") !== json) fs.writeFileSync(outFile, json);
}

build();
console.log("content: generated/content.json updated");

if (process.argv.includes("--dev")) {
  let timer;
  fs.watch(contentDir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
        console.log("content: rebuilt");
      } catch (e) {
        console.error("content:", e.message);
      }
    }, 100);
  });
  const next = spawn("npx", ["next", "dev", ...process.argv.slice(3)], { stdio: "inherit", shell: true });
  next.on("exit", (code) => process.exit(code ?? 0));
}
