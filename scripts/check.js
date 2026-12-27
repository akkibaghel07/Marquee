// Fails on JavaScript syntax errors or an API key written into the source.
const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const proxy = fs.readFileSync('api/proxy.js', 'utf8');

for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(code, { filename: 'index.html' });
new vm.Script(proxy, { filename: 'api/proxy.js' });

if (/\b[0-9a-f]{32}\b|apikey=[0-9a-f]{6,}/i.test(html + proxy)) {
  console.error('Possible API key found in the source.');
  process.exit(1);
}
console.log('All checks passed.');
