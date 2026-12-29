// Copies the web app into www/, so the store apps carry everything inside and need no internet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), out = path.join(here, 'www');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
for (const f of ['index.html', 'css', 'js', 'fonts', 'audio', 'icons', 'LICENSES.md']) fs.cpSync(path.join(root, f), path.join(out, f), { recursive: true });
console.log('Copied the web app into store/www');
