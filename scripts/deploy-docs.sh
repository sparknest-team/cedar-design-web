#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

if [[ ! -f ./deploy-docs.env ]]; then
  printf '%s\n' '缺少仓库根目录的 deploy-docs.env，请根据 deploy-docs.env.example 创建。' >&2
  exit 1
fi
source ./deploy-docs.env

for name in DOCS_HOST DOCS_KEY DOCS_TARGET; do
  if [[ -z "${!name:-}" ]]; then
    printf '缺少必需变量 %s，请在 deploy-docs.env 中设置。\n' "$name" >&2
    exit 1
  fi
done

if [[ "$DOCS_KEY" != /* ]]; then
  printf '%s\n' 'DOCS_KEY 必须是 SSH 私钥的绝对路径。' >&2
  exit 1
fi

if [[ "$DOCS_KEY" == *' '* ]]; then
  printf '%s\n' 'DOCS_KEY 的 SSH 私钥路径不能含空格。' >&2
  exit 1
fi

rsync_args=(-az --delete -e "ssh -i $DOCS_KEY -o StrictHostKeyChecking=accept-new")
if [[ "${DRY_RUN:-0}" == 1 ]]; then
  rsync_args+=(-n)
fi

pnpm build:doc
docs_source="${DOCS_SOURCE:-packages/ui/dist}"
node ./scripts/precompress-docs.mjs "$docs_source"
rsync "${rsync_args[@]}" -- "${docs_source%/}/" "$DOCS_HOST:${DOCS_TARGET%/}/"
