import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const html = fs.readFileSync(path.join(os.tmpdir(), 'spirealm-home.html'), 'utf8');
const hits = [...html.matchAll(/background[^;{]{0,180}/gi)].map((m) => m[0]);
const interesting = hits.filter((h) => /url|#[0-9a-f]{3,8}|rgb/i.test(h));
console.log(interesting.slice(0, 40).join('\n---\n'));
console.log('\nCOUNT', interesting.length);
