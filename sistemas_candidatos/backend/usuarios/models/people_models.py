from django.db import models
from usuarios.utils.encryption import encrypt_value, decrypt_value
from django.contrib.auth.models import User
from usuarios.utils.fields import EncryptedTextField
from django.utils import timezone
from datetime import date
from decimal import Decimal
from django.core.exceptions import ValidationError
from usuarios.utils.ids import generate_binary_uuid

# Using string references for relations to avoid circular imports.

class Estudiante(models.Model):
    persona = models.OneToOneField(
        'Persona',
        on_delete=models.PROTECT,
        related_name='estudiante',
    )
    familias = models.ManyToManyField(
        'Familia',
        blank=True,
        related_name='estudiantes',
    )
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'estudiante'
        verbose_name = 'Estudiante'
        verbose_name_plural = 'Estudiantes'

    def __str__(self):
        return str(self.persona)


class Matricula(models.Model):
    ESTADOS = [
        ('activa', 'Activa'),
        ('finalizada', 'Finalizada'),
        ('anulada', 'Anulada'),
    ]

    estudiante = models.ForeignKey(
        Estudiante,
        on_delete=models.PROTECT,
        related_name='matriculas',
    )
    curso = models.ForeignKey(
        'Curso',
        on_delete=models.PROTECT,
        related_name='matriculas',
    )
    anio_lectivo = models.PositiveSmallIntegerField()
    grupo = models.CharField(max_length=30, blank=True)
    fecha_inicio = models.DateField(null=True, blank=True)
    fecha_fin = models.DateField(null=True, blank=True)
    estado = models.CharField(max_length=20, choices=ESTADOS, default='activa')

    class Meta:
        db_table = 'matricula'
        constraints = [
            models.UniqueConstraint(
                fields=('estudiante', 'curso', 'anio_lectivo'),
                name='uniq_matricula_estudiante_curso_anio',
            ),
        ]
        indexes = [
            models.Index(fields=('curso', 'anio_lectivo', 'estado')),
        ]
        ordering = ('-anio_lectivo', 'curso__año', 'curso__division')

    @property
    def ciclo(self):
        return 'basico' if self.curso.año <= 3 else 'superior'

    def clean(self):
        if self.fecha_inicio and self.fecha_fin and self.fecha_fin < self.fecha_inicio:
            raise ValidationError({'fecha_fin': 'No puede ser anterior a la fecha de inicio.'})

    def __str__(self):
        return f'{self.estudiante} — {self.curso} ({self.anio_lectivo})'


class Usuario(models.Model):

    id_usuario = models.BinaryField(
        primary_key=True,
        db_column='Id_Usuarios'
    )

    username = EncryptedTextField(
        db_column='Username'
    )

    password_hash = EncryptedTextField(
        db_column='password_hash',
        null=True,
        blank=True
    )

    rol = models.CharField(
        max_length=50,
        db_column='Rol'
    )

    auth_user_id = models.UUIDField(
        db_column='auth_user_id',
        null=True,
        blank=True
    )

    class Meta:
        db_table = 'usuarios'
        managed = False

    def save(self, *args, **kwargs):

        if not self.id_usuario:
            self.id_usuario = generate_binary_uuid()

        super().save(*args, **kwargs)


