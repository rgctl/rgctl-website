#!/usr/bin/env node
/**
 * Validate message catalogs before a locale is published.
 *
 * - English is the source of truth.
 * - Every other catalog must have exactly the same leaf keys.
 * - Empty string values are rejected.
 * - Locale JSON files must be valid.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const messagesDir = join(process.cwd(), "src/i18n/messages");
const files = readdirSync(messagesDir).filter((file) => file.endsWith(".json"));
const sourceFile = "en.json";
if (!files.includes(sourceFile)) {
  console.error(`[check-i18n] missing ${sourceFile}`);
  process.exit(1);
}

function flatten(value, prefix = "") {
  if (typeof value === "string") return { [prefix]: value };
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.entries(value).reduce(
      (acc, [key, child]) => ({ ...acc, ...flatten(child, prefix ? `${prefix}.${key}` : key) }),
      {},
    );
  }
  throw new Error(`unsupported message value at ${prefix || "(root)"}`);
}

function load(file) {
  try {
    return flatten(JSON.parse(readFileSync(join(messagesDir, file), "utf8")));
  } catch (error) {
    console.error(`[check-i18n] ${file}: ${error.message}`);
    process.exit(1);
  }
}

const source = load(sourceFile);
const sourceKeys = new Set(Object.keys(source));
let failed = false;

for (const file of files) {
  const flat = load(file);
  const keys = new Set(Object.keys(flat));

  for (const key of sourceKeys) {
    if (!keys.has(key)) {
      console.error(`[check-i18n] ${file}: missing key ${key}`);
      failed = true;
    } else if (flat[key].trim() === "") {
      console.error(`[check-i18n] ${file}: empty value for ${key}`);
      failed = true;
    }
  }
  for (const key of keys) {
    if (!sourceKeys.has(key)) {
      console.error(`[check-i18n] ${file}: unknown key ${key} (not in ${sourceFile})`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log(`[check-i18n] ${files.length} catalog(s) valid (source: ${sourceFile})`);
