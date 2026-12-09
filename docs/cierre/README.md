# Cierre técnico SIG-ZMT — incremento 14

## API
- Swagger UI: `/api/docs/` (abrir desde el origen del frontend para reutilizar la cookie del navegador).
- OpenAPI: `/api/openapi.json`.
- GET habilitado para pruebas; mutaciones documentadas pero deshabilitadas en Swagger UI para evitar cambios accidentales. Usar React para las pruebas de escritura. La cookie HttpOnly no se pega en Authorize.
- Inventario estático de 114 operaciones; revisar al modificar rutas. Algunos cuerpos y las respuestas son esquemas genéricos, no contratos exhaustivos. Los permisos efectivos y validaciones están en Express.

## Base de datos
El DBML incorpora la tabla de la migración 005. No ejecutar migraciones nuevamente. Exportar el diccionario actualizado ejecutando `database/dictionary/diccionario.sql` en Supabase SQL Editor y descargar CSV. Importar DBML en dbdiagram.io y regenerar imagen. Comparar el número de tablas con la consulta de control:
```sql
SELECT count(*) FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE';
```

## Pruebas
Ejecutar el conjunto de integración con NODE_ENV=development y RUN_DEMO_INTEGRATION=true, cuentas demo y contraseñas existentes. Las nuevas pruebas no modifican registros de negocio ni envían correos; los logins pueden actualizar último acceso. No desactivar CSRF para Swagger.

## Pendientes de aceptación
- Confirmar PDF de reportes, privacidad de documentos, permisos de los cuatro roles, expiración y reutilización del enlace de recuperación, baja de cuenta y notificación real.
- Validar ejecución de los tres workflows con n8n encendido y verificar registros en PostgreSQL.
- Validar RAG con fuente pública/ficticia de Drive, citas y preguntas sin evidencia.
- Auditar dependencias (backend y frontend), revisar variables privadas, backups, límites de APIs y accesibilidad. No usar datos reales.
- El prototipo mantiene recuperación y baja limitadas a correo de prueba, revisión IA basada en checklist y texto, planes descriptivos y exportación PDF por impresión. No equivale a cumplimiento legal institucional.
