import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

test('GitBook の章と記事は原稿の見出し・階層と一致する', () => {
  const summary = readFileSync('SUMMARY.md', 'utf8');
  const entries = summary.split('\n').filter(line => line.includes('](handbook/'));
  const expected = [];
  for (const chapter of readdirSync('handbook').filter(name => /^\d\d-/.test(name)).sort()) {
    const dir = 'handbook/' + chapter;
    const articles = readdirSync(dir).filter(name => name.endsWith('.md') && name !== 'README.md').sort();
    for (const file of ['README.md', ...articles]) {
      const path = dir + '/' + file;
      const title = readFileSync(path, 'utf8').match(/^# (.+)$/m)[1];
      const indent = file === 'README.md' ? '' : '  ';
      expected.push(indent + '* [' + title + '](' + path + ')');
    }
  }
  assert.deepEqual(entries, expected);
});
