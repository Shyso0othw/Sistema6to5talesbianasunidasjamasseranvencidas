import os
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '.venv', 'Lib', 'site-packages')
wpath = os.path.join(HERE, 'wheelhouse', 'cryptography-49.0.0-cp311-abi3-win_amd64.whl')

with zipfile.ZipFile(wpath) as z:
    names = z.namelist()
    print('TOTAL_ENTRIES', len(names))
    bins = [n for n in names if n.endswith(('.pyd', '.dll', '.so'))]
    print('BINARIES', bins)
    # extraer solo _rust.pyd
    for n in names:
        if n.endswith('bindings/_rust.pyd'):
            info = z.getinfo(n)
            print('TARGET', n, 'size', info.file_size)
            target = os.path.join(SITE, *n.split('/'))
            os.makedirs(os.path.dirname(target), exist_ok=True)
            with z.open(info) as src, open(target, 'wb') as dst:
                dst.write(src.read())
            print('WROTE', target, os.path.getsize(target))