class AlumnoCB(models.Model):
    id_alumno_cb = models.BinaryField(primary_key=True, db_column='Id_Alumnos_CB')
    user_alumno_cb = models.BinaryField(db_column='User_alumno_cb')
    id_cursos = models.BinaryField(null=True, blank=True, db_column='Id_cursos')

    turno = models.CharField(max_length=30, db_column='Turno')
    grupo = models.CharField(max_length=30, db_column='Grupo')
    fecha_admision = models.DateField(null=True, blank=True, db_column='Fecha_Admision')
    distrito_escolar = models.BinaryField(null=True, blank=True, db_column='Distrito_Escolar')
    numero_legajo = models.BinaryField(null=True, blank=True, db_column='Numero_Legajo')
    procedencia = models.CharField(max_length=100, null=True, blank=True, db_column='Procedencia')
    observaciones_salud = models.BinaryField(null=True, blank=True, db_column='Observaciones_Salud')

    id_ficha_salud = models.BinaryField(null=True, blank=True, db_column='Id_Ficha_Salud')
    id_horarios_cb = models.BinaryField(null=True, blank=True, db_column='Id_Horarios_CB')
    id_preceptores = models.BinaryField(null=True, blank=True, db_column='Id_Preceptores')
    id_usuario = models.BinaryField(null=True, blank=True, db_column='Id_Usuario')
    id_familias = models.BinaryField(null=True, blank=True, db_column='Id_Familias')
    id_eventos = models.IntegerField(null=True, blank=True, db_column='Id_Eventos')

    persona = models.OneToOneField(
        'Persona',
        on_delete=models.PROTECT,
        db_column='Id_Personas',
        related_name='alumno_cb'
    )

    tutor = models.ForeignKey(
        'Familia',
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name='alumnos_cb'
    )

    parentesco_tutor = models.CharField(
        max_length=50,
        blank=True
    )

    estado = models.CharField(
        max_length=20,
        default='activo'
    )

    class Meta:
        db_table = 'alumnos_cb'
        managed = False
        verbose_name = 'Alumno de Ciclo Básico'
        verbose_name_plural = 'Alumnos de Ciclo Básico'


class AlumnoCS(models.Model):
    id_alumno_cs = models.BinaryField(primary_key=True, db_column='Id_Alumnos_CS')
    user_alumno_cs = models.BinaryField(db_column='User_Alumno_cs')
    id_cursos = models.BinaryField(db_column='Id_cursos')
    grupo = models.CharField(max_length=30, db_column='Grupo')

    fecha_admision = models.DateField(null=True, blank=True, db_column='Fecha_Admision')
    distrito_escolar = models.BinaryField(null=True, blank=True, db_column='Distrito_Escolar')
    numero_legajo = models.BinaryField(null=True, blank=True, db_column='Numero_Legajo')
    procedencia = models.CharField(max_length=100, null=True, blank=True, db_column='Procedencia')
    observaciones_salud = models.BinaryField(null=True, blank=True, db_column='Observaciones_Salud')

    id_ficha_salud = models.BinaryField(db_column='Id_Ficha_Salud')
    id_horarios_cs = models.BinaryField(db_column='Id_Horarios_CS')
    id_preceptores = models.BinaryField(db_column='Id_Preceptores')
    id_usuario = models.BinaryField(db_column='Id_Usuario')
    id_familias = models.BinaryField(db_column='Id_Familias')
    id_eventos = models.IntegerField(null=True, blank=True, db_column='Id_Eventos')

    persona = models.OneToOneField(
        'Persona',
        on_delete=models.PROTECT,
        db_column='Id_Personas',    
        related_name='alumno_cs'
    )

    tutor = models.ForeignKey(
        'Familia',
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name='alumnos_cs'
    )

    parentesco_tutor = models.CharField(
        max_length=50,
        blank=True
    )

    estado = models.CharField(
        max_length=20,
        default='activo'
    )

    class Meta:
        db_table = 'alumnos_cs'
        managed = False
        verbose_name = 'Alumno de Ciclo Superior'
        verbose_name_plural = 'Alumnos de Ciclo Superior'


