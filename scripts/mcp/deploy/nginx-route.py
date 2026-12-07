"""Install the exact MCP location in the active Cedar HTTPS virtual host."""
import argparse
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

# Preserve offsets so unrelated bytes (including comments and quoting) stay intact.
TOKENS = re.compile(r'''\#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|(?:\\.|\$\{[^}]*\}|[^\s{};#"'\\])+|[{};]''')
ROUTE = """
    # Cedar Vue documentation MCP
    location = /vue/mcp {
        proxy_pass http://127.0.0.1:4319;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
"""


def virtual_hosts(text):
    """Return server blocks and their direct directives, excluding nested locations."""
    stack = []
    statement = []
    for token in TOKENS.finditer(text):
        value = token.group()
        if value.startswith('#'):
            continue
        if value == '{':
            if statement == ['server']:
                stack.append({'offset': token.end(), 'directives': []})
            else:
                if stack and stack[-1] is not None:
                    stack[-1]['directives'].append(statement)
                stack.append(None)
            statement = []
        elif value == '}':
            block = stack.pop() if stack else None
            if block is not None:
                block['end'] = token.start()
                yield block
            statement = []
        elif value == ';':
            if stack and stack[-1] is not None:
                stack[-1]['directives'].append(statement)
            statement = []
        else:
            statement.append(value.strip('"\''))


def select_host(files):
    matches = []
    for path in files:
        text = path.read_bytes().decode('utf-8', errors='surrogateescape')
        for block in virtual_hosts(text):
            directives = block['directives']
            names = [name for d in directives if d[:1] == ['server_name'] for name in d[1:]]
            https = any(d[:1] == ['listen'] and any(re.search(r'(?:^|:)443$', v) for v in d[1:2]) for d in directives)
            if https and 'cedar.show' in names:
                matches.append((path, text, block, names))
    if len(matches) != 1:
        raise SystemExit('Expected one active HTTPS server block for cedar.show, found %d. Check nginx -T or pass --nginx-site FILE.' % len(matches))
    path, text, block, names = matches[0]
    if any(name not in ('cedar.show', 'www.cedar.show') for name in names):
        raise SystemExit(f'{path}: Cedar shares this server block with other domains. Configure a dedicated Cedar HTTPS block before retrying.')
    return path, text, block


def replace(path, original, replacement):
    """Replace the resolved file atomically; keep ownership and file attributes."""
    if path.read_bytes() != original:
        raise RuntimeError(f'{path} changed during deployment; retry.')
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as f:
        tmp = Path(f.name)
    try:
        st = path.stat()
        tmp.write_bytes(replacement)
        os.chown(tmp, st.st_uid, st.st_gid)
        shutil.copystat(path, tmp)
        os.replace(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--site', type=Path)
    parser.add_argument('--check-only', action='store_true')
    args = parser.parse_args()
    active = subprocess.check_output(['nginx', '-T']).decode(errors='surrogateescape')
    files = {Path(name).resolve() for name in re.findall(r'^# configuration file (.+):$', active, re.M)}
    if args.site:
        site = args.site.resolve(strict=True)
        if site not in files:
            raise SystemExit(f'{site} is not in the active nginx -T configuration')
        files = {site}
    path, text, block = select_host(sorted(files))
    if args.check_only:
        print(f'Cedar HTTPS configuration: {path}')
        return
    part = text[block['offset']:block['end']]
    if ROUTE in part:
        print(f'MCP route already configured in {path}')
        return
    if any(d[:1] == ['location'] and '/vue/mcp' in d[1:] for d in block['directives']):
        print(f'Using existing /vue/mcp location in {path}; the HTTPS probe will verify it.')
        return
    offset = block['offset']
    original = text.encode(errors='surrogateescape')
    changed = (text[:offset] + ROUTE + text[offset:]).encode(errors='surrogateescape')
    replace(path, original, changed)
    try:
        subprocess.run(['nginx', '-t'], check=True)
        subprocess.run(['systemctl', 'reload', 'nginx'], check=True)
    except BaseException:
        replace(path, changed, original)
        subprocess.run(['nginx', '-t'], check=True)
        subprocess.run(['systemctl', 'reload', 'nginx'], check=True)
        raise
    print(f'Installed the MCP route in {path}')


if __name__ == '__main__':
    main()
