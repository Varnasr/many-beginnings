const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..', 'docs');
const essays = require('../essays.json');
const subjects = Object.keys(require('../subject-pages.json'));
const entries = ['', 'about', 'essays', 'map', 'reading', 'timeline', 'listening', 'subjects', ...subjects.map(k => 'subjects/' + k),
  'editorial', 'corrections', 'support', ...essays.map(e => 'essays/' + e.slug)];
assert.equal(new Set(entries).size, entries.length, 'Duplicate route');
for (const entry of entries) {
  const file = path.join(root, entry, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer, 'Missing footer: ' + entry);
  assert.doesNotMatch(footer, /github\.com/i, 'Repository link in reader footer: ' + entry);
  for (const route of ['editorial', 'corrections', 'support']) {
    const local = path.relative(path.dirname(file), path.join(root, route)).split(path.sep).join('/');
    assert.ok(footer.includes('href="' + (local.startsWith('..') ? '' : './') + local + '/"')
      || footer.includes('href="' + '../'.repeat(entry ? entry.split('/').length : 0) + route + '/"'),
    'Missing footer link to ' + route + ' on ' + entry);
  }
  for (const match of html.matchAll(/href="#((?:ref|cite)-\d+)"/g)) {
    assert.ok(html.includes('id="' + match[1] + '"'), 'Missing citation target ' + match[1] + ' on ' + entry);
  }
}
const search = fs.readFileSync(path.join(root, 'search-index.js'), 'utf8');
for (const route of ['editorial', 'corrections', 'support']) {
  assert.ok(search.includes('"url":"/' + route + '/"'), 'Missing search entry: ' + route);
}
assert.match(fs.readFileSync(path.join(root, 'corrections', 'index.html'), 'utf8'), /id="report"/);
const home = fs.readFileSync(path.join(root,'index.html'),'utf8');
for (const id of subjects) {
  assert.ok(home.includes('href="./subjects/'+id+'/"'), 'Missing home link: '+id);
  const page = fs.readFileSync(path.join(root,'subjects',id,'index.html'),'utf8');
  assert.ok(page.includes('id="connections"') && page.includes('id="essays-in-this-subject"'), 'Incomplete subject page: '+id);
  assert.ok(search.includes('"url":"/subjects/'+id+'/"'), 'Missing subject search entry: '+id);
}
console.log('Checked ' + entries.length + ' routes, their footers, citation targets and reader-help search entries.');
