import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
test('更新対象と、変更されない行を照合する', t => {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  db.exec(`
    CREATE TABLE invoice(company TEXT, id INTEGER, rev INTEGER, note TEXT,
      PRIMARY KEY(company,id)) STRICT;
    INSERT INTO invoice VALUES ('甲',42,1,'A'),('乙',42,1,'B'),('乙',43,1,'C');
  `)
  const statement = db.prepare('UPDATE invoice SET note=?, rev=rev+1 WHERE company=? AND id=? AND rev=?')
  const session = {company:'甲'}
  const edit = ({note,id,rev}) => statement.run(note, session.company, id, rev).changes
  assert.equal(edit({id:42,rev:1,note:'済'}), 1)
  assert.equal(edit({id:42,rev:1,note:'再'}), 0)
  assert.equal(edit({id:43,rev:1,note:'他'}), 0)
  const rows = db.prepare('SELECT * FROM invoice ORDER BY id, company DESC').all()
  assert.deepEqual(rows.map(Object.values), [['甲',42,2,'済'],['乙',42,1,'B'],['乙',43,1,'C']])
})
