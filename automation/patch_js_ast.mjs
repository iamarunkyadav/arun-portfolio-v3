#!/usr/bin/env node
/**
 * AST-safe JavaScript string-literal & template-literal patcher.
 * Uses @babel/parser, @babel/traverse, and @babel/generator.
 * Mutates ONLY StringLiteral and TemplateElement nodes so JS identifiers,
 * object keys (like Z.jetbrains), and hydration syntax are never corrupted.
 *
 * Usage:
 *   node automation/patch_js_ast.mjs [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const CONFIG_PATH = path.join(REPO_ROOT, "automation", "config.json");
const REPLACEMENTS_PATH = path.join(REPO_ROOT, "content", "replacements.json");

const dryRun = process.argv.includes("--dry-run");

function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function globToRegExp(globPattern) {
  const escaped = globPattern
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*\*/g, "__DOUBLE_STAR__")
    .replace(/\*/g, "[^/]*")
    .replace(/__DOUBLE_STAR__/g, ".*");
  return new RegExp(`^${escaped}$`);
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      out.push(full);
    }
  }
  return out;
}

function applyRule(value, rule) {
  if (rule.match_type === "exact") {
    return value === rule.old ? { value: rule.new, changed: true } : { value, changed: false };
  }
  if (value.includes(rule.old)) {
    return { value: value.split(rule.old).join(rule.new), changed: true };
  }
  return { value, changed: false };
}

async function main() {
  let parser;
  let traverseMod;
  let generateMod;
  try {
    parser = await import("@babel/parser");
    traverseMod = await import("@babel/traverse");
    generateMod = await import("@babel/generator");
  } catch (err) {
    console.error(
      "ERROR: Missing Babel AST packages. Install once with: " +
        "npm install --save-dev @babel/parser @babel/traverse @babel/generator"
    );
    process.exit(2);
  }

  const traverse = traverseMod.default?.default || traverseMod.default || traverseMod;
  const generate = generateMod.default?.default || generateMod.default || generateMod;

  const cfg = loadJson(CONFIG_PATH);
  const repl = loadJson(REPLACEMENTS_PATH);
  const distDir = path.join(REPO_ROOT, cfg.dist_dir);
  const rules = (repl.js_exact_or_substring || []).map((r) => ({
    ...r,
    matcher: globToRegExp(r.scope),
  }));

  const jsFiles = walkFiles(distDir);
  let filesChanged = 0;
  let totalReplacements = 0;

  for (const filePath of jsFiles) {
    const rel = path.relative(distDir, filePath).split(path.sep).join("/");
    const matchingRules = rules.filter((r) => r.matcher.test(rel));
    if (matchingRules.length === 0) continue;

    const source = fs.readFileSync(filePath, "utf8");
    let ast;
    try {
      ast = parser.parse(source, {
        sourceType: "unambiguous",
        plugins: ["jsx", "dynamicImport", "importMeta", "optionalChaining", "nullishCoalescingOperator"],
      });
    } catch (parseErr) {
      console.error(`PARSE ERROR in ${rel}: ${parseErr.message}`);
      process.exit(1);
    }

    let fileChanges = 0;
    traverse(ast, {
      StringLiteral(nodePath) {
        let cur = nodePath.node.value;
        for (const rule of matchingRules) {
          const res = applyRule(cur, rule);
          if (res.changed) {
            cur = res.value;
            fileChanges += 1;
          }
        }
        if (cur !== nodePath.node.value) {
          nodePath.node.value = cur;
        }
      },
      TemplateElement(nodePath) {
        const rawVal = nodePath.node.value.raw;
        const cookedVal = nodePath.node.value.cooked ?? rawVal;
        let curRaw = rawVal;
        let curCooked = cookedVal;
        for (const rule of matchingRules) {
          const resRaw = applyRule(curRaw, rule);
          if (resRaw.changed) {
            curRaw = resRaw.value;
            curCooked = applyRule(curCooked, rule).value;
            fileChanges += 1;
          }
        }
        if (curRaw !== rawVal) {
          nodePath.node.value.raw = curRaw;
          nodePath.node.value.cooked = curCooked;
        }
      },
    });

    if (fileChanges > 0) {
      filesChanged += 1;
      totalReplacements += fileChanges;
      if (!dryRun) {
        const output = generate(ast, { retainLines: false, compact: true, jsescOption: { minimal: true } }, source);
        fs.writeFileSync(filePath, output.code, "utf8");
      }
    }
  }

  const mode = dryRun ? "DRY-RUN" : "APPLIED";
  console.log(`[${mode}] JS AST scanned=${jsFiles.length} files_changed=${filesChanged} total_replacements=${totalReplacements}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
