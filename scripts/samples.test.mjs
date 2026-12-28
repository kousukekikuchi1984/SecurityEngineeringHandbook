import test from 'node:test'
import {existsSync, readdirSync} from 'node:fs'
import {spawnSync} from 'node:child_process'

test('sample suites', {skip: !existsSync('samples') && 'no samples yet'}, async t => {
  for (const name of readdirSync('samples')) {
    await t.test(name, child => {
      const result = spawnSync('bash', ['test.sh'], {
        cwd: 'samples/' + name, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']
      })
      if (result.error) throw result.error
      process.stdout.write(result.stdout)
      if (result.status !== 0) throw new Error(name + ': ' + (result.signal ?? result.status))
      const reason = result.stdout.match(/^SKIP: (.+)$/m)?.[1] ??
        (name === 'OS-004' && !(process.getuid?.() > 0) ? 'ordinary user required' : null)
      if (!reason) return
      if (process.env.GITHUB_ACTIONS === 'true') throw new Error(name + ': ' + reason)
      child.skip(reason)
    })
  }
})
