// Hook PostToolUse: verifica que CONTENT.es y CONTENT.en tengan la misma estructura.
// Sale con código 2 (y el detalle en stderr) para que Claude lo vea y lo corrija.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
const edited = (input.tool_input && input.tool_input.file_path) || "";
if (!/[\\/]js[\\/]content\.js$/.test(edited)) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const code = fs.readFileSync(path.join(root, "js", "content.js"), "utf8");

let CONTENT;
try {
  CONTENT = vm.runInNewContext(code + "\n;CONTENT");
} catch (err) {
  console.error(`js/content.js no se puede evaluar: ${err.message}`);
  process.exit(2);
}

const kind = (v) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);
const diffs = [];

function compare(es, en, at) {
  if (kind(es) !== kind(en)) {
    diffs.push(`${at}: es es ${kind(es)}, en es ${kind(en)}`);
  } else if (kind(es) === "array") {
    if (es.length !== en.length) diffs.push(`${at}: es tiene ${es.length} elementos, en tiene ${en.length}`);
    for (let i = 0; i < Math.min(es.length, en.length); i++) compare(es[i], en[i], `${at}[${i}]`);
  } else if (kind(es) === "object") {
    for (const key of new Set([...Object.keys(es), ...Object.keys(en)])) {
      if (!(key in en)) diffs.push(`${at}.${key}: falta en en`);
      else if (!(key in es)) diffs.push(`${at}.${key}: falta en es`);
      else compare(es[key], en[key], `${at}.${key}`);
    }
  }
}

compare(CONTENT.es, CONTENT.en, "CONTENT");
if (diffs.length) {
  console.error("CONTENT.es y CONTENT.en no tienen la misma estructura:\n- " + diffs.join("\n- "));
  process.exit(2);
}
