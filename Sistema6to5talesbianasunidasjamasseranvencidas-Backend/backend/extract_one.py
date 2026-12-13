import os
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '.venv', 'Lib', 'site-packages')
WH = os.path.join(HERE, 'wheelhouse')

wheel_name = sys.argv[1]
wpath = os.path.join(WH, wheel_name)
assert os.path.isfile(wpath), 'no wheel: ' + wpath

log = open(os.path.join(HERE, 'extract_progress.log'), 'a', encoding='utf-8')
log.write('START ' + wheel_name + '\n')
log.flush()

done = 0
skipped = 0
with zipfile.ZipFile(wpath) as z:
    for info in z.infolist():
        if info.is_dir():
            continue
        target = os.path.join(SITE, *info.filename.split('/'))
        # reanudable: saltar si ya existe con el mismo tamano
        try:
            if os.path.isfile(target) and os.path.getsize(target) == info.file_size:
                skipped += 1
                continue
        except OSError:
            pass
        os.makedirs(os.path.dirname(target), exist_ok=True)
        with z.open(info) as src, open(target, 'wb') as dst:
            dst.write(src.read())
        done += 1
        if done % 25 == 0:
            log.write('progress written=%d skipped=%d last=%s\n' % (done, skipped, info.filename))
            log.flush()

log.write('DONE ' + wheel_name + ' written=%d skipped=%d\n' % (done, skipped))
log.flush()
log.close()
