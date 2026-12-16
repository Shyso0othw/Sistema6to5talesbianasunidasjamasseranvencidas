# Refactor de estudiantes: estado y pendientes

## Aplicado en `combinada-coni-backend`

- Se retiró el modelo runtime `Alumno`; se conservaron las migraciones históricas.
- `Persona` queda como identidad, `Estudiante` como entidad común de CB/CS y `Matricula` como vínculo académico con curso y año lectivo.
- `Nota`, `Asistencia` y `AsistenciaDiaria` pasan a referenciar una matrícula.
- Se adaptaron permisos, consultas, serializers, vistas y datos complementarios del login.
- La creación de un perfil CB/CS asegura su `Estudiante`; la migración intenta vincular perfiles externos ya existentes cuando sus tablas están disponibles.
- Se agregó gestión de matrículas en Django Admin y pruebas focalizadas de la arquitectura.
- Se ajustaron las migraciones para retirar las relaciones con `Alumno` y reflejar las tablas externas de perfiles.

## Pendientes antes de considerar integrada la refactorización

1. **Actualizar los fixtures de prueba y de desarrollo.** `test_hardening.py` todavía importa `Alumno`; `test_websockets.py` importa ese módulo como fixture; y `seed_test_data.py` también importa y crea el modelo retirado. Adaptarlos a `Persona`, `Estudiante` y `Matricula`, sin introducir un alias runtime para `Alumno`.
2. **Preparar una base de pruebas que represente el esquema externo.** `Persona`, `AlumnoCB`, `AlumnoCS` y `Familia` usan `managed = False`; la SQLite de pruebas no crea esas tablas. Los tests de integración deben crearlas o usar una base temporal con el esquema acordado. La última ejecución de la suite completa falló por esos imports obsoletos y por la ausencia de `alumnos_cb`.
3. **Definir y probar el ciclo de matrícula.** No se genera una matrícula automáticamente desde `AlumnoCB/AlumnoCS`: `id_cursos` es un identificador externo y todavía no hay una conversión verificada a `Curso`. Acordar esa correspondencia y después adaptar la creación/edición y los contratos API/frontend para usar el ID de matrícula.
4. **Sincronizar perfiles de personal y sus consumidores.** Verificar que los modelos externos de Docente/Preceptor y las relaciones de cursos/materias coincidan con lo que consultan permisos y vistas académicas; los chequeos estáticos de Django no validan todos esos atributos dinámicos.
5. **Validar la integración en el entorno previsto.** El preview local se ejecutó con el `frontendd/dist` y una SQLite aislada; no había `.env` ni PostgreSQL local. Probar contra una base temporal PostgreSQL con las tablas externas provisionadas antes de usarlo con datos reales.

## Precaución de despliegue

La migración `0043` implementa la decisión `fresh_only`: elimina el modelo/tabla `Alumno` y descarta las filas existentes de `Nota`, `Asistencia` y `AsistenciaDiaria`, ya que no se convierten automáticamente a matrículas. Es irreversible respecto de esos datos. No se aplicó a ninguna base real; revisar el destino y autorizar explícitamente su aplicación antes de desplegarla.
