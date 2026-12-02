#!/usr/bin/env python3
"""Bounded inert-text bootstrap index, without emitting source or URL secrets."""
import argparse
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlparse

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('input', type=Path)
arguments = parser.parse_args()
source = arguments.input
if source.stat().st_size > 2 * 1024 * 1024:
    raise SystemExit('BOOTSTRAP_SIZE_LIMIT')
raw = source.read_bytes()
if raw.startswith(b'NCGFILE_HEADER'):
    raise SystemExit('PROTECTED_SOURCE_NOT_READ')
text = raw.decode('utf-8')
origins = []
for match in re.finditer(r'https?://[^\s"\x27<>\\`]+', text):
    parsed = urlparse(match.group())
    if parsed.scheme != 'https' or parsed.username or parsed.password:
        continue
    origins.append({'offset': match.start(), 'host': parsed.hostname,
                    'pathSuffix': Path(parsed.path).suffix,
                    'queryPresent': bool(parsed.query), 'fragmentPresent': bool(parsed.fragment)})
print(json.dumps({'artifact': source.name, 'bytes': len(raw),
                  'sha256': hashlib.sha256(raw).hexdigest(),
                  'literalModuleRequires': sorted(set(re.findall(r'require\(["\x27]([A-Za-z0-9_./-]+)["\x27]\)', text))),
                  'applicationMembers': sorted(set(re.findall(r'Application\.(\w+)', text))),
                  'graphicsTypes': sorted(set(re.findall(r'\.Gfx\.(\w+)', text))),
                  'urlOrigins': origins, 'codeExecuted': False,
                  'coverage': 'Literal text candidates; not control-flow or runtime proof'}, indent=2))
