// 校验 dsh-md-viewer-large 依赖的 ui-primitives 组件在当前 asar 里是否存在
const fs = require('fs');
const asar = 'D:/dsh_desktop/resources/app.asar';
const fd = fs.openSync(asar, 'r');
const sb = Buffer.alloc(16);
fs.readSync(fd, sb, 0, 16, 0);
const headerSize = sb.readUInt32LE(4);
const jsonSize = sb.readUInt32LE(12);
const full = Buffer.alloc(jsonSize);
fs.readSync(fd, full, 0, jsonSize, 16);
const header = JSON.parse(full.toString('utf8'));
function exists(segs) {
  let cur = header;
  for (const s of segs) {
    if (!cur.files || !cur.files[s]) return false;
    cur = cur.files[s];
  }
  return true;
}
const base = ['dsh', 'node_modules', '@deepseek-ai', 'dsh-client-ui-primitives', 'src'];
let missing = 0;
for (const f of ['ReadBlock.tsx', 'MarkdownText.tsx', 'WebBlock.tsx', 'index.ts']) {
  const ok = exists([...base, f]);
  if (!ok) missing++;
  console.log('  ' + f + ' -> ' + (ok ? '存在' : '不存在'));
}
// md-viewer 实际 import 的两个符号
const idxSrc = exists([...base, 'index.ts']) ? 'index.ts 存在' : 'index.ts 缺失';
console.log('  缺失数: ' + missing + '  ' + idxSrc);
