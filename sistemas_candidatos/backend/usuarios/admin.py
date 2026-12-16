from django.contrib import admin
from .models import (
    Rol, Perfil, Evento, AlumnoCS, AlumnoCB, Docente, Preceptor, Familia,
    Estudiante, Matricula,
)


@admin.register(Rol)
class RolAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre')


@admin.register(Perfil)
class PerfilAdmin(admin.ModelAdmin):
    list_display = ('user', 'rol', 'get_roles_extra')
    list_filter = ('rol',)
    filter_horizontal = ('roles',)

    def get_roles_extra(self, obj):
        return ', '.join(obj.get_all_roles())
    get_roles_extra.short_description = 'Todos los roles'


@admin.register(Evento)
class EventoAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'fecha', 'hora_inicio', 'lugar', 'tipo', 'creado_por')
    list_filter = ('tipo', 'fecha', 'lugar')
    search_fields = ('titulo', 'descripcion', 'lugar')


@admin.register(AlumnoCB)
class AlumnoCBAdmin(admin.ModelAdmin):
    list_display = (
        'persona',
        'grupo',
        'turno',
        'estado',
    )

    list_filter = (
        'estado',
        'turno',
    )

    search_fields = (
        'persona__nombre',
        'persona__apellido',
    )


@admin.register(AlumnoCS)
class AlumnoCSAdmin(admin.ModelAdmin):
    list_display = (
        'persona',
        'grupo',
        'estado',
    )

    list_filter = (
        'estado',
    )

    search_fields = (
        'persona__nombre',
        'persona__apellido',
    )


@admin.register(Docente)
class DocenteAdmin(admin.ModelAdmin):
    list_display = (
        'persona',
        'cargo',
        'designacion',
        'estado',
        'activo',
    )

    list_filter = (
        'estado',
        'activo',
        'cargo',
    )

    search_fields = (
        'persona__nombre',
        'persona__apellido',
        'correo_abc',
    )


@admin.register(Preceptor)
class PreceptorAdmin(admin.ModelAdmin):
    list_display = (
        'persona',
        'cargo',
        'designacion',
    )

    list_filter = (
        'cargo',
    )

    search_fields = (
        'persona__nombre',
        'persona__apellido',
        'correo_abc',
    )


@admin.register(Familia)
class FamiliaAdmin(admin.ModelAdmin):
    list_display = (
        'persona',
        'activo',
    )

    list_filter = (
        'activo',
    )

    search_fields = (
        'persona__nombre',
        'persona__apellido',
    )


@admin.register(Estudiante)
class EstudianteAdmin(admin.ModelAdmin):
    list_display = ('persona', 'fecha_creacion')
    search_fields = ('persona__nombre', 'persona__apellido', 'persona__dni')


@admin.register(Matricula)
class MatriculaAdmin(admin.ModelAdmin):
    list_display = ('estudiante', 'curso', 'anio_lectivo', 'grupo', 'estado')
    list_filter = ('anio_lectivo', 'estado', 'curso')
    search_fields = ('estudiante__persona__nombre', 'estudiante__persona__apellido')