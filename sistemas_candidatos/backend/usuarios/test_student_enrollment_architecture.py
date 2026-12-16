from datetime import date

from django.apps import apps
from django.core.exceptions import ValidationError
from django.test import SimpleTestCase

from usuarios.models import AlumnoCB, AlumnoCS, Asistencia, AsistenciaDiaria, Estudiante, Matricula, Nota


class StudentEnrollmentArchitectureTests(SimpleTestCase):
    def test_legacy_alumno_model_is_not_registered(self):
        with self.assertRaises(LookupError):
            apps.get_model('usuarios', 'Alumno')

    def test_student_profiles_share_persona_identity(self):
        for profile in (AlumnoCB, AlumnoCS):
            with self.subTest(profile=profile.__name__):
                self.assertEqual(profile._meta.get_field('persona').remote_field.model.__name__, 'Persona')

        self.assertEqual(Estudiante._meta.get_field('persona').remote_field.model.__name__, 'Persona')

    def test_academic_records_reference_enrollment(self):
        for model in (Nota, Asistencia, AsistenciaDiaria):
            with self.subTest(model=model.__name__):
                self.assertIs(model._meta.get_field('matricula').remote_field.model, Matricula)
                self.assertNotIn('estudiante', {field.name for field in model._meta.concrete_fields})

    def test_enrollment_rejects_end_date_before_start_date(self):
        enrollment = Matricula(fecha_inicio=date(2025, 3, 1), fecha_fin=date(2025, 2, 28))

        with self.assertRaises(ValidationError):
            enrollment.clean()
