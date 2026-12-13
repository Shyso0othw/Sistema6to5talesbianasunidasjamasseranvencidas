import importlib

mods = ['django','asgiref','attr','autobahn','automat','cbor2','cffi','channels',
        'channels_redis','constantly','cryptography','daphne','corsheaders',
        'rest_framework','rest_framework_simplejwt','hyperlink','idna','incremental',
        'msgpack','packaging','psycopg2','ubjson','pycparser','jwt','pymysql','OpenSSL',
        'redis','service_identity','sqlparse','twisted','txaio','typing_extensions',
        'tzdata','ujson','whitenoise','zope.interface','pywebpush','dotenv','requests',
        'certifi','urllib3','aiohttp','http_ece','py_vapid','multidict','propcache',
        'yarl','frozenlist','aiosignal','aiohappyeyeballs','charset_normalizer']

bad = []
for m in mods:
    try:
        importlib.import_module(m)
    except Exception as e:
        bad.append((m, type(e).__name__, str(e)[:80]))

print('FAILED:', bad)
print('COUNT_FAILED:', len(bad))
