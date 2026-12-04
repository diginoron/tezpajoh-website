// Checks a file for characters outside the allowed set (Persian + ASCII + known symbols)
import { readFileSync } from 'fs';

const file = process.argv[2];
const text = readFileSync(file, 'utf8');

// Allowed: ASCII printable, guillemets, Persian/Arabic block, ZWNJ, dashes, emoji used in meta row
const allowed = /[\u0020-\u007E\u00AB\u00BB\u0600-\u06FF\u0750-\u077F\uFDFA\u200C\u2010-\u2015\u23F0-\u23FF\u2600-\u27BF\uFE0F\r\n\u{1F300}-\u{1FAFF}]/u;

const bad = new Map();
for (const ch of text) {
  if (!allowed.test(ch)) {
    const cp = ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
    const key = `${ch} (U+${cp})`;
    if (!bad.has(key)) bad.set(key, []);
    if (bad.get(key).length < 3) {
      const line = text.slice(0, text.indexOf(ch)).split('\n').length;
      bad.get(key).push(line);
    }
  }
}

if (bad.size === 0) {
  console.log('OK: no unexpected characters found.');
} else {
  console.log(`FOUND ${bad.size} unexpected character(s):`);
  for (const [key, lines] of bad) {
    console.log(`  ${key} at line(s): ${lines.join(', ')}`);
  }
  process.exit(1);
}
