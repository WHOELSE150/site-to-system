import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const tree = j[process.argv[3] || 'desktop'];
const maxDepth = Number(process.argv[4] || 99);
const filter = process.argv[5] || null;
const matches = (n) => (n.classes || []).some(c => c.includes(filter)) || (n.id || '').includes(filter);
const find = (n) => {
  if (!n) return null;
  if (matches(n)) return n;
  for (const c of n.children || []) { const r = find(c); if (r) return r; }
  return null;
};
const root = filter ? find(tree) : tree;
if (filter && !root) { console.log('no match'); process.exit(0); }
const out = [];
const walk = (n, d) => {
  if (!n || d > maxDepth) return;
  const b = n.bounds || {};
  const cls = (n.classes || []).join('.').slice(0, 60);
  const id = n.id ? '#' + n.id : '';
  const name = n.tag + (id) + (cls ? '.' + cls : '');
  const pos = b ? `${Math.round(b.x ?? b.left ?? 0)},${Math.round(b.y ?? b.top ?? 0)} ${Math.round(b.width ?? 0)}x${Math.round(b.height ?? 0)}` : '';
  out.push('  '.repeat(d) + name + '  ' + pos);
  (n.children || []).forEach(c => walk(c, d + 1));
};
walk(root, 0);
console.log(out.join('\n'));
