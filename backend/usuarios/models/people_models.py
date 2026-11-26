from django.db import models
from usuarios.utils.encryption import encrypt_value, decrypt_value
from django.contrib.auth.models import User
from usuarios.utils.fields import EncryptedTextField
from django.utils import timezone
from datetime import date
from decimal import Decimal
from django.core.exceptions import ValidationError

# Using string references for relations to avoid circular imports (e.g. 'Alumno' instead of Alumno)
class Alumno(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='alumno', null=True, blank=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    dni = models.CharField(max_length=20, unique=True)
    cuil = models.CharField(max_length=20, blank=True)
    fecha_nacimiento = models.DateField()
    año = models.IntegerField()
    division = models.CharField(max_length=10)
    grupo = models.CharField(max_length=1, choices=[('A', 'A'), ('B', 'B')], default='A', blank=True)
    calle = models.CharField(max_length=100, blank=True, null=True)
    numero_calle = models.CharField(max_length=20, blank=True, null=True)
    entre_calles = models.CharField(max_length=100, blank=True, null=True)
    tipo_vivienda = models.CharField(max_length=50, blank=True, null=True)
    piso = models.CharField(max_length=20, blank=True, null=True)
    letra_edificio = models.CharField(max_length=10, blank=True, null=True)
    letra_ph = models.CharField(max_length=10, blank=True, null=True)
    municipio = models.CharField(max_length=100, blank=True, null=True)
    
    telefonos_tutores = models.JSONField(default=list, blank=True)
    email = models.EmailField(blank=True)
    observaciones = models.TextField(blank=True)
    lugar_nacimiento = models.CharField(max_length=100, blank=True)
    nacionalidad = models.CharField(max_length=50, blank=True, default='Argentina')
    localidad = models.CharField(max_length=100, blank=True)
    partido = models.CharField(max_length=100, blank=True)
    sexo = models.CharField(max_length=20, blank=True)
    identidad_genero = models.CharField(max_length=20, blank=True)
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    
    # Ficha de Salud
    obra_social = models.CharField(max_length=100, blank=True)
    numero_afiliado = models.CharField(max_length=50, blank=True)
    grupo_sanguineo = models.CharField(max_length=10, blank=True)
    factor_rh = models.CharField(max_length=10, blank=True)
    alergias = models.TextField(blank=True)
    medicacion = models.TextField(blank=True)
    enfermedades_preexistentes = models.TextField(blank=True)
    contacto_emergencia_nombre = models.CharField(max_length=100, blank=True)
    contacto_emergencia_telefono = models.CharField(max_length=53, blank=True)
    observaciones_salud = models.TextField(blank=True)

    class Meta:
        db_table = 'alumno'
        verbose_name_plural = 'Alumnos'

    def __str__(self):
        return f"{self.apellido}, {self.nombre} — {self.año}° {self.division}"

class Docente(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='docente', null=True, blank=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    dni = models.CharField(max_length=20, unique=True)
    cuil = models.CharField(max_length=20, blank=True)
    fecha_nacimiento = models.DateField()
    calle = models.CharField(max_length=100, blank=True, null=True)
    numero_calle = models.CharField(max_length=20, blank=True, null=True)
    entre_calles = models.CharField(max_length=100, blank=True, null=True)
    tipo_vivienda = models.CharField(max_length=50, blank=True, null=True)
    piso = models.CharField(max_length=20, blank=True, null=True)
    letra_edificio = models.CharField(max_length=10, blank=True, null=True)
    letra_ph = models.CharField(max_length=10, blank=True, null=True)
    municipio = models.CharField(max_length=100, blank=True, null=True)
    telefono = models.CharField(max_length=53, blank=True)
    email = models.EmailField(blank=True)
    identidad_genero = models.CharField(max_length=20, blank=True)
    materia = models.CharField(max_length=100, blank=True)
    cargo = models.CharField(max_length=50, blank=True)
    departamento = models.CharField(max_length=100, blank=True)
    materias = models.ManyToManyField('Materia', blank=True, related_name='docentes')
    cursos_asignados = models.ManyToManyField('Curso', blank=True, related_name='docentes_asignados')
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'docente'
        verbose_name_plural = 'Docentes'

    def __str__(self):
        return f"{self.apellido}, {self.nombre}"

class Preceptor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preceptor', null=True, blank=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    dni = models.CharField(max_length=20, unique=True)
    cuil = models.CharField(max_length=20, blank=True)
    fecha_nacimiento = models.DateField()
    calle = models.CharField(max_length=100, blank=True, null=True)
    numero_calle = models.CharField(max_length=20, blank=True, null=True)
    entre_calles = models.CharField(max_length=100, blank=True, null=True)
    tipo_vivienda = models.CharField(max_length=50, blank=True, null=True)
    piso = models.CharField(max_length=20, blank=True, null=True)
    letra_edificio = models.CharField(max_length=10, blank=True, null=True)
    letra_ph = models.CharField(max_length=10, blank=True, null=True)
    municipio = models.CharField(max_length=100, blank=True, null=True)
    telefono = models.CharField(max_length=53, blank=True)
    email = models.EmailField(blank=True)
    turno = models.CharField(max_length=100, blank=True)
    cursos_asignados = models.CharField(max_length=200, blank=True)
    lugar_nacimiento = models.CharField(max_length=100, blank=True)
    nacionalidad = models.CharField(max_length=50, blank=True, default='Argentina')
    localidad = models.CharField(max_length=100, blank=True)
    partido = models.CharField(max_length=100, blank=True)
    sexo = models.CharField(max_length=20, blank=True)
    identidad_genero = models.CharField(max_length=20, blank=True)
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'preceptor'
        verbose_name_plural = 'Preceptores'

    def __str__(self):
        return f"{self.apellido}, {self.nombre}"

class Familia(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='familia', null=True, blank=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    dni = models.CharField(max_length=20, unique=True)
    cuil = models.CharField(max_length=20, blank=True)
    fecha_nacimiento = models.DateField(null=True, blank=True)
    lugar_nacimiento = models.CharField(max_length=100, blank=True)
    nacionalidad = models.CharField(max_length=50, blank=True, default='Argentina')
    sexo = models.CharField(max_length=20, blank=True)
    identidad_genero = models.CharField(max_length=20, blank=True)
    estado_civil = models.CharField(max_length=30, blank=True)
    ocupacion = models.CharField(max_length=100, blank=True)
    calle = models.CharField(max_length=100, blank=True, null=True)
    numero_calle = models.CharField(max_length=20, blank=True, null=True)
    entre_calles = models.CharField(max_length=100, blank=True, null=True)
    tipo_vivienda = models.CharField(max_length=50, blank=True, null=True)
    piso = models.CharField(max_length=20, blank=True, null=True)
    letra_edificio = models.CharField(max_length=10, blank=True, null=True)
    letra_ph = models.CharField(max_length=10, blank=True, null=True)
    municipio = models.CharField(max_length=100, blank=True, null=True)
    localidad = models.CharField(max_length=100, blank=True)
    partido = models.CharField(max_length=100, blank=True)
    telefono = models.CharField(max_length=53, blank=True)
    email = models.EmailField(blank=True)
    relacion = models.CharField(max_length=50, blank=True)
    observaciones = models.TextField(blank=True)
    alumnos = models.ManyToManyField('Alumno', blank=True, related_name='familias')
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'familia'
        verbose_name_plural = 'Familias'

    def __str__(self):
        return f"{self.apellido}, {self.nombre}"

class PersonalStaff(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='personal_staff', null=True, blank=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    dni = models.CharField(max_length=20, unique=True)
    cuil = models.CharField(max_length=20, blank=True)
    telefono = models.CharField(max_length=53, blank=True)
    email = models.EmailField(blank=True)
    identidad_genero = models.CharField(max_length=20, blank=True)
    lugar_nacimiento = models.CharField(max_length=100, blank=True)
    nacionalidad = models.CharField(max_length=50, blank=True, default='Argentina')
    fecha_nacimiento = models.DateField(null=True, blank=True)
    sexo = models.CharField(max_length=20, blank=True)
    estado_civil = models.CharField(max_length=30, blank=True)
    calle = models.CharField(max_length=100, blank=True, null=True)
    numero_calle = models.CharField(max_length=20, blank=True, null=True)
    entre_calles = models.CharField(max_length=100, blank=True, null=True)
    tipo_vivienda = models.CharField(max_length=50, blank=True, null=True)
    piso = models.CharField(max_length=20, blank=True, null=True)
    letra_edificio = models.CharField(max_length=10, blank=True, null=True)
    letra_ph = models.CharField(max_length=10, blank=True, null=True)
    municipio = models.CharField(max_length=100, blank=True, null=True)
    localidad = models.CharField(max_length=100, blank=True)
    partido = models.CharField(max_length=100, blank=True)
    # Contacto específico para directivo
    email_abc = models.EmailField(blank=True)
    # Datos laborales (directivo)
    codigo_asi = models.CharField(max_length=50, blank=True)
    codigo_esp = models.CharField(max_length=50, blank=True)
    fecha_ingreso = models.DateField(null=True, blank=True)
    cargo = models.CharField(max_length=100, blank=True)
    cargo_al_ingresar = models.CharField(max_length=100, blank=True)
    estado = models.CharField(max_length=30, blank=True)
    tipo_listado = models.CharField(max_length=50, blank=True)
    tipo_listado_al_ingresar = models.CharField(max_length=50, blank=True)
    situacion_revista = models.CharField(max_length=50, blank=True)
    reemplaza_a = models.CharField(max_length=100, blank=True)
    tipo_licencia = models.CharField(max_length=50, blank=True)
    motivo_licencia = models.TextField(blank=True)
    fecha_inicio_licencia = models.DateField(null=True, blank=True)
    fecha_fin_licencia = models.DateField(null=True, blank=True)
    titulos_habilitantes = models.TextField(blank=True)
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    

    class Meta:
        db_table = 'personal_staff'
        verbose_name_plural = 'Personal Staff'


class AlumnoCB(models.Model):
    id_alumno_cb = models.BinaryField(primary_key=True, db_column='Id_Alumnos_CB')
    user_alumno_cb = models.BinaryField(db_column='User_alumno_cb')
    nombre = models.BinaryField(db_column='Nombre')
    apellido = models.BinaryField(db_column='Apellido')
    id_cursos = models.BinaryField(null=True, blank=True, db_column='Id_cursos')

    turno = models.CharField(max_length=30, db_column='Turno')
    grupo = models.CharField(max_length=30, db_column='Grupo')

    fecha_admision = models.DateField(null=True, blank=True, db_column='Fecha_Admision')
    distrito_escolar = models.BinaryField(null=True, blank=True, db_column='Distrito_Escolar')
    numero_legajo = models.BinaryField(null=True, blank=True, db_column='Numero_Legajo')
    dni = models.BinaryField(null=True, blank=True, db_column='DNI')

    identidad_genero = models.CharField(max_length=50, null=True, blank=True, db_column='Identidad_Genero')
    sexo = models.CharField(max_length=30, null=True, blank=True, db_column='Sexo')
    lugar_nacimiento = models.CharField(max_length=100, null=True, blank=True, db_column='Lugar_Nacimiento')
    nacionalidad = models.CharField(max_length=100, null=True, blank=True, db_column='Nacionalidad')
    procedencia = models.CharField(max_length=100, null=True, blank=True, db_column='Procedencia')

    direccion = models.BinaryField(null=True, blank=True, db_column='Direccion')
    localidad = models.CharField(max_length=100, null=True, blank=True, db_column='Localidad')
    partido = models.CharField(max_length=100, null=True, blank=True, db_column='Partido')

    observaciones_salud = models.BinaryField(null=True, blank=True, db_column='Observaciones_Salud')
    id_ficha_salud = models.BinaryField(null=True, blank=True, db_column='Id_Ficha_Salud')
    fecha_nacimiento = models.DateField(null=True, blank=True, db_column='Fecha_Nacimiento')
    edad = models.CharField(max_length=1, null=True, blank=True, db_column='Edad')

    telefono = models.BinaryField(null=True, blank=True, db_column='Telefono')
    correo_electronico = models.BinaryField(null=True, blank=True, db_column='Correo_Electronico')

    id_horarios_cb = models.BinaryField(null=True, blank=True, db_column='Id_Horarios_CB')
    id_preceptores = models.BinaryField(null=True, blank=True, db_column='Id_Preceptores')
    id_usuario = models.BinaryField(null=True, blank=True, db_column='Id_Usuario')
    id_familias = models.BinaryField(null=True, blank=True, db_column='Id_Familias')
    id_eventos = models.IntegerField(null=True, blank=True, db_column='Id_Eventos')

    class Meta:
        db_table = 'alumnos_cb'
        managed = False
        verbose_name = 'Alumno de Ciclo Básico'
        verbose_name_plural = 'Alumnos de Ciclo Básico'


class AlumnoCS(models.Model):
    id_alumno_cs = models.BinaryField(primary_key=True, db_column='Id_Alumnos_CS')
    user_alumno_cs = models.BinaryField(db_column='User_Alumno_cs')
    nombre = models.BinaryField(db_column='Nombre')
    apellido = models.BinaryField(db_column='Apellido')
    id_cursos = models.BinaryField(db_column='Id_cursos')
    grupo = models.CharField(max_length=30, db_column='Grupo')

    fecha_admision = models.DateField(null=True, blank=True, db_column='Fecha_Admision')
    distrito_escolar = models.BinaryField(null=True, blank=True, db_column='Distrito_Escolar')
    numero_legajo = models.BinaryField(null=True, blank=True, db_column='Numero_Legajo')
    dni = models.BinaryField(null=True, blank=True, db_column='DNI')

    lugar_nacimiento = models.CharField(max_length=100, null=True, blank=True, db_column='Lugar_Nacimiento')
    nacionalidad = models.CharField(max_length=100, null=True, blank=True, db_column='Nacionalidad')
    procedencia = models.CharField(max_length=100, null=True, blank=True, db_column='Procedencia')

    direccion = models.BinaryField(null=True, blank=True, db_column='Direccion')
    localidad = models.CharField(max_length=100, null=True, blank=True, db_column='Localidad')
    partido = models.CharField(max_length=100, null=True, blank=True, db_column='Partido')

    fecha_nacimiento = models.DateField(null=True, blank=True, db_column='Fecha_Nacimiento')
    edad = models.CharField(max_length=1, null=True, blank=True, db_column='Edad')
    identidad_genero = models.CharField(max_length=50, null=True, blank=True, db_column='Identidad_Genero')
    sexo = models.CharField(max_length=30, null=True, blank=True, db_column='Sexo')

    observaciones_salud = models.BinaryField(null=True, blank=True, db_column='Observaciones_Salud')
    id_ficha_salud = models.BinaryField(db_column='Id_Ficha_Salud')

    telefono = models.BinaryField(null=True, blank=True, db_column='Telefono')
    correo_electronico = models.BinaryField(null=True, blank=True, db_column='Correo_Electronico')

    id_horarios_cs = models.BinaryField(db_column='Id_Horarios_CS')
    id_preceptores = models.BinaryField(db_column='Id_Preceptores')
    id_usuario = models.BinaryField(db_column='Id_Usuario')
    id_familias = models.BinaryField(db_column='Id_Familias')
    id_eventos = models.IntegerField(null=True, blank=True, db_column='Id_Eventos')

    class Meta:
        db_table = 'alumnos_cs'
        managed = False
        verbose_name = 'Alumno de Ciclo Superior'
        verbose_name_plural = 'Alumnos de Ciclo Superior'
    
class FichaDeSalud(models.Model):
    # Identificador principal, sin cifrar
    id_ficha = models.BinaryField(
        primary_key=True,
        db_column='Id_Ficha'
    )

    # Información de obra social
    posee_obra_social = EncryptedTextField(
        db_column='Posee_Obra_Social',
        editable=True
    )
    obra_social = EncryptedTextField(
        db_column='Obra_Social',
        editable=True
    )
    nro_afiliado = EncryptedTextField(
        db_column='Nro_Afiliado',
        editable=True
    )

    # Información médica
    asma_broncoespasmos = EncryptedTextField(
        db_column='Asma_Broncoespasmos',
        editable=True
    )
    celiaquia = EncryptedTextField(
        db_column='Celiaquía',
        editable=True
    )
    problemas_cardiacos = EncryptedTextField(
        db_column='Problemas_Cardiacos',
        editable=True
    )
    diabetes = EncryptedTextField(
        db_column='Diabetes',
        editable=True
    )
    presion_arterial_elevada = EncryptedTextField(
        db_column='Presion_Arterial_Elevada',
        editable=True
    )
    convulsiones = EncryptedTextField(
        db_column='Convulsiones',
        editable=True
    )
    alteraciones_sanguineas = EncryptedTextField(
        db_column='Alteraciones_Sanguineas',
        editable=True
    )
    quemaduras_moderadas_o_severas = EncryptedTextField(
        db_column='Quemaduras_Moderadas_o_Severas',
        editable=True
    )
    falta_funcionamiento_organo = EncryptedTextField(
        db_column='Falta_Funcionamiento_Organo',
        editable=True
    )
    enfermedad_oncohematologica = EncryptedTextField(
        db_column='Enfermedad_Oncohematologica',
        editable=True
    )
    inmunodeficiencias = EncryptedTextField(
        db_column='Inmunodeficiencias',
        editable=True
    )
    fracturas_luxaciones_lesiones = EncryptedTextField(
        db_column='Fracturas_Luxaciones_Lesiones',
        editable=True
    )
    problemas_huesos_articulaciones = EncryptedTextField(
        db_column='Problemas_Huesos_Articulaciones',
        editable=True
    )
    traumatismo_craneo = EncryptedTextField(
        db_column='Traumatismo_Craneo',
        editable=True
    )
    problemas_de_piel = EncryptedTextField(
        db_column='Problemas_de_Piel',
        editable=True
    )
    otros = EncryptedTextField(
        db_column='Otros',
        editable=True
    )

    # Referencias a otras tablas, sin cifrar
    id_alumnos_cb = models.BinaryField(
        db_column='Id_Alumnos_CB',
        null=True,
        blank=True,
        editable=True
    )
    id_alumnos_cs = models.BinaryField(
        db_column='Id_Alumnos_CS',
        null=True,
        blank=True,
        editable=True
    )
    id_familias = models.BinaryField(
        db_column='Id_Familias',
        null=True,
        blank=True,
        editable=True
    )

    # ... tus campos ...
    def clean(self):
        errores = {}
        for campo in self._meta.get_fields():
            if isinstance(campo, EncryptedTextField):
                valor = getattr(self, campo.name)
                if valor is None or not str(valor).strip():
                    errores[campo.name] = (
                        "Campo obligatorio. Si no aplica, usá "
                        "'No corresponde', 'No' o 'Ninguno'."
                    )
        if errores:
            raise ValidationError(errores)

    def save(self, *args, **kwargs):
        self.clean()
        super().save(*args, **kwargs)

    class Meta:
        db_table = 'ficha_de_salud'
        managed = False
        verbose_name = 'Ficha de salud'
        verbose_name_plural = 'Fichas de salud'

    def __str__(self):
        return f"Ficha de salud #{self.pk}"
    

"""
Grupo 2: perfiles institucionales (alumnos, familia, docentes, preceptores).
Ubicación sugerida: usuarios/models/profile_models.py
(importalo en usuarios/models/__init__.py igual que los otros modelos)

Los modelos viejos (Alumno, Docente, Preceptor, Familia, AlumnoCB, AlumnoCS,
FichaDeSalud) NO se tocan: siguen funcionando hasta que migres los datos.
"""
import json

import django
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q

from usuarios.utils.fields import EncryptedDateField, EncryptedTextField

# Django 5.1+ usa `condition=`; las versiones anteriores usan `check=`.
CHECK_KW = 'condition' if django.VERSION >= (5, 1) else 'check'


# ---------------------------------------------------------------------------
# Familia (tutor)
# ---------------------------------------------------------------------------
class PerfilFamilia(models.Model):
    """
    Es el tutor a cargo. Un tutor puede tener varios alumnos;
    cada alumno apunta a su único tutor (ver PerfilAlumnoBase.tutor).
    """

    persona = models.OneToOneField(
        'Persona', on_delete=models.PROTECT, related_name='perfil_familia'
    )
    estado_civil = models.CharField(max_length=30, blank=True)
    ocupacion = models.CharField(max_length=100, blank=True)
    observaciones = EncryptedTextField(null=True, blank=True)
    activo = models.BooleanField(default=True)
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'perfiles_familia'
        verbose_name = 'Familia (tutor)'
        verbose_name_plural = 'Familias (tutores)'

    def __str__(self):
        return str(self.persona)


# ---------------------------------------------------------------------------
# Alumnos (tablas separadas para Ciclo Básico y Ciclo Superior)
# ---------------------------------------------------------------------------
class PerfilAlumnoBase(models.Model):
    """Campos comunes. No crea tabla: la crean PerfilAlumnoCB y PerfilAlumnoCS."""

    ESTADOS = [
        ('activo', 'Activo'),
        ('egresado', 'Egresado'),
        ('baja', 'Baja o pase'),
    ]

    persona = models.OneToOneField(
        'Persona', on_delete=models.PROTECT, related_name='%(class)s'
    )
    # Un solo tutor por alumno. null=True para poder crear el alumno antes
    # que su tutor; si querés que sea obligatorio, sacá null=True y blank=True.
    tutor = models.ForeignKey(
        'PerfilFamilia', on_delete=models.PROTECT, null=True, blank=True,
        related_name='%(class)s_tutorados',
    )
    parentesco_tutor = models.CharField(max_length=50, blank=True)

    grupo = models.CharField(max_length=30, blank=True)
    procedencia = models.CharField(max_length=100, blank=True)
    estado = models.CharField(max_length=20, choices=ESTADOS, default='activo')

    # Cifrados
    fecha_admision = EncryptedDateField(null=True, blank=True)
    distrito_escolar = EncryptedTextField(null=True, blank=True)
    numero_legajo = EncryptedTextField(null=True, blank=True)
    observaciones_salud = EncryptedTextField(null=True, blank=True)

    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        abstract = True

    def __str__(self):
        return str(self.persona)


class PerfilAlumnoCB(PerfilAlumnoBase):
    """Ciclo Básico."""

    turno = models.CharField(max_length=30, blank=True)
    # El curso y los horarios se agregan con el grupo 3 (estructura académica).

    class Meta:
        db_table = 'perfiles_alumno_cb'
        verbose_name = 'Alumno de Ciclo Básico'
        verbose_name_plural = 'Alumnos de Ciclo Básico'


class PerfilAlumnoCS(PerfilAlumnoBase):
    """Ciclo Superior. Agregá acá los campos propios de este ciclo."""

    class Meta:
        db_table = 'perfiles_alumno_cs'
        verbose_name = 'Alumno de Ciclo Superior'
        verbose_name_plural = 'Alumnos de Ciclo Superior'


# ---------------------------------------------------------------------------
# Ficha de salud (una por alumno, de CB o de CS)
# ---------------------------------------------------------------------------
class FichaSalud(models.Model):
    alumno_cb = models.OneToOneField(
        PerfilAlumnoCB, on_delete=models.CASCADE, null=True, blank=True,
        related_name='ficha_salud',
    )
    alumno_cs = models.OneToOneField(
        PerfilAlumnoCS, on_delete=models.CASCADE, null=True, blank=True,
        related_name='ficha_salud',
    )

    # Obra social
    posee_obra_social = EncryptedTextField()
    obra_social = EncryptedTextField()
    nro_afiliado = EncryptedTextField()

    # Información médica (todos obligatorios: "Sí", "No", "Ninguno", etc.)
    asma_broncoespasmos = EncryptedTextField()
    celiaquia = EncryptedTextField()
    problemas_cardiacos = EncryptedTextField()
    diabetes = EncryptedTextField()
    presion_arterial_elevada = EncryptedTextField()
    convulsiones = EncryptedTextField()
    alteraciones_sanguineas = EncryptedTextField()
    quemaduras_moderadas_o_severas = EncryptedTextField()
    falta_funcionamiento_organo = EncryptedTextField()
    enfermedad_oncohematologica = EncryptedTextField()
    inmunodeficiencias = EncryptedTextField()
    fracturas_luxaciones_lesiones = EncryptedTextField()
    problemas_huesos_articulaciones = EncryptedTextField()
    traumatismo_craneo = EncryptedTextField()
    problemas_de_piel = EncryptedTextField()
    otros = EncryptedTextField()

    actualizado_por = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='fichas_salud_actualizadas',
    )
    fecha_actualizacion = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'fichas_salud'
        verbose_name = 'Ficha de salud'
        verbose_name_plural = 'Fichas de salud'
        constraints = [
            # Debe pertenecer a un alumno de CB o a uno de CS, nunca a ambos ni a ninguno.
            models.CheckConstraint(
                **{CHECK_KW: (
                    Q(alumno_cb__isnull=False, alumno_cs__isnull=True)
                    | Q(alumno_cb__isnull=True, alumno_cs__isnull=False)
                )},
                name='ficha_salud_un_solo_alumno',
            ),
        ]

    def clean(self):
        errores = {}
        if (self.alumno_cb_id is None) == (self.alumno_cs_id is None):
            errores['alumno_cb'] = 'La ficha debe pertenecer a un alumno de CB o de CS (uno solo).'
        for campo in self._meta.get_fields():
            if isinstance(campo, EncryptedTextField):
                valor = getattr(self, campo.name)
                if valor is None or not str(valor).strip():
                    errores[campo.name] = (
                        "Campo obligatorio. Si no aplica, usá "
                        "'No corresponde', 'No' o 'Ninguno'."
                    )
        if errores:
            raise ValidationError(errores)

    def save(self, *args, **kwargs):
        self.clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Ficha de salud #{self.pk}"


# ---------------------------------------------------------------------------
# Personal: docentes y preceptores
# ---------------------------------------------------------------------------
ESTADOS_PERSONAL = [
    ('activo', 'Activo'),
    ('licencia', 'En licencia'),
    ('baja', 'Baja'),
]


class PerfilDocente(models.Model):
    persona = models.OneToOneField(
        'Persona', on_delete=models.PROTECT, related_name='perfil_docente'
    )
    legajo = EncryptedTextField(null=True, blank=True)
    titulo_habilitante = models.CharField(max_length=150, blank=True)
    fecha_ingreso = models.DateField(null=True, blank=True)
    estado = models.CharField(max_length=20, choices=ESTADOS_PERSONAL, default='activo')
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    # Materias, cursos y cargos se asignan en el grupo 3 (asignaciones docentes).

    class Meta:
        db_table = 'perfiles_docente'
        verbose_name = 'Docente'
        verbose_name_plural = 'Docentes'

    def __str__(self):
        return str(self.persona)


class PerfilPreceptor(models.Model):
    persona = models.OneToOneField(
        'Persona', on_delete=models.PROTECT, related_name='perfil_preceptor'
    )
    legajo = EncryptedTextField(null=True, blank=True)
    turno = models.CharField(max_length=100, blank=True)
    fecha_ingreso = models.DateField(null=True, blank=True)
    estado = models.CharField(max_length=20, choices=ESTADOS_PERSONAL, default='activo')
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    # Los cursos a cargo se asignan en el grupo 3.

    class Meta:
        db_table = 'perfiles_preceptor'
        verbose_name = 'Preceptor'
        verbose_name_plural = 'Preceptores'

    def __str__(self):
        return str(self.persona)


# ---------------------------------------------------------------------------
# Declaración jurada (docentes y preceptores): una sola tabla
# ---------------------------------------------------------------------------
def _contenido_vacio():
    return '{}'


class DeclaracionJurada(models.Model):
    """
    Todo el contenido de la declaración (cargos, horarios, otros datos,
    observaciones) va cifrado en `contenido`, como un JSON.
    Se cuelga de la persona, porque la declaración cubre todos sus cargos
    aunque sea docente y preceptor a la vez.

    Quedan sin cifrar solo los datos de control (persona, ciclo lectivo, estado
    y fechas), para poder consultar quién presentó y quién no sin descifrar todo.
    """

    ESTADOS = [
        ('borrador', 'Borrador'),
        ('presentada', 'Presentada'),
        ('observada', 'Observada'),
        ('vigente', 'Vigente'),
        ('vencida', 'Vencida'),
    ]

    persona = models.ForeignKey(
        'Persona', on_delete=models.PROTECT, related_name='declaraciones_juradas'
    )
    ciclo_lectivo = models.PositiveSmallIntegerField()
    estado = models.CharField(max_length=20, choices=ESTADOS, default='borrador')
    fecha_presentacion = models.DateTimeField(null=True, blank=True)
    revisada_por = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='declaraciones_revisadas',
    )
    fecha_revision = models.DateTimeField(null=True, blank=True)

    contenido = EncryptedTextField(default=_contenido_vacio)

    fecha_creacion = models.DateTimeField(auto_now_add=True)
    fecha_actualizacion = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'declaraciones_juradas'
        unique_together = [('persona', 'ciclo_lectivo')]
        verbose_name = 'Declaración jurada'
        verbose_name_plural = 'Declaraciones juradas'

    @property
    def datos(self):
        """El contenido descifrado, como diccionario."""
        return json.loads(self.contenido) if self.contenido else {}

    @datos.setter
    def datos(self, valor):
        self.contenido = json.dumps(valor, ensure_ascii=False)

    def __str__(self):
        return f"DDJJ {self.ciclo_lectivo} — {self.persona}"