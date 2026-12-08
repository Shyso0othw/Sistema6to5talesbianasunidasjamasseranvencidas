"""
SOLO LECTURA: muestra la ESTRUCTURA (columnas, claves, cantidad de filas) de las
tablas indicadas. No muestra datos. También guarda el resultado en
inspeccion_tablas.txt.

Ubicación: la carpeta donde está manage.py (D:\\sistema\\Sistema6to5ta\\backend).
Uso, con el entorno (.venv) activado:
    python manage.py shell -c "exec(open('inspeccionar_tablas.py', encoding='utf-8').read())"
"""
from django.db import connection

TABLAS = [
    'personas',
    'alumnos_cb',
    'alumnos_cs',
    'familias',
    'ficha_de_salud',
    'preceptores',
    'profesores',
    'legacy_declaracion_jurada',
    'usuarios',
]

lineas = []
cursor = connection.cursor()

for tabla in TABLAS:
    lineas.append('=' * 70)
    cursor.execute(
        "SELECT column_name, data_type, is_nullable, column_default "
        "FROM information_schema.columns "
        "WHERE table_schema = 'public' AND table_name = %s "
        "ORDER BY ordinal_position",
        [tabla],
    )
    columnas = cursor.fetchall()
    if not columnas:
        lineas.append(f'TABLA {tabla}: NO EXISTE')
        continue

    cursor.execute(f'SELECT count(*) FROM public."{tabla}"')
    filas = cursor.fetchone()[0]
    lineas.append(f'TABLA {tabla}  ({filas} filas)')
    lineas.append('  Columnas (nombre | tipo | admite NULL | valor por defecto):')
    for nombre, tipo, nulo, defecto in columnas:
        lineas.append(f'    {nombre} | {tipo} | {nulo} | {defecto}')

    cursor.execute(
        "SELECT con.conname, pg_get_constraintdef(con.oid) "
        "FROM pg_constraint con "
        "JOIN pg_class rel ON rel.oid = con.conrelid "
        "JOIN pg_namespace ns ON ns.oid = rel.relnamespace "
        "WHERE ns.nspname = 'public' AND rel.relname = %s "
        "AND con.contype IN ('p', 'f', 'u') "
        "ORDER BY con.contype, con.conname",
        [tabla],
    )
    lineas.append('  Claves y restricciones:')
    for nombre, definicion in cursor.fetchall():
        lineas.append(f'    {nombre}: {definicion}')

texto = '\n'.join(lineas)
print(texto)
with open('inspeccion_tablas.txt', 'w', encoding='utf-8') as f:
    f.write(texto)
print('\nGuardado en inspeccion_tablas.txt')