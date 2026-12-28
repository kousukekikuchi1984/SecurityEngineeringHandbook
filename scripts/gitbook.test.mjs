import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { compare, localNavigation } from './check-gitbook.mjs';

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

test('日本語版の公開設定と目次がある', () => {
  assert.ok(localNavigation().length > 0);
});

test('公開目次の欠落、追加、順序、階層、表記の違いを検出する', () => {
  const expected = ['章', '  記事'];
  const chapter = '- [章](a.md)';
  const article = '  - [記事](a/b.md)';
  compare(expected, chapter + '\n' + article);
  for (const rows of [[], [chapter], [chapter, article, article], [article, chapter],
    [chapter, article.trim()], [chapter, article.replace('記事', 'Page')]]) {
    assert.throws(() => compare(expected, rows.join('\n')), /目次/);
  }
});
