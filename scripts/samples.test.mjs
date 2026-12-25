import test from 'node:test'
import {existsSync,readdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'

test('sample suites', {skip:!existsSync('samples') && 'no samples yet'}, async t=>{
  for(const name of readdirSync('samples')) {
    await t.test(name,()=>execFileSync('bash',['test.sh'],{cwd:'samples/'+name,stdio:'inherit'}))
  }
})
