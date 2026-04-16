import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const scope = path.join(root, "node_modules", "@tailwindcss");

/** @type {string[]} */
let required = [];
const { platform, arch } = process;

if (platform === "darwin") {
  required = [arch === "arm64" ? "oxide-darwin-arm64" : "oxide-darwin-x64"];
} else if (platform === "linux") {
  if (arch === "arm64") {
    required = ["oxide-linux-arm64-gnu", "oxide-linux-arm64-musl"];
  } else if (arch === "x64") {
    required = ["oxide-linux-x64-gnu", "oxide-linux-x64-musl"];
  } else if (arch === "arm") {
    required = ["oxide-linux-arm-gnueabihf"];
  }
} else if (platform === "win32") {
  required = [arch === "arm64" ? "oxide-win32-arm64-msvc" : "oxide-win32-x64-msvc"];
} else if (platform === "freebsd" && arch === "x64") {
  required = ["oxide-freebsd-x64"];
} else if (platform === "android" && arch === "arm64") {
  required = ["oxide-android-arm64"];
}

if (required.length === 0) {
  process.exit(0);
}

const major = Number.parseInt(process.versions.node.split(".")[0] ?? "0", 10);
if (major < 20) {
  console.error(
    "[xiaohongshu-scraper] 当前 Node 版本过低（需要 >= 20，Next 16 / Tailwind Oxide 要求）。\n" +
      "请执行: nvm use（项目根目录含 .nvmrc）或升级 Node 后重新运行 pnpm install。",
  );
  process.exit(1);
}

const ok = required.some((name) => fs.existsSync(path.join(scope, name)));
if (!ok) {
  console.error(
    "[xiaohongshu-scraper] 未找到 Tailwind Oxide 平台包（期望以下之一: " +
      required.join(", ") +
      "）。\n" +
      "请删除 node_modules 与 pnpm-lock.yaml 后，在 Node >= 20 环境下执行 pnpm install。",
  );
  process.exit(1);
}
