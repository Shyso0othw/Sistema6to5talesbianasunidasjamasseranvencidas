import glob
import os
import shutil
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '.venv', 'Lib', 'site-packages')
WH = os.path.join(HERE, 'wheelhouse')

# 1. Eliminar el Django roto/truncado para reinstalarlo limpio
dj = os.path.join(SITE, 'django')
if os.path.isdir(dj):
    shutil.rmtree(dj, ignore_errors=True)
    print('Removed broken django dir')

# Remove stale dist-info that will be re-written by wheels
for name in os.listdir(SITE):
    low = name.lower()
    if low.startswith('django-') and low.endswith('.dist-info'):
        shutil.rmtree(os.path.join(SITE, name), ignore_errors=True)

# 2. Extraer cada wheel en site-packages
wheels = sorted(glob.glob(os.path.join(WH, '*.whl')))
for w in wheels:
    with zipfile.ZipFile(w) as z:
        z.extractall(SITE)
    print('Extracted', os.path.basename(w))

print('TOTAL_WHEELS:', len(wheels))
