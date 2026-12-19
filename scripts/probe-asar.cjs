// 探测 app.asar：枚举全树中 @deepseek-ai/<pkg>/package.json，取包清单与版本
const fs = require('fs');
const asar = process.argv[2];
const fd = fs.openSync(asar, 'r');
const sb = Buffer.alloc(16);
fs.readSync(fd, sb, 0, 16, 0);
const headerSize = sb.readUInt32LE(4);
const jsonSize = sb.readUInt32LE(12);
const full = Buffer.alloc(jsonSize);
fs.readSync(fd, full, 0, jsonSize, 16);
const header = JSON.parse(full.toString('utf8'));
const baseOffset = 8 + headerSize;

function walk(node, prefix, out) {
  for (const [name, child] of Object.entries(node.files ?? {})) {
    const p = prefix ? prefix + '/' + name : name;
    if (child.files) walk(child, p, out);
    else out.push({ path: p, size: child.size, offset: child.offset });
  }
}
const all = [];
walk(header, '', all);
const RE = /(?:^|\/)node_modules\/(@deepseek-ai\/[^/]+)\/package\.json$/;
const pkgs = new Set();
const verOf = {};
for (const f of all) {
  const m = RE.exec(f.path);
  if (!m) continue;
  const name = m[1];
  pkgs.add(name);
  if (!verOf[name]) {
    try {
      const start = baseOffset + Number(f.offset);
      verOf[name] = JSON.parse(fs.readFileSync(asar).subarray(start, start + Math.min(f.size, 4096)).toString('utf8')).version;
    } catch { /* 忽略坏包 */ }
  }
}
const ds = verOf['@deepseek-ai/dsh'] ?? '未知';
console.log('@deepseek-ai 包数:', pkgs.size, ' dsh 版本:', ds);
const outDir = process.env.TEMP;
fs.writeFileSync(outDir + '/asar-pkgs.json', JSON.stringify({ takenAt: new Date().toISOString(), version: ds, packages: [...pkgs].sort() }, null, 2));
console.log('快照已写入: ' + outDir + '/asar-pkgs.json');
