const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const re = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g;
let m, n = 0, bad = 0;
while ((m = re.exec(html))) {
  n++;
  if (!m[1].trim()) continue;
  const line = html.slice(0, m.index).split('\n').length;
  try { new Function(m[1]); console.log('script #' + n + ' (line ' + line + ', ' + m[1].split('\n').length + ' lines): OK'); }
  catch (e) { bad++; console.log('script #' + n + ' (line ' + line + '): SYNTAX ERROR -> ' + e.message); }
}
console.log('blocks=' + n + ' errors=' + bad);
for (const needle of ['sweepStaleAsks', 'ASK_STALE_MS', "auth: 'anonymous'"]) {
  console.log((html.includes(needle) ? 'contains' : 'MISSING') + ' : ' + needle);
}
