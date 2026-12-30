/**
 * Tạo js/icons.js chỉ gồm các icon Lucide đang dùng trong index.html và js/app.js,
 * thay cho việc tải toàn bộ thư viện (~530 KB) từ CDN.
 */
const fs = require("fs");
const path = require("path");
const lucide = require("lucide");

const root = path.join(__dirname, "..");
const source = ["index.html", "js/app.js"]
  .map((f) => fs.readFileSync(path.join(root, f), "utf8"))
  .join("\n");

const names = new Set();
for (const m of source.matchAll(/data-lucide="([a-z0-9-]+)"/g)) names.add(m[1]);
for (const m of source.matchAll(/\bicon:\s*"([a-z0-9-]+)"/g)) names.add(m[1]);

const toPascal = (s) => s.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("");
const icons = {};
for (const name of [...names].sort()) {
  const node = lucide[toPascal(name)] || lucide.icons[toPascal(name)];
  if (!Array.isArray(node)) throw new Error(`Không tìm thấy icon Lucide: "${name}"`);
  icons[name] = node
    .map(([tag, attrs]) => {
      const attrText = Object.entries(attrs)
        .filter(([k]) => k !== "key")
        .map(([k, v]) => ` ${k}="${v}"`)
        .join("");
      return `<${tag}${attrText}/>`;
    })
    .join("");
}

fs.writeFileSync(
  path.join(root, "js/icons.js"),
  `/* File tự sinh bởi build/build-icons.js (npm run build), không sửa tay. Icon: Lucide, giấy phép ISC. */\nwindow.LUCIDE_ICONS = ${JSON.stringify(icons, null, 1)};\n`
);
console.log(`js/icons.js: ${names.size} icon`);
