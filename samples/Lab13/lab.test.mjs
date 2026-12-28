import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync, backup} from 'node:sqlite'
import {mkdtempSync, rmSync, copyFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

test('復元したコピーに欠番のない削除記録だけを適用する', async t => {
  const dir = mkdtempSync(join(tmpdir(),'restore-'))
  t.after(() => rmSync(dir,{recursive:true}))
  const source = new DatabaseSync(':memory:')
  source.exec("CREATE TABLE docs(company TEXT, id INTEGER, PRIMARY KEY(company,id)); INSERT INTO docs VALUES ('甲',42),('乙',42)")
  await backup(source, join(dir,'snapshot'))
  source.exec("DELETE FROM docs WHERE company='甲' AND id=42")
  source.close()
  copyFileSync(join(dir,'snapshot'), join(dir,'restore'))
  const db = new DatabaseSync(join(dir,'restore'))
  try {
    const owners = () => db.prepare('SELECT company FROM docs ORDER BY company DESC').all().map(r => r.company)
    function reconcile(log, last) {
      if (log.length !== last || log.some((r,i) => r.seq !== i+1)) throw new Error('欠番')
      const remove = db.prepare('DELETE FROM docs WHERE company=? AND id=?')
      for (const event of log) remove.run(event.company,event.id)
    }
    const entry = {seq:1,company:'甲',id:42}
    assert.deepEqual(owners(), ['甲','乙'])
    assert.throws(() => reconcile([],1), /欠番/)
    assert.throws(() => reconcile([{...entry,seq:2}],1), /欠番/)
    assert.deepEqual(owners(), ['甲','乙'])
    reconcile([entry],1)
    reconcile([entry],1)
    assert.deepEqual(owners(), ['乙'])
  } finally { db.close() }
})
