#!/usr/bin/env bash
# Install the Cedar Vue website MCP on a Linux systemd + Nginx host.
set -euo pipefail
script_dir=$(cd "$(dirname "$0")" && pwd -P)
site_args=()
case "$#" in
  0) ;;
  1) if [[ $1 == --help || $1 == -h ]]; then
       echo 'Usage: bash scripts/mcp/deploy.sh [--nginx-site /path/to/active/cedar.conf]'
       exit 0
     fi
     echo "Unknown option: $1" >&2; exit 2 ;;
  2) [[ $1 == --nginx-site ]] || { echo "Unknown option: $1" >&2; exit 2; }
     site_args=(--site "$2") ;;
  *) echo 'See --help for usage.' >&2; exit 2 ;;
esac

[[ $(uname -s) == Linux && -d /run/systemd/system ]] || { echo 'This installer needs Linux with systemd running.' >&2; exit 1; }
for command in node npm gh systemctl python3 flock sha256sum; do
  command -v "$command" >/dev/null || { echo "Install $command before running the installer." >&2; exit 1; }
done
# The runtime is bundled alongside the service so systemd can also use Node installed with nvm or Volta.
cd "$script_dir/../.."
node_bin=$(node -p 'process.execPath')
"$node_bin" --input-type=module -e 'import {glob} from "node:fs/promises"; if (!glob) process.exit(1)'
gh_bin=$(command -v gh)
sync_user=${SUDO_USER:-$(id -un)}
id "$sync_user" >/dev/null
admin=()
if (( EUID != 0 )); then
  sudo -v
  admin=(sudo)
fi

exec 9<"$script_dir/deploy.sh"
flock -n 9 || { echo 'A deployment from this checkout is already running.' >&2; exit 1; }
"${admin[@]}" systemctl is-active --quiet nginx || { echo 'Expected the nginx systemd service to be active.' >&2; exit 1; }
"${admin[@]}" python3 "$script_dir/deploy/nginx-route.py" --check-only "${site_args[@]}"

base=/opt/cedar-mcp
data=/srv/cedar/mcp-data
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
files=(bin package.json package-lock.json serve.mjs http.mjs practices.mjs catalog.mjs tools.mjs snapshots.mjs sync-snapshots.sh verify-http.mjs)
mkdir "$stage/bin"
cp "$node_bin" "$stage/bin/node"
ln -s "$gh_bin" "$stage/bin/gh"
for file in "${files[@]:1}"; do cp "$script_dir/$file" "$stage/$file"; done
# Hash the deployed inputs. Repeating the same deployment reuses its dependency installation.
release_id=$(cd "$stage" && { sha256sum bin/node "${files[@]:1}"; readlink bin/gh; } | sha256sum | cut -d' ' -f1)
release="$base/releases/$release_id"
"${admin[@]}" install -d -m 0755 "$base" "$base/releases"
if ! "${admin[@]}" test -d "$release"; then
  PATH="$stage/bin:$PATH" npm ci --prefix "$stage" --omit=dev --ignore-scripts --no-audit --no-fund
  # Only expose a fully installed release. The checkout and existing node_modules stay usable during upgrades.
  temp_release=$("${admin[@]}" mktemp -d "$base/releases/.install.XXXXXXXX")
  if ! "${admin[@]}" cp -a "$stage/." "$temp_release/" ||
     ! "${admin[@]}" chown -Rh root:root "$temp_release" ||
     ! "${admin[@]}" chmod -R a+rX "$temp_release" ||
     ! "${admin[@]}" mv -T "$temp_release" "$release"; then
    "${admin[@]}" rm -rf "$temp_release"
    exit 1
  fi
fi

"${admin[@]}" install -d -o "$sync_user" -m 0755 "$data"
# Existing snapshots may predate the separate read-only HTTP service account.
"${admin[@]}" find "$data" -maxdepth 1 -type f -name '*.json.gz' -exec chmod a+r '{}' +
sed "s/^User=@SYNC_USER@$/User=$sync_user/" "$script_dir/deploy/cedar-mcp-sync.service" > "$stage/cedar-mcp-sync.service"
for unit in cedar-mcp.service cedar-mcp-sync.timer; do
  "${admin[@]}" install -m 0644 "$script_dir/deploy/$unit" "/etc/systemd/system/$unit"
done
"${admin[@]}" install -m 0644 "$stage/cedar-mcp-sync.service" /etc/systemd/system/cedar-mcp-sync.service

activate() {
  "${admin[@]}" ln -sfn "$1" "$base/.current-new"
  "${admin[@]}" mv -Tf "$base/.current-new" "$base/current"
}
previous=$(readlink "$base/current" || true)
activate "$release"
"${admin[@]}" systemctl daemon-reload

# Test Release access under the timer's actual identity and environment.
if ! "${admin[@]}" systemctl start cedar-mcp-sync.service; then
  [[ -z $previous ]] || activate "$previous"
  echo "Snapshot sync failed. Check journalctl -u cedar-mcp-sync.service and GitHub CLI credentials for $sync_user." >&2
  exit 1
fi
healthy=false
if "${admin[@]}" systemctl restart cedar-mcp.service; then
  for attempt in 1 2 3 4 5; do
    if "$release/bin/node" "$release/verify-http.mjs" http://127.0.0.1:4319/vue/mcp; then
      healthy=true
      break
    fi
    sleep 1
  done
fi
if [[ $healthy != true ]]; then
  if [[ -n $previous && $previous != "$release" ]]; then
    activate "$previous"
    "${admin[@]}" systemctl restart cedar-mcp.service
  fi
  echo 'Local MCP verification failed. Check journalctl -u cedar-mcp.service.' >&2
  exit 1
fi

"${admin[@]}" systemctl enable cedar-mcp.service
"${admin[@]}" systemctl enable --now cedar-mcp-sync.timer
"${admin[@]}" python3 "$script_dir/deploy/nginx-route.py" "${site_args[@]}"
"$release/bin/node" "$release/verify-http.mjs" https://cedar.show/vue/mcp
echo 'Cedar MCP is available at https://cedar.show/vue/mcp. Snapshot sync is scheduled every five minutes.'
