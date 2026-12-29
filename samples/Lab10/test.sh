#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ ${GITHUB_ACTIONS:-} != true && ${LAB10_DOCKER:-} != 1 ]]; then
  echo 'SKIP: set LAB10_DOCKER=1 for a local Docker engine'
  exit 0
fi
dir=$(mktemp -d)
tag="handbook-lab10-$(basename "$dir" | tr '[:upper:]' '[:lower:]')-$$"
trap 'rm -rf "$dir"' EXIT
CGO_ENABLED=0 GOOS=linux go build -o "$dir/probe" probe.go
mkdir "$dir/work"
cat >"$dir/Dockerfile" <<'DOCKER'
FROM scratch
COPY probe /probe
COPY --chown=10001:10001 work/ /work/
COPY --chown=10001:10001 work/ /out/
USER 10001:10001
ENTRYPOINT ["/probe"]
DOCKER
docker build --network none -q -t "$tag" "$dir"
trap 'docker image rm "$tag" >/dev/null; rm -rf "$dir"' EXIT
opts=(--rm --network none --read-only --cap-drop ALL --security-opt no-new-privileges --pids-limit 32 --memory 64m)
docker run "${opts[@]}" --tmpfs /out:rw,noexec,nosuid,size=1m,uid=10001,gid=10001 "$tag" writable
docker run "${opts[@]}" "$tag" readonly
