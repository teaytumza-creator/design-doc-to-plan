#!/usr/bin/env node
/**
 * validate-skill.mjs — deterministic checks for a Mavis-style skill package.
 * Node.js built-ins only, no third-party dependencies.
 *
 * Usage:
 *   node scripts/validate-skill.mjs [skillDir]   # default: .skills/design-doc-to-plan
 *
 * Exit code 0 = all checks passed, 1 = at least one error.
 */
import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { join, basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const skillDir = resolve(process.argv[2] ?? join(here, "..", ".skills", "design-doc-to-plan"));
const errors = [];
const warnings = [];

const FORBIDDEN_IN_SKILL = [
  "README.md", "CHANGELOG.md", "INSTALLATION.md", "install.sh",
  ".env", ".env.example", ".gitignore", "requirements.txt"
];

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

/**
 * Minimal YAML frontmatter reader: handles "key: value" plus block scalars
 * ("|", ">", "|-", ">-") with indented continuation lines. A real YAML parser
 * is not needed here and would add a dependency.
 */
function parseFrontmatter(text) {
  const lines = text.split("\n");
  const data = {};
  for (let i = 0; i < lines.length; i++) {
    const m = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(lines[i]);
    if (!m) continue;
    const [, key, rawValue] = m;
    const value = rawValue.trim();
    if (value === "|" || value === ">" || value === "|-" || value === ">-") {
      const block = [];
      let j = i + 1;
      while (j < lines.length && (/^\s+/.test(lines[j]) || lines[j].trim() === "")) {
        if (lines[j].trim() === "" && !/^\s/.test(lines[j])) break;
        block.push(lines[j].replace(/^\s{2}/, ""));
        j++;
      }
      data[key] = block.join("\n").trim();
      i = j - 1;
    } else {
      data[key] = value.replace(/^["']|["']$/g, "");
    }
  }
  return data;
}

if (!existsSync(skillDir)) fail(`skill directory not found: ${skillDir}`);
else if (!statSync(skillDir).isDirectory()) fail(`not a directory: ${skillDir}`);

if (existsSync(skillDir)) {
  const skillMd = join(skillDir, "SKILL.md");
  if (!existsSync(skillMd)) {
    fail("SKILL.md is missing");
  } else {
    const raw = readFileSync(skillMd, "utf8");
    const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);

    if (!fm) {
      fail("SKILL.md has no YAML frontmatter delimited by ---");
    } else {
      const body = raw.slice(fm[0].length);
      const data = parseFrontmatter(fm[1]);

      const name = (data.name ?? "").trim();
      if (!name) fail("frontmatter: missing 'name'");
      else {
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) fail(`frontmatter: name '${name}' is not kebab-case`);
        if (name !== basename(skillDir)) fail(`frontmatter: name '${name}' != directory '${basename(skillDir)}'`);
      }

      const desc = (data.description ?? "").trim();
      if (!desc) fail("frontmatter: missing 'description'");
      else {
        const chars = desc.length;
        if (chars < 80) warn(`description is short (${chars} chars); make sure it states What + When + Near misses`);
        if (chars > 1200) warn(`description is long (${chars} chars); it loads on every trigger`);
        if (!/\bwhen\b|use this skill|triggers? on/i.test(desc)) warn("description does not say when to use it");
        if (!/do not|don't|not use|near miss/i.test(desc)) warn("description has no near-miss boundary");
      }

      const bodyLines = body.split("\n").length;
      if (bodyLines > 500) fail(`SKILL.md body is ${bodyLines} lines; move bulk into references/`);
      else if (bodyLines > 300) warn(`SKILL.md body is ${bodyLines} lines; consider moving bulk into references/`);

      for (const section of ["## Inputs to collect", "## Procedure", "## Output contract", "## Failure handling"]) {
        if (!body.includes(section)) fail(`SKILL.md missing section: ${section}`);
      }

      const links = [...body.matchAll(/references\/([\w.-]+\.md)/g)].map((m) => m[1]);
      for (const rel of new Set(links)) {
        if (!existsSync(join(skillDir, "references", rel))) fail(`reference not found: references/${rel}`);
      }
      if (links.length === 0) warn("no references/ links found; progressive disclosure unused");

      // Forbidden instructional sections in the skill body
      for (const heading of ["## When to use", "# Installation", "# README"]) {
        if (body.includes(heading)) warn(`SKILL.md contains a README-style section: ${heading}`);
      }
    }
  }

  const walk = (dir, depth = 0) => {
    if (depth > 3) return [];
    let out = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) out = out.concat(walk(full, depth + 1));
      else out.push(full);
    }
    return out;
  };
  for (const file of walk(skillDir)) {
    const rel = file.slice(skillDir.length + 1);
    if (FORBIDDEN_IN_SKILL.includes(rel)) fail(`forbidden file in skill package: ${rel}`);
  }
}

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`error ${e}`);
console.log(`\n${errors.length} error(s), ${warnings.length} warning(s) — ${skillDir}`);
process.exit(errors.length ? 1 : 0);
