"""
Grupo 1: identidad y autenticación.
Ubicación: usuarios/models/identity_models.py

- Persona es la que ya tenías (managed = False, datos cifrados, índice HMAC del DNI).
  Se agrega fecha_nacimiento: ANTES de usar este archivo hay que crear la columna
  en la tabla personas (ver el SQL de la respuesta).
- Cuenta es nueva: une usuario y persona y controla el cambio de contraseña temporal.
- Los roles siguen en el modelo Perfil que ya usás.
"""
from datetime import date

from django.contrib.auth.models import User
from django.db import models
from django.utils import timezone

from usuarios.utils.encryption import generate_dni_index
from usuarios.utils.fields import EncryptedDateField, EncryptedTextField


class Persona(models.Model):
    """
    Identidad centralizada de una persona.
    Los datos personales se almacenan cifrados en PostgreSQL.
    """

    id_personas = models.BigAutoField(primary_key=True)

    # Identificación personal
    nombre = EncryptedTextField(null=True, blank=True, db_column='nombre')
    apellido = EncryptedTextField(null=True, blank=True, db_column='apellido')
    dni = EncryptedTextField(null=True, blank=True, db_column='dni')
    dni_index = models.BinaryField(
        max_length=32,
        unique=True,
        null=True,
        blank=True,
        editable=False
        db_column='dni_index',
    )
    cuil = EncryptedTextField(null=True, blank=True, db_column='cuil')

    # Información personal
    fecha_nacimiento = EncryptedDateField(null=True, blank=True, db_column='fecha_nacimiento')
    lugar_nacimiento = EncryptedTextField(null=True, blank=True, db_column='lugar_nacimiento')
    nacionalidad = EncryptedTextField(null=True, blank=True, db_column='nacionalidad')
    identidad_genero = EncryptedTextField(null=True, blank=True, db_column='identidad_genero')
    sexo = EncryptedTextField(null=True, blank=True, db_column='sexo')
    estado_civil = EncryptedTextField(null=True, blank=True, db_column='Estado_Civil')

    # Domicilio
    direccion = EncryptedTextField(null=True, blank=True, db_column='direccion')
    localidad = EncryptedTextField(null=True, blank=True, db_column='localidad')
    partido = EncryptedTextField(null=True, blank=True, db_column='partido')
    calle = EncryptedTextField(null=True, blank=True, db_column='calle')
    entre_calles = EncryptedTextField(null=True, blank=True, db_column='entre_calles')
    tipo_vivienda = EncryptedTextField(null=True, blank=True, db_column='tipo_vivienda')
    piso_letra = EncryptedTextField(null=True, blank=True, db_column='piso_letra')
    numero_calle = EncryptedTextField(null=True, blank=True, db_column='numero_calle')

    # Contacto
    telefono = EncryptedTextField(null=True, blank=True, db_column='telefono')
    correo = EncryptedTextField(null=True, blank=True, db_column='correo')

    # Estado y auditoría
    activo = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'personas'
        managed = False
        verbose_name = 'Persona'
        verbose_name_plural = 'Personas'

    def save(self, *args, **kwargs):
        """
        Genera automáticamente el índice HMAC cuando se guarda el DNI.
        El DNI original nunca se utiliza como índice de búsqueda.
        """
        if self.dni:
            self.dni_index = generate_dni_index(self.dni)
        else:
            self.dni_index = None

        update_fields = kwargs.get('update_fields')

        if update_fields is not None:
            update_fields = set(update_fields)

            if 'dni' in update_fields:
                update_fields.add('dni_index')

            kwargs['update_fields'] = update_fields

        super().save(*args, **kwargs)

    @property
    def edad(self):
        """La edad se calcula, no se guarda."""
        nacimiento = self.fecha_nacimiento
        if not nacimiento:
            return None
        hoy = date.today()
        return hoy.year - nacimiento.year - (
            (hoy.month, hoy.day) < (nacimiento.month, nacimiento.day)
        )

    def __str__(self):
        return f"Persona #{self.pk}"


class Cuenta(models.Model):
    """
    Extiende al User de Django (no se toca AUTH_USER_MODEL).
    Une usuario y persona, y controla el cambio de contraseña temporal.
    """

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='cuenta')
    persona = models.OneToOneField(
        Persona, on_delete=models.PROTECT, null=True, blank=True, related_name='cuenta'
    )
    debe_cambiar_password = models.BooleanField(default=True)
    ultimo_cambio_password = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = 'cuentas'

    def marcar_password_cambiada(self):
        self.debe_cambiar_password = False
        self.ultimo_cambio_password = timezone.now()
        self.save(update_fields=['debe_cambiar_password', 'ultimo_cambio_password'])

    def __str__(self):
        return f"Cuenta de {self.user.username}"
