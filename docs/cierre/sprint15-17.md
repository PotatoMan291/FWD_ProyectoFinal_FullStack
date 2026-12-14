# SIG-ZMT | Cierre funcional, integraciones y UX (15–17)

Base: main(4), commit 4e48293bc4c5cb7168448da7d6cb0fae7559c788. Parche incremental; no cambia migraciones ni dependencias. Conservar .env y los archivos de bloqueo actuales. No usar datos municipales reales.

## Cambios y evidencia

| RF | Cambio | Validación sugerida |
|---|---|---|
| 15, 29, 30 | Editar responsable, plazo y observaciones; auditoría de identificador de responsable, plazo y bandera de cambio de observaciones | Abrir un trámite demo > Seguimiento; guardar; consultar Bitácora. No exponer texto interno en auditoría. |
| 25 | Publicar explícitamente un movimiento de estado; WF-01 lo detecta para solicitantes autorizados | Cambiar estado permitido con casilla; ejecutar WF-01; consultar historial visible y avisos. El estado actual es consultable con autorización, la casilla controla historial/aviso. |
| 22 | PDF por versión de plan, bucket privado existente y storage_path | Adjuntar PDF ficticio de hasta 5 MB; descargar como jefatura; nueva versión para reemplazos. |
| 28 | CSV con cinco distribuciones adicionales, además del reporte anterior | Aplicar filtros, descargar CSV y cotejar las seis secciones. El PDF sigue siendo impresión del navegador. |
| 32 | IA-02 recibe versión PDF opcional de expediente DEMO-S6 | Subir un PDF con texto seleccionable sin datos personales; seleccionar versión, confirmar envío y ejecutar. Máximo 5 MB, primeras 20 páginas, 18.000 caracteres; sin OCR, antivirus ni garantía de extracción completa. |
| 34 | IA-04 agrega análisis de expediente demo seleccionado, o de todos los demo | Ejecutar ambos modos y contrastar conteos. |
| 37–40 | Aviso Gmail genérico opcional tras generación de notificaciones internas | Habilitar flag y configurar destinatario autorizado real de la notificación. Máximo un envío por ejecución, solo notificaciones recién generadas; no cola de reintentos ni recuperación retroactiva. |
| 46 | Configurar y quitar requisitos/transiciones en tipos sin trámites | Crear tipo ficticio; configurar requisito y transición. Los tipos ya utilizados se protegen. |
| 30 | Auditoría muestra valores anteriores/posteriores únicamente para campos permitidos y tipados | Abrir Bitácora, expandir registro de cambio; comprobar ausencia de correos, contraseñas y texto libre. |
| RNF UX | Sidebar agrupado, fijo y ocultable en escritorio, drawer móvil, accesos rápidos, detalle con secciones, tarjetas móviles, selector de IA, historial plegable, progreso documental y CSS adaptativo | Probar cuatro roles en 320, 390, 768, 1024 y 1440 px, teclado y temas. |

Hacienda pasa de IA a Concesiones > Avalúos. Sigue siendo informativa, no fija valores oficiales ni modifica registros. Ruta antigua conservada como compatibilidad (deprecated en Swagger). Rutas temporales /api/auth/test/admin y /api/auth/test/predios retiradas; las pruebas existentes no las usaban.

## Gmail de workflows (opcional, apagado por defecto)

`ENABLE_WORKFLOW_EMAIL=true` en backend y Render. Conservá las credenciales Gmail y GOV_DEMO_EMAIL. La cuenta elegible debe ser destinataria efectiva de una notificación nueva y tener el mismo correo autorizado. WF-01 permite probar con un solicitante de prueba activo y autorizado en expediente demo; WF-02 necesita responsable interno con ese correo; WF-03 una jefatura con ese correo. No se deben alterar las cuentas protegidas ni cambiar roles directamente en SQL para forzar un envío. Un único correo autorizado no permite demostrar simultáneamente los tres roles. Se puede probar cada escenario con una cuenta de prueba independiente autorizada, o mantener el workflow en notificaciones internas.

