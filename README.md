# SIG-ZMT

![Logotipo SIG-ZMT](frontend/src/assets/images/logo_sig_zmt_fondo.png)

**Sistema Integrado de Gestión de la Zona Marítimo Terrestre**  
*Gestión clara. Trámites organizados.*

![React](https://img.shields.io/badge/React-Frontend-61DAFB) ![Node.js](https://img.shields.io/badge/Node.js-22-339933) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1) ![Estado](https://img.shields.io/badge/estado-prototipo_académico-187B89)

## Descripción
SIG-ZMT es un prototipo Full Stack para apoyar la gestión administrativa de la Oficina de Zona Marítimo Terrestre de la Municipalidad de Puntarenas, Costa Rica. Centraliza predios, personas, expedientes, trámites, documentos, seguimiento institucional y concesiones; incorpora asistentes de IA y automatizaciones. Desarrollado como proyecto final individual de FWD Costa Rica por Andrés Pérez Leiva, con el profesor Steven Salas Ledezma.

> [!IMPORTANT]
> Este proyecto no es una plataforma oficial municipal. No aprueba concesiones, emite actos jurídicos ni efectúa pagos. Usar exclusivamente datos ficticios o públicos y un correo propio autorizado para pruebas de notificación.

## Despliegue
| Servicio | Enlace |
|---|---|
| Frontend — Vercel | https://sig-zmt-psi.vercel.app/ |
| Backend — Render | https://sig-zmt-backend.onrender.com/ |
| Health check | https://sig-zmt-backend.onrender.com/api/health |
| Estado del sistema | https://sig-zmt-psi.vercel.app/estado |
| PostgreSQL y Storage | Supabase (acceso privado) |

## Funcionalidades
### Implementadas y validadas por el desarrollador hasta v0.9.0
- Autenticación JWT en cookies HttpOnly, Secure en producción, SameSite Strict, CSRF, bcrypt, autorización por rol y permisos.
- Registro público configurable, aceptación explícita de políticas y consentimientos persistentes.
- Predios, personas, vínculos, clasificaciones jurídicas registradas, censos.
- Expedientes, trámites, requisitos, estados e historial; documentos privados, versiones y descargas autorizadas.
- Revisiones técnicas, Concejo Municipal, Planificación Urbana; concesiones, avalúos, contratos, cánones, comprobantes y servicios públicos.
- Portal de solicitantes con autorización explícita por expediente, requisitos, documentos visibles y notificaciones.
- Cuatro agentes Groq especializados más IA-05 (enrutador inteligente), con registro de ejecuciones; el frontend presenta únicamente IA-05 y el backend conserva los agentes especializados como destinos internos; RAG público con filtro de fuentes autorizadas para solicitantes; API de Hacienda y conversor informativo.
- Tres workflows n8n para cambios de estado, vencimientos y reportes semanales; JSON y documentación en el repositorio.
- Interfaz responsiva, SweetAlert2, animaciones de carga y preferencias de accesibilidad.
- Seeders y 28 pruebas de integración iniciales.

### Incremento v0.10.0 — incluido, requiere migración y validación
- Políticas públicas versionadas, perfil propio, aceptación de nuevas versiones, solicitud de baja reautenticada, revisión administrativa y pseudonimización controlada de cuenta de prueba; correo de resolución vía Gmail y cola cifrada con reintentos.
- Ocho pruebas no destructivas adicionales (36 previstas en conjunto); configuración Gmail y ejecución real pendientes de validación.

### Pendientes
- Validar la migración 006 y las nuevas funciones en la instancia Supabase/Vercel/Render; ejecutar pruebas de integración con credenciales propias; revisión final de seguridad, accesibilidad y retención jurídica. Las políticas requieren revisión institucional antes de cualquier uso real. No se afirma cumplimiento legal certificado.

## Arquitectura
```mermaid
flowchart LR
  U[React / Vite] -->|Cookie HttpOnly y CSRF| P[Vite o Vercel proxy /api]
  P --> E[Express / Node.js]
  E --> D[(Supabase PostgreSQL)]
  E --> S[Supabase Storage privado]
  E --> G[Groq]
  E --> H[Hacienda]
  N[n8n] -->|Header Auth| E
  E --> M[Gmail API - sprint 10]
```

## Tecnologías
React, Vite, Tailwind CSS, React Router, Axios, Lucide y SweetAlert2; Node.js 22, Express, Sequelize, PostgreSQL, bcrypt, JWT, Helmet, Multer, Jest, Supertest; Supabase Storage; Groq REST, Hacienda, n8n y Gmail REST (nuevo). Leaflet y Recharts para mapas e indicadores.

## Roles
| Rol | Responsabilidad |
|---|---|
| Administrador | Gestión interna, accesos, agentes, gobernanza |
| Funcionario | Gestión administrativa, documentos y agentes autorizados |
| Jefatura | Consulta, seguimiento, reportes y agentes autorizados |
| Solicitante | Consulta exclusiva de expedientes autorizados, requisitos, documentos visibles, notificaciones, perfil y asistente automático IA-05 limitado a IA-01 y fuentes públicas |

## Agentes IA
| Código | Agente | Entrada y salida |
|---|---|---|
| IA-01 | Consulta normativa RAG | Pregunta → respuesta con evidencia recuperada |
| IA-02 | Revisor documental | Expediente ficticio y texto → observaciones del checklist |
| IA-03 | Redacción | Instrucción → borrador no oficial |
| IA-04 | Analista administrativo | Pregunta e indicadores agregados → análisis |\n| IA-05 | Enrutador inteligente | Consulta → clasificación IA-01..04 y ejecución solo si el usuario tiene permiso |

IA-05 clasifica la intención y deriva a IA-01, IA-02, IA-03 o IA-04; registra su propia ejecución y la del agente destino. El enrutador no ejecuta acciones administrativas ni elude permisos. El rol solicitante solo puede utilizar IA-01 con fuentes marcadas como públicas; no accede a expedientes, documentos privados, historial interno ni sincronización de Drive. Proveedor Groq; modelo configurable `GROQ_MODEL` (por defecto `openai/gpt-oss-20b`). Cada agente reside en `backend/services/agents/` y registra usuario, agente, proveedor, modelo, estado, duración y tokens en `ejecuciones_ia`; no se guardan prompts completos. Las respuestas requieren supervisión humana. Documentación: [Agentes de IA](docs/ia/README.md).

## APIs y automatizaciones
- Hacienda: `https://api.hacienda.go.cr/indicadores/tc/dolar`, consulta del tipo de cambio de referencia; no modifica avalúos.
- Groq: generación REST desde backend, límites y timeout.
- Gmail: envío de resolución de baja, pendiente de configuración y prueba del incremento.

| Workflow | Disparador | Función |
|---|---|---|
| WF-01 | Cada 5 minutos | Avisos por cambios de estado sin duplicados |
| WF-02 | Diario 08:00 | Alertas por vencimientos próximos; purga de cola vencida en v0.10 |
| WF-03 | Lunes 08:00 | Resumen administrativo para jefatura |

Zona horaria America/Costa_Rica; también admiten disparador manual. La lógica de negocio se ejecuta en Express; n8n consume endpoints con `X-Workflow-Key`. [JSON exportados](workflows/) · [Documentación](docs/automatizaciones/README.md).

## Estructura
```text
backend/
  config/ controllers/ middlewares/ models/ routes/
  services/agents/ scripts/ tests/ utils/
  app.js server.js
frontend/
  src/components/ src/pages/ src/routes/ src/context/ src/services/
database/
  migrations/ seeders/ diagrams/
docs/
  ia/ automatizaciones/ seguridad/ gobernanza/
workflows/
  WF-01.json WF-02.json WF-03.json
```

## Instalación local
Requisitos: Node.js 22, npm, Git y proyecto Supabase. Crear base académica independiente para pruebas cuando sea posible. Para una instalación nueva aplicar migraciones `001`–`006` en orden y luego los seeders SQL ordenados. En una base existente que ya tiene `005_governance.sql`, ejecutar únicamente `006_sprint18_ai_public_router.sql`; no repetir migraciones anteriores. Bucket privado `sig-zmt-documentos`, PDF/PNG/JPEG, límite 6 MB. Ver documentación específica.

```bash
cd backend
npm ci
# Crear .env a partir de .env.example y completar valores privados
npm run db:test
npm run dev
```
En otra terminal:
```bash
cd frontend
npm ci
npm run dev
```
Frontend local: http://localhost:5173. Vite usa proxy `/api` al backend local (puerto 3000); Vercel usa rewrites a Render. No colocar claves en frontend ni en variables VITE_.

### Variables de entorno
Usar `backend/.env.example` como referencia. Principales: `DATABASE_URL`, `DB_SSL`, `CLIENT_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `ENABLE_PUBLIC_REGISTRATION`, `SUPABASE_URL`, `SUPABASE_STORAGE_KEY`, `GROQ_API_KEY`, `GROQ_MODEL`, `ENABLE_DEMO_AI`, `N8N_WORKFLOW_KEY`. Para v0.10: `GOV_DEMO_EMAIL`, `GOV_OUTBOX_KEY`, `GMAIL_SENDER`, `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`. Nunca publicar `.env` ni credenciales. En Render configurar valores privados equivalentes; conservar los orígenes autorizados y HTTPS.

## Datos de demostración y pruebas
Con `NODE_ENV=development`, `ALLOW_DEMO_SEED=true` y credenciales de prueba configuradas localmente:
```powershell
cd backend
npm run db:seed
npm run db:seed:demo
npm run db:seed:portal
npm run db:seed:ia
node scripts/checkGroq.js
$env:NODE_ENV = "development"
npm run test:integration
```
Habilitar `RUN_DEMO_INTEGRATION=true` y las tres contraseñas `TEST_*_PASSWORD` en `.env`. Los seeders no deben ejecutarse contra bases reales. La base Supabase compartida con Render refleja los datos de demostración. Las pruebas son principalmente de lectura y autorización, no certifican seguridad integral. Para comprobar frontend ejecutar `npm run build` desde `frontend`.

## Seguridad y privacidad
Cookies HttpOnly, SameSite Strict, HTTPS y Secure en producción; protección CSRF, control por permisos, RLS y bucket privado; uso de consultas parametrizadas, rate limits, auditoría y separación de secretos. Ver [Cookies](docs/seguridad/cookies.md) y [Gobernanza](docs/gobernanza/README.md). La aceptación de políticas se registra por versión. La baja conserva registros administrativos justificados y pseudonimiza la cuenta; no equivale a anonimización total ni sustituye revisión jurídica bajo Ley 8968.

## Flujo de trabajo Git
`main` para despliegue, `develop` para integración, `feature/*` para cambios. Revisar pruebas, compilación y ausencia de secretos antes de abrir PR.

## Autor
Andrés Pérez Leiva — FWD Costa Rica, proyecto final Full Stack. 2026.

## Sprint 18 — Correcciones, UX y agente inteligente
- Administración: normalización de respuestas de API, protección ante `correo`/`permisos` ausentes y prevención de respuestas fuera de orden al cambiar de pestaña. Etiquetas de roles, catálogos y permisos presentadas en español sin modificar códigos internos.
- Mapas: capa base OpenStreetMap visible desde la apertura del módulo, con centro inicial en Puntarenas y atribución al proveedor.
- Exportaciones: CSV seguro frente a fórmulas de hoja de cálculo y ficha PDF imprimible para trámites, expedientes y predios. Se excluyen observaciones internas e historial no necesario de los reportes generados.
- IA: IA-05 enruta consultas a uno de los cuatro agentes existentes, con verificación de permisos, confianza mínima y registros separados de enrutador y agente destino.
- Solicitantes: acceso restringido a IA-01 y únicamente a fuentes con `acceso_publico=true`. La migración agrega `ia.publico`; las fuentes Drive permanecen privadas por defecto y solo se marcan públicas al sincronizar una carpeta previamente revisada y con `DRIVE_PUBLIC_KNOWLEDGE=true` en el backend.
- Interfaz: lectura de privacidad y términos en diálogo accesible durante el registro, icono de accesibilidad tipo persona, logotipo en la barra lateral y limpieza del texto de recuperación no disponible en login.
- La migración `database/migrations/006_sprint18_ai_public_router.sql` debe ejecutarse antes de probar IA-05 o el acceso RAG del solicitante en una base ya existente. Las fuentes Drive permanecen privadas por defecto; si una carpeta fue revisada como exclusivamente pública o ficticia, configure `DRIVE_PUBLIC_KNOWLEDGE=true` antes de sincronizarla. No use esta opción para carpetas mixtas o privadas.


## Sprint 19 — Correcciones finales y cierre

- Interfaz de IA: el usuario interactúa únicamente con IA-05; la selección del agente especializado queda a cargo del enrutador en backend. IA-01 a IA-04 permanecen como servicios internos.
- Acceso a expedientes: la consulta del detalle requiere `expedientes.leer`. La información de personas vinculadas se incorpora únicamente cuando el usuario también tiene `personas.leer`; la falta de ese permiso no bloquea el detalle del expediente.
- Detalles administrativos: normalización defensiva de las colecciones de personas, requisitos, historial y transiciones para evitar errores de renderizado cuando una respuesta no incluye una colección opcional.
- Recuperación de interfaz: las vistas de detalle de expedientes y trámites cuentan con un límite de error de React que muestra una salida recuperable en vez de una pantalla vacía y registra el error técnico en la consola.
- La información de detalle continúa sujeta a los permisos del backend. La pantalla de recuperación no reemplaza ni amplía la autorización del servidor.

### Validación de cierre

Después de aplicar los archivos de este incremento, ejecutar desde `backend`:

```bash
npm run test:integration
npm run test:providers
npm run test:ai
```

Y desde `frontend`:

```bash
npm run build
npm run lint
```

La validación en el entorno desplegado debe incluir abrir un expediente y un trámite con cada rol autorizado, comprobar la pestaña de documentos y verificar que los usuarios sin `personas.leer` puedan consultar los datos generales del expediente sin recibir la lista de personas vinculadas. Mantener datos ficticios o públicos y no incluir credenciales en el repositorio.
