import hashlib
import hmac
import re
from functools import lru_cache
from cryptography.fernet import Fernet
from django.conf import settings


@lru_cache(maxsize=1)
def _get_fernet():
    """Obtiene el cifrador Fernet utilizando la clave configurada."""
    key = settings.ENCRYPTION_KEY

    if isinstance(key, str):
        key = key.encode("ascii")

    return Fernet(key)


@lru_cache(maxsize=1)
def _get_hmac_key():
    """Obtiene y valida la clave independiente para los índices HMAC."""
    try:
        key = bytes.fromhex(settings.HMAC_KEY)
    except (ValueError, TypeError):
        raise ValueError("HMAC_KEY debe ser una clave hexadecimal válida.")

    if len(key) != 32:
        raise ValueError("HMAC_KEY debe contener exactamente 32 bytes.")

    return key


def encrypt_value(value):
    """
    Cifra un texto o dato binario utilizando Fernet.
    Devuelve bytes para almacenarlos en BYTEA.
    """
    if value is None:
        return None

    if isinstance(value, str):
        value = value.encode("utf-8")
    elif isinstance(value, (bytearray, memoryview)):
        value = bytes(value)
    elif not isinstance(value, bytes):
        raise TypeError("El valor debe ser str o bytes.")

    return _get_fernet().encrypt(value)


def decrypt_value(value):
    """
    Descifra datos almacenados en BYTEA.
    Devuelve el texto original.
    """
    if value is None:
        return None

    if isinstance(value, memoryview):
        value = value.tobytes()
    elif isinstance(value, bytearray):
        value = bytes(value)

    if not isinstance(value, bytes):
        raise TypeError("El valor cifrado debe ser bytes.")

    return _get_fernet().decrypt(value).decode("utf-8")


def normalize_dni(dni):
    """
    Normaliza un DNI eliminando puntos, espacios y otros separadores.
    Conserva los ceros iniciales.
    """
    if not isinstance(dni, str):
        dni = str(dni)

    normalized = re.sub(r"[^0-9]", "", dni)

    if not normalized:
        raise ValueError("El DNI no contiene dígitos válidos.")

    return normalized


def generate_dni_index(dni):
    """
    Genera un índice HMAC-SHA256 determinístico del DNI.
    Devuelve 32 bytes para almacenarlos en BYTEA.
    """
    normalized = normalize_dni(dni)

    return hmac.new(
        _get_hmac_key(),
        normalized.encode("utf-8"),
        hashlib.sha256
    ).digest()
