import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from 'js-yaml';
import { readFileSync } from 'node:fs';

test('タグ作成と承認を公開の条件にする', () => {
  const { jobs } = load(readFileSync('.github/workflows/quality.yml', 'utf8'));
  assert.equal(jobs.publish.environment, 'gitbook-production');
  assert.equal(jobs.publish.if, "github.event_name == 'push' && github.event.created && startsWith(github.ref, 'refs/tags/v')");
  assert.equal(jobs.publish.needs, 'quality');
  assert.equal(jobs.gitbook.needs, 'publish');
});

test('一時リポジトリで公開を試し、タグの差し替えと巻き戻しを拒否する', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'handbook-'));
  const run = (cmd, args, env = {}) => execFileSync(cmd, args, {
    cwd, env: { ...process.env, ...env }, encoding: 'utf8', stdio: 'pipe',
  }).trim();
  const git = (...args) => run('git', args);
  git('init', '-b', 'main');
  git('config', 'user.name', 'test');
  git('config', 'user.email', 'test@example.invalid');
  git('remote', 'add', 'origin', cwd);
  const file = '.github/workflows/test.yml';
  run('mkdir', ['-p', '.github/workflows']);
  function commit(text) {
    for (const name of [file, 'README.md']) writeFileSync(join(cwd, name), text);
    git('add', '.');
    git('commit', '-m', text);
    return git('rev-parse', 'HEAD');
  }
  const base = commit('base');
  git('branch', 'gitbook-production');
  git('tag', 'v1.0.0');
  const target = commit('target');
  git('tag', '-a', 'v1.1.0', '-m', 'release');
  const publish = (tag, sha) => run('bash', [resolve('scripts/publish-gitbook.sh')], {
    GITHUB_REF: 'refs/tags/' + tag, GITHUB_SHA: sha, RUNNER_TEMP: cwd,
  });
  assert.throws(() => publish('v1.1.0', base));
  publish('v1.1.0', target);
  assert.equal(git('show', 'gitbook-production:README.md'), 'target');
  assert.equal(git('show', 'gitbook-production:' + file), 'base');
  assert.throws(() => publish('v1.0.0', base));
  assert.equal(git('show', 'gitbook-production:.gitbook-source'), target);
});
