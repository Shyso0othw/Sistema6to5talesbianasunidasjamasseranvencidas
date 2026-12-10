from rest_framework import serializers
from django.db.models import Q, Sum, F

from django.contrib.auth import authenticate
from django.utils import timezone
from usuarios.models import *


def update_persona_relationship(instance, validated_data):

    persona_data = validated_data.pop('persona', None)

    for attr, value in validated_data.items():
        setattr(instance, attr, value)

    instance.save()

    if persona_data:

        for attr, value in persona_data.items():
            setattr(instance.persona, attr, value)

        instance.persona.save()

    return instance


class PersonaSerializer(serializers.ModelSerializer):

    class Meta:
        model = Persona
        fields = '__all__'

    def validate_cuil(self, value):

        if not value:
            return value

        qs = Persona.objects.filter(cuil=value)

        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)

        if qs.exists():
            raise serializers.ValidationError(
                "Ya existe una persona con este CUIL."
            )

        return value


class FamiliaSimpleSerializer(serializers.ModelSerializer):

    class Meta:
        model = Familia
        fields = '__all__'


class AlumnoCBSerializer(serializers.ModelSerializer):

    persona = PersonaSerializer(read_only=True)

    class Meta:
        model = AlumnoCB
        fields = '__all__'

    def update(self, instance, validated_data):
        return update_persona_relationship(
            instance,
            validated_data
        )

