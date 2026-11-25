from django.core.exceptions import ValidationError
from django.db import connection, transaction
from usuarios.models.people_models import FichaDeSalud
from usuarios.utils.encryption import encrypt_value, decrypt_value

ID_PRUEBA = b"TEST-0001"

# 0) ¿Fernet puede cifrar una cadena vacía?
print("0) cifrar '' ->", encrypt_value("")[:20], "| descifrado:", repr(decrypt_value(encrypt_value(""))))

try:
    with transaction.atomic():
        ficha = FichaDeSalud(
            id_ficha=ID_PRUEBA,
            posee_obra_social="Sí",
            obra_social="Obra Social de Prueba",
            nro_afiliado="000000",
            asma_broncoespasmos="No",
            celiaquia="No",
            problemas_cardiacos="No",
            diabetes="No",
            presion_arterial_elevada="No",
            convulsiones="No",
            alteraciones_sanguineas="No",
            quemaduras_moderadas_o_severas="No",
            falta_funcionamiento_organo="No",
            enfermedad_oncohematologica="No",
            inmunodeficiencias="No",
            fracturas_luxaciones_lesiones="No",
            problemas_huesos_articulaciones="No",
            traumatismo_craneo="No",
            problemas_de_piel="No",
            otros="Ninguno",
        )
        ficha.save(force_insert=True)
        print("1) guardó OK")

        with connection.cursor() as c:
            c.execute(
                'SELECT "Obra_Social" FROM public.ficha_de_salud WHERE "Id_Ficha" = %s',
                [ID_PRUEBA],
            )
            crudo = bytes(c.fetchone()[0])
        print("2) en la base:", crudo[:25], "(debe empezar con gAAAA)")

        leida = FichaDeSalud.objects.get(pk=ID_PRUEBA)
        print("3) leído por Django:", leida.obra_social)

        leida.otros = ""
        try:
            leida.save()
            print("4) ERROR: aceptó un vacío")
        except ValidationError as e:
            print("4) OK, rechazó el vacío:", e)

        transaction.set_rollback(True)  # revierte todo, no queda nada en la base
except Exception as e:
    print("FALLÓ:", type(e).__name__, e)