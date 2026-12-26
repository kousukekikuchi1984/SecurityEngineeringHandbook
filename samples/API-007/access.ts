type Actor = { tenant: string; canRead: boolean }
type Invoice = { tenant: string; number: number; amount: number }

// actor はサーバーが確認した現在の所属と権限。要求本文からは受け取らない。
export function readAmount(actor: Actor | null, rows: Invoice[], number: number) {
  if (!actor?.canRead || !actor.tenant) return null
  const row = rows.find(r => r.tenant === actor.tenant && r.number === number)
  return row?.amount ?? null
}
