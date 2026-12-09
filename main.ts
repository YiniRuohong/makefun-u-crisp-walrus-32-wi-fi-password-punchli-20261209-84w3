import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const entry = "I made 'I love you, Dad' the Wi-Fi password; my son bought unlimited data.";
const characterCount = Array.from(entry).length;

if (characterCount < 1 || characterCount > 199) {
  throw new Error(`Entry must be 1-199 characters; received ${characterCount}.`);
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, entry, 'utf8');
console.log(characterCount);
