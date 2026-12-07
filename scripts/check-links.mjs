// After `npm run build`: checks every internal link and asset in dist/ points at a real file.
import fs from 'fs'; import path from 'path';
const dist = path.resolve('dist'); const bad = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(dist).filter((f) => f.endsWith('.html'));
const exists = (u) => { const p = path.join(dist, decodeURIComponent(u.split(/[?#]/)[0])); return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, 'index.html'))); };
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const u = m[1]; if (u.startsWith('//') || u === '/' || u.startsWith('/#') || u.startsWith('/?')) continue;
    if (!exists(u)) bad.push(`${path.relative(dist, f)} -> ${u}`);
  }
  for (const m of html.matchAll(/'(\/(?:learn|mechanisms)\/[^'"+]*\/)'/g)) if (!exists(m[1])) bad.push(`${path.relative(dist, f)} -> ${m[1]} (script)`);
}
console.log(`${files.length} pages checked, ${bad.length} broken links`); bad.forEach((b) => console.log('  ' + b));
process.exit(bad.length ? 1 : 0);
