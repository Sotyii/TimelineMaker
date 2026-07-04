import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const js = readFileSync('src/app.js', 'utf8');
const css = readFileSync('src/styles.css', 'utf8');

for (const [name, content] of [['index.html', html], ['src/app.js', js], ['src/styles.css', css]]) {
  if (!content.trim()) throw new Error(`${name} is empty`);
}

for (const token of ['罗密欧与朱丽叶', 'classicStories', 'relationChanges', 'renderGraph']) {
  if (!js.includes(token)) throw new Error(`Missing expected token: ${token}`);
}

console.log('Smoke test passed.');