El mensaje no incluye código de trámite, estado ni datos personales. El registro se reclama antes de llamar a Gmail. `enviado` significa que Gmail aceptó la solicitud, no que llegó al buzón. `incierto` indica fallo o resultado no confirmado; no se reintenta automáticamente para reducir duplicados. `en_proceso` puede quedar si se interrumpe el proceso; revisión manual. El resultado de n8n incluye `correo` y su resumen; éxito del workflow significa generación interna exitosa, no entrega de todos los correos. Si no se crean notificaciones nuevas no se envía correo. No es necesario reimportar los JSON.

```sql
SELECT n.clave_evento, e.canal, e.estado, e.fecha_envio
FROM envios_notificacion e JOIN notificaciones n ON n.id=e.notificacion_id
WHERE e.canal='gmail_demo' ORDER BY e.id DESC;
```

## Respaldo y restauración

Antes de despliegue, usar las herramientas de backup de Supabase según el plan contratado o pg_dump con un cliente compatible y la conexión directa/session pooler. No poner credenciales en comandos compartidos, README ni Git. Respaldo lógico del esquema public, incluyendo datos de demo y tablas: desde PowerShell local, con PostgreSQL client instalado, cargar la cadena de conexión en una variable temporal privada y usar TLS con certificado de confianza según configuración. Ejemplo `pg_dump --format=custom --schema=public --no-owner --no-acl --file=sig-zmt-demo.dump "$env:BACKUP_DATABASE_URL"`. Eliminar la variable después y guardar el archivo cifrado fuera del repositorio. `pg_restore --list sig-zmt-demo.dump` verifica el inventario, no la restauración. Restaurar únicamente en una base de prueba separada, con extensiones requeridas (vector), revisar esquema y permisos (el dump sin ACL requiere restaurar las restricciones explícitamente), validar conteos y acceso antes de cualquier puesta en servicio. No usar --clean en producción.

El backup de base de datos no incluye los objetos de Storage. Exportar por separado los archivos del bucket privado sig-zmt-documentos, conservando sus rutas relativas (expedientes y planes), por ejemplo mediante Supabase Storage API con credencial privada en un entorno controlado. Cifrar y restringir acceso al respaldo, registrar fecha e inventario de objetos, comparar checksums de documentos y verificar descargas en una instancia de prueba. Restaurar los objetos en bucket privado con los mismos nombres. No publicar ni subir el respaldo a GitHub. No guardar copias ilimitadas; establecer retención y revisión conforme al responsable institucional. Referencia: https://supabase.com/docs/guides/platform/backups .

Separar desarrollo y producción: crear otro proyecto Supabase, aplicar migraciones 001–005 y seeders en el nuevo entorno, crear bucket privado, configurar un .env local distinto (incluida clave de cola), verificar conectividad. No cambiar Render hasta decidir el entorno que se demostrará. Actualmente la base de datos compartida sigue siendo una limitación.

## Pruebas

`npm run test:providers` desde backend: seis pruebas simuladas sin DB ni red. `npm run test:integration` (NODE_ENV=development, RUN_DEMO_INTEGRATION=true y contraseñas TEST_*): 70 pruebas definidas, incluyendo diez nuevas no destructivas. `npm run build` en frontend. `npm audit` en ambos, sin --force. Pruebas visuales y reales pendientes en el entorno del autor.

## Limitaciones y trabajo de entrega

- Recuperación y baja mantienen GOV_DEMO_EMAIL; no habilitar correo arbitrario. La eliminación sigue siendo pseudonimización de cuenta, no supresión general; revisar retención con responsable institucional.
- Matriz de permisos fija, estados protegidos, no se modifica configuración histórica. No todos los cambios tienen snapshots históricos. PDF sin OCR, no se certifica conformidad legal ni sanitaria ni se considera malware escaneado.
- Notificaciones Gmail de workflows opcionales y acotadas. Los workflows internos no dependen de que Gmail funcione.
- No se ha probado restauración, rendimiento, navegación real ni accesibilidad WCAG. No se ha realizado una auditoría formal de seguridad. Swagger conserva esquemas genéricos en rutas antiguas; nuevas rutas con cuerpos documentados.
- El siguiente cierre incluye README definitivo, revisión de 47 RF, 25 RNF, pruebas de rendimiento, accesibilidad y dispositivos reales, evidencia de producción y ensayo. Renovar OAuth Gmail/Drive antes del martes 15/12 y verificar n8n local.