class AlumnoCSSerializer(serializers.ModelSerializer):

    persona = PersonaSerializer(read_only=True)

    class Meta:
        model = AlumnoCS
        fields = '__all__'



    def to_representation(self, instance):
        from usuarios.access import HEALTH_FIELDS, can_read_health
        data = super().to_representation(instance)
        request = self.context.get('request')
        if not request or not can_read_health(request.user, instance):
            for field in HEALTH_FIELDS:
                data.pop(field, None)
        return data

    def validate_grupo(self, value):
        if value not in ('A', 'B', ''):
            raise serializers.ValidationError('Grupo debe ser A o B.')
        return value

    def validate(self, data):
        from usuarios.access import HEALTH_FIELDS, administrative
        request = self.context.get('request')
        if HEALTH_FIELDS.intersection(data) and (not request or not administrative(request.user)):
            raise serializers.ValidationError('No tiene permiso para modificar información sanitaria.')
        return data

    def validate_telefonos_tutores(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError('Debe ser una lista de teléfonos.')
        for phone in value:
            if not isinstance(phone, dict) or not isinstance(phone.get('numero'), str) or len(phone['numero']) > 53:
                raise serializers.ValidationError('Cada teléfono debe contener un número de hasta 53 caracteres.')
        return value

    
    def update(self, instance, validated_data):
        return update_persona_relationship(
            instance,
            validated_data
        )

class CrearUsuarioAlumnoSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(min_length=8)
    alumno_id = serializers.CharField()

    def validate_username(self, value):

        if Usuario.objects.filter(
            username=value
        ).exists():

            raise serializers.ValidationError(
                'El nombre de usuario ya existe'
            )

        return value

    def validate_alumno_id(self, value):

        existe = (
            AlumnoCB.objects.filter(
                id_alumno_cb=value
            ).exists()
            or
            AlumnoCS.objects.filter(
                id_alumno_cs=value
            ).exists()
        )

        if not existe:
            raise serializers.ValidationError(
                'El alumno no existe'
            )

        return value

    def validate_password(self, value):

        from django.contrib.auth.password_validation import validate_password
        from django.core.exceptions import ValidationError

        try:
            validate_password(value)

        except ValidationError as exc:
            raise serializers.ValidationError(
                exc.messages
            )

        return value

    def save(self):

        data = self.validated_data

        alumno = (
            AlumnoCB.objects.filter(
                id_alumno_cb=data['alumno_id']
            ).first()
        )

        if alumno is None:

            alumno = (
                AlumnoCS.objects.filter(
                    id_alumno_cs=data['alumno_id']
                ).first()
            )

        usuario = Usuario.objects.create(
            username=data['username'],
            rol='estudiante'
        )

        alumno.id_usuario = usuario.id_usuario

        alumno.save(
            update_fields=['id_usuario']
        )

        return alumno
class DocenteSerializer(serializers.ModelSerializer):

    persona = PersonaSerializer(read_only=True)

    class Meta:
        model = Docente
        fields = '__all__'

    def update(self, instance, validated_data):
        return update_persona_relationship(
            instance,
            validated_data
        )

class PreceptorSerializer(serializers.ModelSerializer):

    persona = PersonaSerializer(read_only=True)

    class Meta:
        model = Preceptor
        fields = '__all__'

    def update(self, instance, validated_data):
        return update_persona_relationship(
            instance,
            validated_data
        )


class FamiliaSerializer(serializers.ModelSerializer):

    persona = PersonaSerializer(read_only=True)

    class Meta:
        model = Familia
        fields = '__all__'

    def validate_alumno_ids(self, value):

        from usuarios.access import visible_students

        visibles = visible_students(
            self.context['request'].user
        )

        visibles_ids = set(
            visibles.values_list(
                'pk',
                flat=True
            )
        )

        if set(value) - visibles_ids:
            raise serializers.ValidationError(
                'Alumno inexistente o no autorizado.'
            )

        return value

    def update(self, instance, validated_data):
        return update_persona_relationship(
            instance,
            validated_data
        )



class CrearUsuarioFamiliaSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(min_length=8)
    familia_id = serializers.CharField()

    def validate_username(self, value):

        if Usuario.objects.filter(
            username=value
        ).exists():

            raise serializers.ValidationError(
                'El nombre de usuario ya existe'
            )

        return value

    def validate_familia_id(self, value):

        if not Familia.objects.filter(
            id_familia=value
        ).exists():

            raise serializers.ValidationError(
                'La familia no existe'
            )

        return value

    def validate_password(self, value):

        from django.contrib.auth.password_validation import validate_password
        from django.core.exceptions import ValidationError

        try:
            validate_password(value)

        except ValidationError as exc:
            raise serializers.ValidationError(
                exc.messages
            )

        return value

    def save(self):

        data = self.validated_data

        familia = Familia.objects.get(
            id_familia=data['familia_id']
        )

        usuario = Usuario.objects.create(
            username=data['username'],
            rol='familia'
        )

        familia.id_usuario = usuario.id_usuario

        familia.save(
            update_fields=['id_usuario']
        )

        return familia

class CrearUsuarioDocenteSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(min_length=8)
    docente_id = serializers.CharField()

    def validate_docente_id(self, value):

        if not Docente.objects.filter(
            id_profesor=value
        ).exists():

            raise serializers.ValidationError(
                'El docente no existe'
            )

        return value

    def validate_username(self, value):

        if Usuario.objects.filter(
            username=value
        ).exists():

            raise serializers.ValidationError(
                'El nombre de usuario ya existe'
            )

        return value

    def validate_password(self, value):

        from django.contrib.auth.password_validation import validate_password
        from django.core.exceptions import ValidationError

        try:
            validate_password(value)

        except ValidationError as exc:
            raise serializers.ValidationError(exc.messages)

        return value

    def save(self):

        data = self.validated_data

        docente = Docente.objects.get(
            id_profesor=data['docente_id']
        )

        usuario = Usuario.objects.create(
            username=data['username'],
            rol='profesor'
        )

        docente.id_usuario = usuario.id_usuario

        docente.save(
            update_fields=['id_usuario']
        )

        return docente

class CrearUsuarioPreceptorSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(min_length=8)
    preceptor_id = serializers.CharField()

    def validate_preceptor_id(self, value):

        if not Preceptor.objects.filter(
            id_preceptor=value
        ).exists():

            raise serializers.ValidationError(
                'El preceptor no existe'
            )

        return value

    def validate_username(self, value):

        if Usuario.objects.filter(
            username=value
        ).exists():

            raise serializers.ValidationError(
                'El nombre de usuario ya existe'
            )

        return value

    def validate_password(self, value):

        from django.contrib.auth.password_validation import validate_password
        from django.core.exceptions import ValidationError

        try:
            validate_password(value)

        except ValidationError as exc:
            raise serializers.ValidationError(exc.messages)

        return value

    def save(self):

        data = self.validated_data

        preceptor = Preceptor.objects.get(
            id_preceptor=data['preceptor_id']
        )

        usuario = Usuario.objects.create(
            username=data['username'],
            rol='preceptor'
        )

        preceptor.id_usuario = usuario.id_usuario

        preceptor.save(
            update_fields=['id_usuario']
        )

        return preceptor
