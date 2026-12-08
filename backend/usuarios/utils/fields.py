from datetime import date, datetime
from django.core.exceptions import ValidationError
from django.db import models

from .encryption import encrypt_value, decrypt_value


class EncryptedTextField(models.BinaryField):
    """
    Guarda texto cifrado en BYTEA de PostgreSQL.
    Descifra automáticamente los valores al recuperarlos.
    """
    def __init__(self, *args, **kwargs):
        kwargs.setdefault('editable', True)
        super().__init__(*args, **kwargs)

    def get_prep_value(self, value):
        if value is None:
            return None  # sigue siendo NULL; la base lo rechaza si la columna es NOT NULL

        # CAMBIO: antes acá había "if value == '': return None".
        # Ahora la cadena vacía también se cifra como un valor real.
        return encrypt_value(value)

    def from_db_value(self, value, expression, connection):
        if value is None:
            return None

        # CAMBIO: psycopg2 devuelve memoryview; esto lo convierte a bytes
        return decrypt_value(bytes(value))

    def to_python(self, value):
        if value is None or value == "":
            return value

        if isinstance(value, str):
            return value

        return decrypt_value(bytes(value))


class EncryptedDateField(EncryptedTextField):
    """
    Guarda fechas cifradas en BYTEA de PostgreSQL.
    Al recuperarlas, devuelve objetos date de Python.
    """

    def get_prep_value(self, value):
        if value is None or value == "":
            return None

        fecha = self.to_python(value)

        return encrypt_value(fecha.isoformat())

    def from_db_value(self, value, expression, connection):
        if value is None:
            return None

        return self.to_python(decrypt_value(bytes(value)))

    def to_python(self, value):
        if value is None or value == "":
            return None

        if isinstance(value, datetime):
            return value.date()

        if isinstance(value, date):
            return value

        if isinstance(value, (bytes, bytearray, memoryview)):
            value = decrypt_value(bytes(value))

        if isinstance(value, str):
            try:
                return date.fromisoformat(value)
            except ValueError:
                raise ValidationError(
                    "La fecha debe tener el formato AAAA-MM-DD."
                )

        raise ValidationError("El valor ingresado no es una fecha válida.")