# Sprint 11 — Indicadores, mapas y reportes

## Instalación
No hay nuevas dependencias ni migraciones. En backend ejecutar `npm pkg set "scripts.db:seed:indicadores=node scripts/seedInsightsDemo.js"` y `npm pkg set "scripts.test:integration=jest --runInBand tests/integration.test.js tests/portal.test.js tests/governance.test.js tests/insights.test.js"`. El seeder requiere NODE_ENV=development y ALLOW_DEMO_SEED=true; añade coordenadas ficticias únicamente a predios DEMO-S6 sin coordenadas y registra planes ficticios. No representa cartografía legal. Local y producción comparten la base académica.

## Seguridad
Las consultas son parametrizadas. Dashboard solicitante limitado a expedientes autorizados y movimientos publicados. Mapas y reportes internos requieren permisos existentes. Crear planes y versiones exige administrador y catalogos.gestionar. Exportar CSV requiere reportes.exportar. CSV escapa fórmulas. Cookie y CSRF existentes. La capa OSM es opcional, solicita teselas externas desde el navegador y no envía los registros de predios como parámetros. No habilitar mapas externos con datos sensibles sin revisar privacidad y política de teselas. Atribución visible. El mapa no clasifica legalmente terrenos. No se incorporan polígonos ni archivos de versiones de planes en este incremento.

## Reportes
Filtros por fecha de ingreso y distrito; agrupación por estado actual. Los requisitos se cuentan por trámite y los expedientes por estado (un expediente puede aparecer en varios estados). CSV descargable; PDF mediante diálogo de impresión del navegador, elegir Guardar como PDF. No se ofrece un endpoint PDF. Los datos proceden de la BD y no se inventan si falla la consulta.

## Pruebas
10 pruebas nuevas de lectura, exportación y permisos. No crean ni eliminan registros. La escritura de planes requiere prueba visual manual. Límite de 1000 marcadores y 200 planes. No se han ejecutado contra Supabase desde el entorno de preparación.
