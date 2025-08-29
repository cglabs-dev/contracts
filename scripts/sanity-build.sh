# scripts/sanity-build.sh
set -euo pipefail
for r in contracts core-dev core core-pro; do
  echo "== Building $r =="
  (cd "$r" && pnpm install && pnpm run build)
done
echo "OK"
