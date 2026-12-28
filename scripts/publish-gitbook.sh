#!/usr/bin/env bash
set -euo pipefail

[[ $GITHUB_REF =~ ^refs/tags/v[0-9]+\.[0-9]+\.[0-9]+$ ]] || {
  echo '正式版タグ vX.Y.Z が必要です' >&2
  exit 1
}
branch=gitbook-production
git fetch --no-tags origin "$GITHUB_REF" refs/heads/main:refs/remotes/origin/main "refs/heads/$branch:refs/remotes/origin/$branch"
[[ $(git rev-parse 'FETCH_HEAD^{commit}') == "$GITHUB_SHA" ]] || {
  echo '承認対象と現在のタグが一致しません' >&2
  exit 1
}
git merge-base --is-ancestor "$GITHUB_SHA" origin/main
base=$(git rev-parse "origin/$branch")
if git cat-file -e "$base:.gitbook-source"; then
  previous=$(git show "$base:.gitbook-source")
else
  previous=$base
fi
git merge-base --is-ancestor "$previous" "$GITHUB_SHA" || {
  echo '公開済みの版より古い原稿、または履歴が分岐した原稿です' >&2
  exit 1
}

# 公開用の履歴を分け、公開ブランチのワークフローは変更しない。
export GIT_INDEX_FILE="$RUNNER_TEMP/publication-index"
git read-tree "$GITHUB_SHA"
git restore --source="$base" --staged -- .github/workflows
blob=$(printf '%s\n' "$GITHUB_SHA" | git hash-object -w --stdin)
git update-index --add --cacheinfo "100644,$blob,.gitbook-source"
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
commit=$(git commit-tree "$(git write-tree)" -p "$base" -m "Publish $GITHUB_REF from $GITHUB_SHA")
git push origin "$commit:refs/heads/$branch"
