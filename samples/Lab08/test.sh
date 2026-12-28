#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if command -v pg_config >/dev/null; then
  export PATH="$(pg_config --bindir):$PATH"
fi
if ! command -v initdb >/dev/null; then
  echo 'SKIP: PostgreSQL server tools required'
  if [[ ${GITHUB_ACTIONS:-} == true ]]; then exit 1; fi
  exit 0
fi
unset PGHOSTADDR PGSERVICE PGOPTIONS PGDATA PGPORT
dir=$(mktemp -d /tmp/handbook-db.XXXXXXXX)
cleanup() {
  if [[ -f "$dir/db/postmaster.pid" ]]; then
    pg_ctl -D "$dir/db" -m fast -w stop || return 1
  fi
  rm -rf "$dir"
}
trap cleanup EXIT
initdb -D "$dir/db" --no-locale --encoding=UTF8 --auth-local=trust --auth-host=reject -U lab_owner >/dev/null
pg_ctl -D "$dir/db" -l "$dir/server.log" -o "-k $dir -c listen_addresses='' -p 55432" -w start
psql -X -h "$dir" -p 55432 -U lab_owner -d postgres -v ON_ERROR_STOP=1 <<'SQL'
CREATE ROLE lab_reader;
CREATE TABLE invoice(company text PRIMARY KEY, note text);
INSERT INTO invoice VALUES ('甲','A'),('乙','B');
ALTER TABLE invoice ENABLE ROW LEVEL SECURITY;
CREATE POLICY own ON invoice TO lab_reader
  USING (company = '甲') WITH CHECK (company = '甲');
GRANT SELECT, UPDATE ON invoice TO lab_reader;
DO $$ BEGIN ASSERT (SELECT count(*) FROM invoice)=2; END $$;
SET ROLE lab_reader;
DO $$
BEGIN
  ASSERT (SELECT count(*) FROM invoice)=1;
  UPDATE invoice SET note='C' WHERE company='乙';
  ASSERT NOT FOUND;
  BEGIN
    UPDATE invoice SET company='丙';
    RAISE EXCEPTION 'unexpected reassignment';
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'RLS rejected reassignment';
  END;
  UPDATE invoice SET note='D' WHERE company='甲';
  ASSERT FOUND;
END $$;
RESET ROLE;
DO $$ BEGIN
  ASSERT (SELECT note FROM invoice WHERE company='甲')='D';
  ASSERT (SELECT note FROM invoice WHERE company='乙')='B';
END $$;
TABLE invoice;
SQL
