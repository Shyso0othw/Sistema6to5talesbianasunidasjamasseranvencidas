
from django.db import models

from usuarios.utils.fields import EncryptedTextField
from usuarios.utils.encryption import generate_dni_index


class Persona(models.Model):
    """
    Identidad centralizada de una persona.
    Los datos personales se almacenan cifrados en PostgreSQL.
    """

    id_personas = models.BigAutoField(primary_key=True)

    # Identificación personal
    nombre = EncryptedTextField(null=True, blank=True)
    apellido = EncryptedTextField(null=True, blank=True)
    dni = EncryptedTextField(null=True, blank=True)
    dni_index = models.BinaryField(
        max_length=32,
        unique=True,
        null=True,
        blank=True,
        editable=False
    )
    cuil = EncryptedTextField(null=True, blank=True)

    # Información personal
    lugar_nacimiento = EncryptedTextField(null=True, blank=True)
    nacionalidad = EncryptedTextField(null=True, blank=True)
    identidad_genero = EncryptedTextField(null=True, blank=True)
    sexo = EncryptedTextField(null=True, blank=True)

    # Domicilio
    direccion = EncryptedTextField(null=True, blank=True)
    localidad = EncryptedTextField(null=True, blank=True)
    partido = EncryptedTextField(null=True, blank=True)
    calle = EncryptedTextField(null=True, blank=True)
    entre_calles = EncryptedTextField(null=True, blank=True)
    tipo_vivienda = EncryptedTextField(null=True, blank=True)
    piso_letra = EncryptedTextField(null=True, blank=True)
    numero_calle = EncryptedTextField(null=True, blank=True)

    # Contacto
    telefono = EncryptedTextField(null=True, blank=True)
    correo = EncryptedTextField(null=True, blank=True)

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

    def __str__(self):
        return f"Persona #{self.pk}"
"""
Grupo 1: identidad y autenticación.
Ubicación sugerida: usuarios/models/identity_models.py
(importalo en usuarios/models/__init__.py igual que los otros modelos)
"""
from datetime import date

from django.contrib.auth.models import User
from django.db import models
from django.utils import timezone

from usuarios.utils.fields import EncryptedDateField, EncryptedTextField
from usuarios.utils.hashing import hash_dni


# ---------------------------------------------------------------------------
# Códigos de rol (los que se usan en los permisos)
# ---------------------------------------------------------------------------
ADMINISTRADOR = 'administrador'
SECRETARIA = 'secretaria'
DIRECCION = 'direccion'
JEFATURA = 'jefatura'
PRECEPTOR = 'preceptor'
DOCENTE = 'docente'
ALUMNO = 'alumno'
FAMILIA = 'familia'

ROLES_INICIALES = [
    (ADMINISTRADOR, 'Administrador'),
    (SECRETARIA, 'Secretaría'),
    (DIRECCION, 'Dirección'),
    (JEFATURA, 'Jefatura'),
    (PRECEPTOR, 'Preceptor'),
    (DOCENTE, 'Docente'),
    (ALUMNO, 'Alumno'),
    (FAMILIA, 'Familia'),
    # Se agregan después: auxiliar, EMATP, EOE, bibliotecaria, etc.
]


class Persona(models.Model):
    """
    Datos personales de cualquier persona de la institución.
    Existe aunque no tenga cuenta (por ejemplo, un alumno chico).
    """

    # Sin cifrar: se necesitan para listados, búsquedas y orden alfabético
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)

    # Cifrados
    dni = EncryptedTextField()
    cuil = EncryptedTextField(null=True, blank=True)
    fecha_nacimiento = EncryptedDateField(null=True, blank=True)
    telefono = EncryptedTextField(null=True, blank=True)
    email = EncryptedTextField(null=True, blank=True)
    calle = EncryptedTextField(null=True, blank=True)
    numero_calle = EncryptedTextField(null=True, blank=True)
    entre_calles = EncryptedTextField(null=True, blank=True)
    piso = EncryptedTextField(null=True, blank=True)
    letra_edificio = EncryptedTextField(null=True, blank=True)
    letra_ph = EncryptedTextField(null=True, blank=True)

    # Huella del DNI para buscar y garantizar que no se repita.
    # Fernet da un resultado distinto cada vez, así que el DNI cifrado
    # no sirve para buscar ni para unique=True.
    dni_hash = models.CharField(max_length=64, unique=True, editable=False)

    # Sin cifrar (no identifican por sí solos)
    tipo_vivienda = models.CharField(max_length=50, blank=True)
    municipio = models.CharField(max_length=100, blank=True)
    localidad = models.CharField(max_length=100, blank=True)
    partido = models.CharField(max_length=100, blank=True)
    lugar_nacimiento = models.CharField(max_length=100, blank=True)
    nacionalidad = models.CharField(max_length=50, blank=True, default='Argentina')
    sexo = models.CharField(max_length=20, blank=True)
    identidad_genero = models.CharField(max_length=20, blank=True)

    activo = models.BooleanField(default=True)
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    fecha_actualizacion = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'personas'
        ordering = ['apellido', 'nombre']
        verbose_name = 'Persona'
        verbose_name_plural = 'Personas'

    def save(self, *args, **kwargs):
        self.dni_hash = hash_dni(self.dni)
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
        return f"{self.apellido}, {self.nombre}"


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


class Rol(models.Model):
    codigo = models.SlugField(max_length=50, unique=True)
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True)

    class Meta:
        db_table = 'roles'
        verbose_name_plural = 'Roles'

    def __str__(self):
        return self.nombre


def crear_roles_iniciales():
    """Correr una vez (por ejemplo desde el shell) después de migrar."""
    for codigo, nombre in ROLES_INICIALES:
        Rol.objects.get_or_create(codigo=codigo, defaults={'nombre': nombre})


class UsuarioRol(models.Model):
    """Un usuario puede tener varios roles; cada asignación queda registrada."""

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='asignaciones_rol')
    rol = models.ForeignKey(Rol, on_delete=models.PROTECT, related_name='asignaciones')
    activo = models.BooleanField(default=True)
    desde = models.DateTimeField(default=timezone.now)
    hasta = models.DateTimeField(null=True, blank=True)
    asignado_por = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='roles_asignados',
    )

    class Meta:
        db_table = 'usuarios_roles'
        unique_together = [('user', 'rol')]

    def __str__(self):
        return f"{self.user.username} → {self.rol.nombre}"