class FichaDeSalud(models.Model):

    id_ficha = models.BinaryField(
        primary_key=True,
        db_column='Id_Ficha'
    )

    # Obra social
    posee_obra_social = EncryptedTextField(
        db_column='Posee_Obra_Social'
    )

    obra_social = EncryptedTextField(
        db_column='Obra_Social'
    )

    nro_afiliado = EncryptedTextField(
        db_column='Nro_Afiliado'
    )

    # Información médica

    asma_broncoespasmos = EncryptedTextField(
        db_column='Asma_Broncoespasmos'
    )

    celiaquia = EncryptedTextField(
        db_column='Celiaquía'
    )

    problemas_cardiacos = EncryptedTextField(
        db_column='Problemas_Cardiacos'
    )

    diabetes = EncryptedTextField(
        db_column='Diabetes'
    )

    presion_arterial_elevada = EncryptedTextField(
        db_column='Presion_Arterial_Elevada'
    )

    convulsiones = EncryptedTextField(
        db_column='Convulsiones'
    )

    alteraciones_sanguineas = EncryptedTextField(
        db_column='Alteraciones_Sanguineas'
    )

    quemaduras_moderadas_o_severas = EncryptedTextField(
        db_column='Quemaduras_Moderadas_o_Severas'
    )

    falta_funcionamiento_organo = EncryptedTextField(
        db_column='Falta_Funcionamiento_Organo'
    )

    enfermedad_oncohematologica = EncryptedTextField(
        db_column='Enfermedad_Oncohematologica'
    )

    inmunodeficiencias = EncryptedTextField(
        db_column='Inmunodeficiencias'
    )

    fracturas_luxaciones_lesiones = EncryptedTextField(
        db_column='Fracturas_Luxaciones_Lesiones'
    )

    problemas_huesos_articulaciones = EncryptedTextField(
        db_column='Problemas_Huesos_Articulaciones'
    )

    traumatismo_craneo = EncryptedTextField(
        db_column='Traumatismo_Craneo'
    )

    problemas_de_piel = EncryptedTextField(
        db_column='Problemas_de_Piel'
    )

    otros = EncryptedTextField(
        db_column='Otros'
    )

    # Relaciones existentes en la tabla

    id_alumnos_cb = models.BinaryField(
        db_column='Id_Alumnos_CB',
        null=True,
        blank=True
    )

    id_alumnos_cs = models.BinaryField(
        db_column='Id_Alumnos_CS',
        null=True,
        blank=True
    )

    id_familias = models.BinaryField(
        db_column='Id_Familias',
        null=True,
        blank=True
    )

    class Meta:
        db_table = 'ficha_de_salud'
        managed = False
        verbose_name = 'Ficha de salud'
        verbose_name_plural = 'Fichas de salud'

    def clean(self):
        errores = {}

        for campo in self._meta.get_fields():
            if isinstance(campo, EncryptedTextField):
                valor = getattr(self, campo.name)

                if valor is None or not str(valor).strip():
                    errores[campo.name] = (
                        "Campo obligatorio. Si no aplica, utilice "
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


class Docente(models.Model):

    id_profesor = models.BinaryField(
        primary_key=True,
        db_column='Id_Profesores'
    )

    persona = models.OneToOneField(
        'Persona',
        on_delete=models.PROTECT,
        db_column='Id_Personas',
        related_name='docente'
    )

    user_profe = models.BinaryField(
        db_column='User_profe',
        null=True,
        blank=True
    )

    id_declaracion_jurada = models.BinaryField(
        db_column='Id_Declaracion_jurada',
        null=True,
        blank=True
    )

    id_usuario = models.BinaryField(
        db_column='Id_Usuario',
        null=True,
        blank=True
    )

    cod_asi = models.CharField(
        max_length=50,
        blank=True,
        db_column='CodAsi'
    )

    cod_esp = models.CharField(
        max_length=50,
        blank=True,
        db_column='CodEsp'
    )

    tipo_listado = models.CharField(
        max_length=100,
        blank=True,
        db_column='Tipo_Listado'
    )

    fecha_ingreso = models.DateField(
        null=True,
        blank=True,
        db_column='Fecha_Ingreso'
    )

    cargo_al_ingresar = models.CharField(
        max_length=100,
        blank=True,
        db_column='Cargo_al_Ingresar'
    )

    listado_al_ingresar = models.CharField(
        max_length=100,
        blank=True,
        db_column='Listado_al_Ingresar'
    )

    estado = models.CharField(
        max_length=50,
        blank=True,
        db_column='Estado'
    )

    situacion_revista = models.CharField(
        max_length=100,
        blank=True,
        db_column='Situacion_Revista'
    )

    reemplaza_a = models.CharField(
        max_length=100,
        blank=True,
        db_column='Reemplaza_a'
    )

    tipo_licencia = models.CharField(
        max_length=100,
        blank=True,
        db_column='Tipo_Licencia'
    )

    motivo_licencia = models.TextField(
        blank=True,
        db_column='Motivo_Licencia'
    )

    fecha_inicio_licencia = models.DateField(
        null=True,
        blank=True,
        db_column='Fecha_Inicio_Licencia'
    )

    fecha_fin_licencia = models.DateField(
        null=True,
        blank=True,
        db_column='Fecha_Fin_Licencia'
    )

    cargo = models.CharField(
        max_length=100,
        blank=True,
        db_column='Cargo'
    )

    designacion = models.CharField(
        max_length=100,
        blank=True,
        db_column='Designacion'
    )

    titulos_habilitantes = models.TextField(
        blank=True,
        db_column='Titulos_Habilitantes'
    )

    area = models.CharField(
        max_length=100,
        blank=True,
        db_column='Area'
    )

    id_jefe_area = models.BinaryField(
        null=True,
        blank=True,
        db_column='Id_Jefe_Area'
    )

    departamento = models.CharField(
        max_length=100,
        blank=True,
        db_column='Departamento'
    )

    id_jefe_departamento = models.BinaryField(
        null=True,
        blank=True,
        db_column='Id_Jefe_Departamento'
    )

    correo_abc = models.EmailField(
        blank=True,
        db_column='Correo_abc'
    )

    activo = models.BooleanField(
        default=True,
        db_column='Activo'
    )

    class Meta:
        db_table = 'Profesores'
        managed = False
        verbose_name = 'Docente'
        verbose_name_plural = 'Docentes'

    def __str__(self):
        return str(self.persona)

class Preceptor(models.Model):

    id_preceptor = models.BinaryField(
        primary_key=True,
        db_column='Id_Preceptor'
    )

    persona = models.OneToOneField(
        'Persona',
        on_delete=models.PROTECT,
        db_column='Id_Personas',
        related_name='preceptor'
    )

    user_preceptor = models.BinaryField(
        db_column='User_preceptor',
        null=True,
        blank=True
    )

    id_declaracion_jurada = models.BinaryField(
        db_column='Id_Declaracion_jurada',
        null=True,
        blank=True
    )

    id_usuario = models.BinaryField(
        db_column='Id_Usuario',
        null=True,
        blank=True
    )

    fecha_ingreso = models.DateField(
        null=True,
        blank=True,
        db_column='Fecha_Ingreso'
    )

    estado = models.CharField(
        max_length=50,
        blank=True,
        db_column='Estado'
    )

    cargo = models.CharField(
        max_length=100,
        blank=True,
        db_column='Cargo'
    )

    reemplaza_a = models.CharField(
        max_length=100,
        blank=True,
        db_column='Reemplaza_a'
    )

    tipo_licencia = models.CharField(
        max_length=100,
        blank=True,
        db_column='Tipo_Licencia'
    )

    motivo_licencia = models.TextField(
        blank=True,
        db_column='Motivo_Licencia'
    )

    fecha_inicio_licencia = models.DateField(
        null=True,
        blank=True,
        db_column='Fecha_Inicio_Licencia'
    )

    fecha_fin_licencia = models.DateField(
        null=True,
        blank=True,
        db_column='Fecha_Fin_Licencia'
    )

    horario_atencion = models.CharField(
        max_length=200,
        blank=True,
        db_column='Horario_Atencion'
    )

    designacion = models.CharField(
        max_length=100,
        blank=True,
        db_column='Designacion'
    )

    titulos_habilitantes = models.TextField(
        blank=True,
        db_column='Titulos_Habilitantes'
    )

    correo_abc = models.EmailField(
        blank=True,
        db_column='Correo_abc'
    )

    class Meta:
        db_table = 'Preceptores'
        managed = False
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


class Familia(models.Model):

    id_familia = models.BinaryField(
        primary_key=True,
        db_column='Id_Familias'
    )

    persona = models.OneToOneField(
        'Persona',
        on_delete=models.PROTECT,
        db_column='Id_Personas',
        related_name='familia'
    )

    ocupacion = models.CharField(
        max_length=100,
        blank=True,
        db_column='Ocupacion'
    )

    observaciones = EncryptedTextField(
        null=True,
        blank=True,
        db_column='Observaciones'
    )

    activo = models.BooleanField(
        default=True,
        db_column='Activo'
    )

    class Meta:
        db_table = 'Familias'
        managed = False
        verbose_name = 'Familia'
        verbose_name_plural = 'Familias'

    def __str__(self):
        return str(self.persona)


class PersonalStaff(models.Model):
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    dni = models.CharField(max_length=20, unique=True)
    telefono = models.CharField(max_length=53, blank=True)
    email = models.EmailField(blank=True)
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='personal_staff',
        null=True,
        blank=True,
    )
    cargo = models.CharField(max_length=100, blank=True)
    cargo_al_ingresar = models.CharField(max_length=100, blank=True)
    codigo_asi = models.CharField(max_length=50, blank=True)
    codigo_esp = models.CharField(max_length=50, blank=True)
    cuil = models.CharField(max_length=20, blank=True)
    email_abc = models.EmailField(blank=True)
    estado = models.CharField(max_length=30, blank=True)
    estado_civil = models.CharField(max_length=30, blank=True)
    fecha_fin_licencia = models.DateField(null=True, blank=True)
    fecha_ingreso = models.DateField(null=True, blank=True)
    fecha_inicio_licencia = models.DateField(null=True, blank=True)
    fecha_nacimiento = models.DateField(null=True, blank=True)
    localidad = models.CharField(max_length=100, blank=True)
    lugar_nacimiento = models.CharField(max_length=100, blank=True)
    motivo_licencia = models.TextField(blank=True)
    nacionalidad = models.CharField(max_length=50, blank=True, default='Argentina')
    partido = models.CharField(max_length=100, blank=True)
    reemplaza_a = models.CharField(max_length=100, blank=True)
    sexo = models.CharField(max_length=20, blank=True)
    situacion_revista = models.CharField(max_length=50, blank=True)
    tipo_licencia = models.CharField(max_length=50, blank=True)
    tipo_listado = models.CharField(max_length=50, blank=True)
    tipo_listado_al_ingresar = models.CharField(max_length=50, blank=True)
    titulos_habilitantes = models.TextField(blank=True)
    calle = models.CharField(max_length=100, blank=True, null=True)
    entre_calles = models.CharField(max_length=100, blank=True, null=True)
    letra_edificio = models.CharField(max_length=10, blank=True, null=True)
    letra_ph = models.CharField(max_length=10, blank=True, null=True)
    municipio = models.CharField(max_length=100, blank=True, null=True)
    numero_calle = models.CharField(max_length=20, blank=True, null=True)
    piso = models.CharField(max_length=20, blank=True, null=True)
    tipo_vivienda = models.CharField(max_length=50, blank=True, null=True)
    identidad_genero = models.CharField(max_length=20, blank=True)

    class Meta:
        db_table = 'personal_staff'
        verbose_name_plural = 'Personal Staff'

    def __str__(self):
        return f'{self.apellido}, {self.nombre}'