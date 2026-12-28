import { readFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { load } from 'js-yaml';

const index = 'https://kousuke-kikuchi.gitbook.io/kousuke-kikuchi-docs/llms.txt';

export function navigation(markdown) {
  const rows = [...markdown.matchAll(/^( *)[-*] \[(.+?)\]\(([^)]+)\)/gm)];
  if (!rows.length) throw new Error('目次が空です');
  return rows.map(([, indent, title]) => indent + title);
}

export function compare(expected, published) {
  const actual = navigation(published);
  for (let i = 0; i < Math.max(expected.length, actual.length); i++) {
    if (expected[i] !== actual[i]) {
      throw new Error(`目次の${i + 1}件目が不一致。原稿「${expected[i] ?? 'なし'}」、公開「${actual[i] ?? 'なし'}」`);
    }
  }
}

export function localNavigation() {
  const { site } = load(readFileSync('gitbook-docs.yaml', 'utf8'));
  const spaces = site.structure.filter(item => item.type === 'space' && item.default === true);
  const space = spaces[0];
  if (spaces.length !== 1 || space.content.directory !== './' ||
      space.content.language !== 'ja' || space.draft || space.hidden) {
    throw new Error('既定の公開スペースと日本語原稿の配置を確認してください');
  }
  return navigation(readFileSync('SUMMARY.md', 'utf8'));
}

if (import.meta.main) {
  const expected = localNavigation();
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(index, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      compare(expected, await response.text());
      console.log(`公開目次の全${expected.length}件が一致しました`);
      break;
    } catch (error) {
      if (attempt >= 12) throw error;
      console.warn(attempt, error.message);
      await delay(30000);
    }
  }
}
