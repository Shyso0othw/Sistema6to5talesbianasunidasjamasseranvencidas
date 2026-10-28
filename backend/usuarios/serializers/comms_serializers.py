from rest_framework import serializers
from django.db.models import Q, Sum, F
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.utils import timezone
from usuarios.models import *
from .auth_serializers import UsuarioSimpleSerializer

class EventoSerializer(serializers.ModelSerializer):
    hora_inicio = serializers.TimeField(required=False, allow_null=True)
    hora_fin = serializers.TimeField(required=False, allow_null=True)
    lugar = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    ciclo = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    curso = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    descripcion = serializers.CharField(required=False, allow_blank=True)

    class Meta:
        model = Evento
        fields = [
            'id',
            'titulo',
            'descripcion',
            'fecha',
            'hora_inicio',
            'hora_fin',
            'lugar',
            'ciclo',
            'curso',
            'tipo',
            'creado_por',
        ]
        read_only_fields = ['id', 'tipo', 'creado_por']

    def to_internal_value(self, data):
        data = data.copy()
        optional_fields = ['hora_inicio', 'hora_fin', 'lugar', 'ciclo', 'curso']
        for field in optional_fields:
            if field in data and (data[field] == "" or data[field] is None):
                data[field] = None
        return super().to_internal_value(data)

    def validate(self, data):
        from usuarios.audience import validate_audience
        validate_audience(data, self.instance)
        inicio = data.get('hora_inicio', getattr(self.instance, 'hora_inicio', None))
        fin = data.get('hora_fin', getattr(self.instance, 'hora_fin', None))
        if inicio and fin and fin <= inicio:
            raise serializers.ValidationError({'hora_fin': 'Debe ser posterior al inicio.'})
        return data

class ComunicadoSerializer(serializers.ModelSerializer):
    creado_por_nombre = serializers.SerializerMethodField()
    rol_creador = serializers.SerializerMethodField()

    class Meta:
        model = Comunicado
        fields = [
            'id', 
            'titulo', 
            'cuerpo', 
            'fecha', 
            'fecha_publicacion', 
            'creado_por', 
            'creado_por_nombre', 
            'rol_creador',
            'tipo_destinatario', 
            'cursos_seleccionados'
        ]
        read_only_fields = ['id', 'fecha', 'creado_por', 'creado_por_nombre', 'rol_creador']

    def get_creado_por_nombre(self, obj):
        return obj.creado_por.get_full_name() or obj.creado_por.username
    
    def get_rol_creador(self, obj):
        try:
            return obj.creado_por.perfil.rol.nombre
        except Exception:
            return 'desconocido'

    def validate(self, data):
        from usuarios.audience import validate_audience
        validate_audience(data, self.instance)
        if data.get('hora_inicio') and data.get('hora_fin') and data['hora_fin'] <= data['hora_inicio']:
            raise serializers.ValidationError({'hora_fin': 'Debe ser posterior al inicio.'})
        return data

