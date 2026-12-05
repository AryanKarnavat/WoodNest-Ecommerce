import fs from 'node:fs';
import path from 'node:path';
import { transformSync } from 'esbuild';

const TARGET_DIRS = ['src', 'tests'];
const VALID_EXTS = new Set(['.js', '.jsx']);

function collectFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else if (VALID_EXTS.has(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

const files = TARGET_DIRS.flatMap(collectFiles);
const errors = [];

for (const file of files) {
  const code = fs.readFileSync(file, 'utf8');
  const loader = file.endsWith('.jsx') ? 'jsx' : 'js';

  try {
    transformSync(code, { loader, format: 'esm' });
  } catch (err) {
    errors.push(`${file}: syntax error — ${err.message}`);
    continue;
  }

  const lines = code.split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (/^\s*var\s+/.test(line)) {
      errors.push(`${file}:${idx + 1}: unexpected 'var' declaration (use 'const' or 'let')`);
    }
    if (/^\s*debugger\b/.test(line)) {
      errors.push(`${file}:${idx + 1}: unexpected 'debugger' statement`);
    }
  });
}

if (errors.length > 0) {
  for (const msg of errors) {
    console.error(`error: ${msg}`);
  }
  process.exit(1);
}

console.log(`Lint passed: ${files.length} files checked, 0 errors.`);
