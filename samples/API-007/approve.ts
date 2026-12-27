// 教材用の単一プロセスモデル。入力は確認済みの身元と保存先の行。
export type Session = { user: string; tenant: string; role: 'reader' | 'approver' }
export type Row = { tenant: string; owner: string; reviewer: string; approved: boolean }

export function approve(actor: Session | null, row: Row, notices: string[]) {
  if (!actor?.tenant || !actor.user || actor.role !== 'approver') return false
  if (row.tenant !== actor.tenant || row.reviewer !== actor.user) return false
  if (!row.owner || row.owner === actor.user || row.approved) return false
  row.approved = true
  notices.push(row.tenant)
  return true
}
