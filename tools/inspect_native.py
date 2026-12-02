#!/usr/bin/env python3
"""Read ELF metadata with readelf; never execute the supplied program."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('input', type=Path)
arguments = parser.parse_args()
source = arguments.input.resolve()
if source.stat().st_size > 128 * 1024 * 1024:
    raise SystemExit('NATIVE_SIZE_LIMIT')
digest = hashlib.sha256(source.read_bytes()).hexdigest()
results = {}
for option in ('--file-header', '--dynamic', '--dyn-syms'):
    result = subprocess.run(['readelf', '--wide', option, str(source)],
                            capture_output=True, text=True, timeout=20)
    if result.returncode or len(result.stdout) > 4 * 1024 * 1024:
        raise SystemExit('READELF_INSPECTION_FAILED')
    results[option] = result.stdout
header = {}
for line in results['--file-header'].splitlines():
    key, separator, value = line.strip().partition(':')
    if separator and key in ('Class', 'Data', 'Type', 'Machine', 'Entry point address', 'Flags'):
        header[key] = value.strip()
libraries = re.findall(r'\(NEEDED\).*?\[([^\]]+)\]', results['--dynamic'])
imports = []
for line in results['--dyn-syms'].splitlines():
    fields = line.split()
    if ' UND ' in line and len(fields) >= 8:
        name = fields[7].split('@')[0]
        if re.match(r'^(SDL_|NDL_|egl|gl[A-Z])', name):
            imports.append(name)
print(json.dumps({'artifact': source.name, 'bytes': source.stat().st_size,
                  'sha256': digest, 'elf': header, 'neededLibraries': libraries,
                  'selectedPlatformImports': sorted(set(imports)),
                  'codeExecuted': False, 'coverage': 'ELF metadata and selected imported symbol names only'}, indent=2))
