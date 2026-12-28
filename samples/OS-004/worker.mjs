import * as fs from 'node:fs'

const actions = new Map([
  ['read', () => fs.readFileSync('original/invoice', 'utf8')],
  ['append', () => fs.appendFileSync('original/invoice', '!')],
  ['rename', () => fs.renameSync('original/invoice', 'original/moved')],
  ['output', () => fs.writeFileSync('output/preview', 'preview-42')],
  ['interrupt', () => {
    fs.writeFileSync('output/partial', 'incomplete')
    process.exit(42) // Stop before the preview is replaced.
  }],
  ['chmod', () => fs.chmodSync('original/invoice', 0o600)],
  ['chmodMoved', () => fs.chmodSync('original/moved', 0o600)],
  ['appendMoved', () => fs.appendFileSync('original/moved', '!')],
])
try {
  const action = actions.get(process.argv[2])
  console.log(action() ?? 'OK')
} catch (error) {
  if (!['EACCES', 'EPERM'].includes(error.code)) throw error
  console.log('DENIED')
}
