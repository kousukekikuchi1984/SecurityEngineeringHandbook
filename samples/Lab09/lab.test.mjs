import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
test('失敗、再実行、応答喪失後の再実行', t => {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  db.exec(`
    CREATE TABLE requests(id TEXT PRIMARY KEY, state TEXT);
    CREATE TABLE outbox(id TEXT PRIMARY KEY);
    INSERT INTO requests VALUES ('甲/42/3','pending');
  `)
  function approve(id, stop) {
    db.exec('BEGIN')
    try {
      const updated = db.prepare("UPDATE requests SET state='approved' WHERE id=? AND state='pending'").run(id)
      if (stop) throw new Error('中断')
      if (updated.changes) db.prepare('INSERT INTO outbox VALUES (?)').run(id)
      db.exec('COMMIT')
      return updated.changes
    } catch (e) {
      db.exec('ROLLBACK')
      throw e
    }
  }
  const snapshot = () => Object.values(db.prepare('SELECT state,(SELECT count(*) FROM outbox) AS n FROM requests').get())
  assert.throws(() => approve('甲/42/3',true), /中断/)
  assert.deepEqual(snapshot(), ['pending',0])
  assert.equal(approve('甲/42/3'), 1)
  assert.equal(approve('甲/42/3'), 0)
  assert.deepEqual(snapshot(), ['approved',1])
})
