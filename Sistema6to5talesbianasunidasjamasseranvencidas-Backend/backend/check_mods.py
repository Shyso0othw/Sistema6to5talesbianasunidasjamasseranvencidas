import importlib.util as u

mods = ['Django','asgiref','attrs','autobahn','Automat','cbor2','cffi','channels',
        'channels_redis','constantly','cryptography','daphne','corsheaders',
        'rest_framework','rest_framework_simplejwt','hyperlink','idna','incremental',
        'msgpack','packaging','psycopg2','ubjson','pycparser','jwt','pymysql','OpenSSL',
        'redis','service_identity','sqlparse','twisted','txaio','typing_extensions',
        'tzdata','ujson','whitenoise','zope.interface','pywebpush','dotenv','requests',
        'certifi','urllib3','aiohttp','http_ece','py_vapid','multidict','propcache',
        'yarl','frozenlist','aiosignal','aiohappyeyeballs','charset_normalizer']

missing = [m for m in mods if u.find_spec(m) is None]
print('MISSING:', missing)
print('COUNT_MISSING:', len(missing))
