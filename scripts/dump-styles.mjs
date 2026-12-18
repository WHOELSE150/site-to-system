import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const tree = j[process.argv[3] || 'desktop'];
const filters = process.argv.slice(4);
const seen = new Set();
const walk = (n) => {
  if (!n) return;
  const cls = (n.classes || []).join('.');
  const key = n.tag + '#' + (n.id || '') + '.' + cls;
  const hit = filters.some(f => cls.includes(f) || (n.id || '').includes(f));
  if (hit && !seen.has(key)) {
    seen.add(key);
    const b = n.bounds || {};
    console.log('\n=== ' + key + '  ' + Math.round(b.x||0) + ',' + Math.round(b.y||0) + ' ' + Math.round(b.width||0) + 'x' + Math.round(b.height||0));
    console.log(JSON.stringify(n.styles || {}, null, 1));
  }
  (n.children || []).forEach(walk);
};
walk(tree);
