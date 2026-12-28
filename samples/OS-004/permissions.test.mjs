import assert from 'node:assert/strict'
import {execFileSync, spawnSync} from 'node:child_process'
import {chmodSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import test from 'node:test'
import {fileURLToPath} from 'node:url'

const ordinaryUser = process.getuid?.() > 0
const reason = 'Run as an ordinary Linux or macOS user to test mode bits'

// Each operation runs in a fresh process under the same user as the fixture owner.
const worker = fileURLToPath(new URL('worker.mjs', import.meta.url))
function attempt(cwd, operation) {
  return execFileSync(process.execPath, [worker, operation], {cwd, encoding: 'utf8', timeout: 5000}).trim()
}

for (const [mode, read, rename] of [
  [0o700, 'invoice-42', 'OK'],
  [0o500, 'invoice-42', 'DENIED'],
  [0o400, 'DENIED', 'DENIED'],
]) {
  test('parent 0' + mode.toString(8), {skip: !ordinaryUser && reason}, t => {
    const root = mkdtempSync(join(tmpdir(), 'handbook-lab01-'))
    const parent = join(root, 'original')
    const file = join(parent, 'invoice')
    const output = join(root, 'output')
    mkdirSync(parent)
    t.after(() => {
      chmodSync(parent, 0o700)
      rmSync(root, {recursive: true})
    })
    mkdirSync(output)
    chmodSync(output, 0o700)
    writeFileSync(file, 'invoice-42')
    chmodSync(file, 0o400)
    chmodSync(parent, mode)

    const results = {
      read: attempt(root, 'read'),
      append: attempt(root, 'append'),
      rename: attempt(root, 'rename'),
      output: attempt(root, 'output'),
    }
    t.diagnostic(JSON.stringify(results))
    assert.deepEqual(results, {read, append: 'DENIED', rename, output: 'OK'})
    assert.equal(readFileSync(join(output, 'preview'), 'utf8'), 'preview-42')
    const stopped = spawnSync(process.execPath, [worker, 'interrupt'], {cwd: root, timeout: 5000})
    assert.equal(stopped.status, 42)
    assert.equal(readFileSync(join(output, 'preview'), 'utf8'), 'preview-42')
    assert.equal(readFileSync(join(output, 'partial'), 'utf8'), 'incomplete')

    const moved = rename === 'OK'
    const remaining = moved ? join(parent, 'moved') : file
    if (mode === 0o400) chmodSync(parent, 0o500)
    assert.equal(readFileSync(remaining, 'utf8'), 'invoice-42')
    // The same owner can undo the read-only mode. This is not isolation.
    const changeMode = attempt(root, moved ? 'chmodMoved' : 'chmod')
    t.diagnostic('owner chmod: ' + changeMode)
    assert.equal(changeMode, 'OK')
    assert.equal(attempt(root, moved ? 'appendMoved' : 'append'), 'OK')
  })
}
