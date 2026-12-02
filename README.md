# SIG-ZMT

![Logotipo SIG-ZMT](frontend/src/assets/images/logo_sig_zmt_fondo.png)

### Sistema Integrado de Gestión de la Zona Marítimo Terrestre

> Gestión clara. Trámites organizados.

![Version](https://img.shields.io/badge/version-0.2.0-187B89)
![Status](https://img.shields.io/badge/status-en_desarrollo-D8B67A)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1)

---

## Descripción del proyecto

SIG-ZMT es una plataforma web Full Stack diseñada para facilitar la gestión administrativa de predios, personas, censos, expedientes y trámites de la Oficina de Zona Marítimo Terrestre de la Municipalidad de Puntarenas, Costa Rica.

La plataforma busca centralizar la información administrativa, mejorar la trazabilidad de los procedimientos y facilitar la consulta de información mediante herramientas digitales, agentes de inteligencia artificial y automatizaciones.

El proyecto se desarrolla como parte del programa de Desarrollo Web Full Stack de FWD Costa Rica.

## Despliegue

| Servicio | Enlace |
|---|---|
| Frontend | [SIG-ZMT — Vercel](https://sig-zmt-psi.vercel.app/) |
| Backend | [API REST — Render](https://sig-zmt-backend.onrender.com/) |
| Estado de la API | [Health Check](https://sig-zmt-backend.onrender.com/api/health) |
| Estado del sistema | [Infraestructura](https://sig-zmt-psi.vercel.app/estado) |
| Base de datos | PostgreSQL — Supabase |

**Nota:** el sistema se encuentra en desarrollo y constituye un entorno de demostración académica.

## Objetivo general

Desarrollar una plataforma web Full Stack para la gestión administrativa de predios, expedientes y trámites de la Oficina de Zona Marítimo Terrestre de la Municipalidad de Puntarenas, mediante la centralización de información, integración de agentes de inteligencia artificial y automatización de procesos.

## Funcionalidades

### Implementadas

- [x] Infraestructura cliente-servidor.
- [x] Despliegue en Vercel, Render y Supabase.
- [x] Base de datos relacional con 51 tablas.
- [x] Migraciones SQL y seeders.
- [x] Autenticación mediante JWT y bcrypt.
- [x] Inicio y cierre de sesión.
- [x] Roles y permisos.
- [x] Registro de solicitantes en entorno de desarrollo.
- [x] Consentimiento de políticas de demostración durante el registro.
- [x] Rutas protegidas.
- [x] Dashboards iniciales diferenciados por rol.
- [x] Identidad visual y diseño responsivo.

### En desarrollo

- [ ] Gestión de predios.
- [ ] Gestión de personas.
- [ ] Clasificación jurídica registrada.
- [ ] Registros censales.
- [ ] Expedientes digitales.
- [ ] Gestión documental.
- [ ] Trámites y requisitos.
- [ ] Seguimiento institucional.
- [ ] Concesiones, avalúos, contratos y cánones.
- [ ] Mapas y planes reguladores.
- [ ] Portal de solicitantes.
- [ ] Notificaciones y reportes.
- [ ] Cuatro agentes de inteligencia artificial.
- [ ] Tres workflows de n8n.
- [ ] Recuperación de contraseña.
- [ ] Gobernanza de datos y auditoría.
- [ ] Documentación Swagger.
- [ ] Pruebas automatizadas.

## Roles de usuario

| Rol | Responsabilidad |
|---|---|
| Administrador | Gestión de usuarios, roles, permisos y configuración general. |
| Funcionario ZMT | Gestión administrativa de predios, personas, censos, expedientes y trámites. |
| Jefatura | Supervisión, consulta de indicadores y reportes administrativos. |
| Solicitante | Consulta de expedientes propios o expresamente autorizados. |

## Tecnologías utilizadas

| Área | Tecnología |
|---|---|
| Frontend | React, Vite, HTML5, CSS3 y JavaScript |
| Estilos | Tailwind CSS |
| Navegación | React Router |
| Iconografía | Lucide React |
| Backend | Node.js y Express |
| Base de datos | PostgreSQL |
| ORM | Sequelize |
| Autenticación | JWT y bcrypt |
| Validaciones | Express Validator |
| Seguridad | Helmet, CORS y Express Rate Limit |
| Diseño | Figma |
| Control de versiones | Git y GitHub |
| Pruebas manuales | Postman |
| Despliegue | Vercel, Render y Supabase |

### Integraciones previstas

Google Gemini API, Google Drive, Gmail API, pgvector, Supabase Storage, Leaflet, OpenStreetMap, Recharts, n8n, Swagger, Jest y Supertest.

## Arquitectura del sistema

El proyecto utiliza una arquitectura cliente-servidor organizada como monorepositorio.

- React proporciona la interfaz de usuario.
- Express administra los endpoints de la API REST y la lógica de negocio.
- Sequelize proporciona la comunicación con PostgreSQL.
- PostgreSQL almacena la información estructurada.
- Supabase Storage se utilizará para el almacenamiento privado de documentos.

## Estructura del repositorio

    FWD_ProyectoFinal_SIG-ZMT/
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── assets/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── hooks/
    │   │   ├── pages/
    │   │   ├── routes/
    │   │   ├── services/
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │   └── package.json
    ├── backend/
    │   ├── certs/
    │   ├── config/
    │   ├── controllers/
    │   ├── middlewares/
    │   ├── models/
    │   ├── routes/
    │   ├── scripts/
    │   ├── services/
    │   ├── utils/
    │   ├── app.js
    │   └── server.js
    ├── database/
    │   ├── diagrams/
    │   ├── dictionary/
    │   ├── migrations/
    │   └── seeders/
    ├── docs/
    ├── workflows/
    └── README.md

## Base de datos

La estructura relacional está organizada en ocho grupos funcionales:

1. Seguridad y autenticación.
2. Registro territorial.
3. Expedientes y documentos.
4. Tramitología administrativa.
5. Concesiones.
6. Servicios complementarios.
7. Inteligencia artificial y automatización.
8. Gobernanza de datos.

El diagrama entidad-relación, las migraciones SQL y el diccionario de datos se encuentran en el directorio `database/`.

## Instalación local

### Requisitos

- Node.js 22.
- npm.
- Git.
- PostgreSQL o acceso autorizado a un proyecto Supabase.

### Clonar el repositorio

    git clone URL_DEL_REPOSITORIO
    cd FWD_ProyectoFinal_SIG-ZMT

### Backend

    cd backend
    npm ci

Crear un archivo `.env` utilizando `.env.example` como referencia y configurar las credenciales correspondientes.

    npm run dev

Servidor local: http://localhost:3000

### Frontend

Desde la raíz del repositorio:

    cd frontend
    npm ci

Crear un archivo `.env` con la siguiente variable:

    VITE_API_URL=http://localhost:3000/api

Ejecutar:

    npm run dev

Aplicación local: http://localhost:5173

### Base de datos

Ejecutar las migraciones SQL de `database/migrations/` en orden ascendente sobre una base de datos de desarrollo vacía y posteriormente ejecutar los seeders de catálogos correspondientes.

Para crear las cuentas ficticias de demostración, configurar las variables de entorno requeridas y ejecutar desde el backend:

    npm run db:seed

Para comprobar los modelos y asociaciones:

    npm run db:test

No ejecutar seeders sobre una base de datos institucional real.

## Variables de entorno

### Backend

| Variable | Descripción |
|---|---|
| PORT | Puerto del servidor local. |
| NODE_ENV | Entorno de ejecución. |
| DATABASE_URL | Cadena de conexión PostgreSQL. |
| DB_SSL | Configuración de conexión SSL. |
| CLIENT_URL | Orígenes autorizados mediante CORS. |
| JWT_SECRET | Secreto privado para la firma de tokens. |
| JWT_EXPIRES_IN | Tiempo de expiración de los tokens. |
| ENABLE_PUBLIC_REGISTRATION | Habilitación del registro público. |
| SEED_DEMO_PASSWORD | Contraseña temporal para el seeder de demostración. |

### Frontend

| Variable | Descripción |
|---|---|
| VITE_API_URL | Dirección de la API REST. |

Las credenciales privadas no deben incorporarse al repositorio.

## Endpoints disponibles

| Método | Endpoint | Autenticación |
|---|---|---|
| GET | / | No |
| GET | /api/ping | No |
| GET | /api/health | No |
| POST | /api/auth/login | No |
| GET | /api/auth/me | Sí |
| POST | /api/auth/logout | Sí |
| GET | /api/auth/policies | No |
| POST | /api/auth/register | Registro habilitado |

## Agentes de inteligencia artificial previstos

| Código | Agente |
|---|---|
| IA-01 | Asistente de consulta normativa mediante RAG. |
| IA-02 | Asistente de revisión documental. |
| IA-03 | Asistente de redacción administrativa. |
| IA-04 | Analista de expedientes e indicadores. |

Los resultados de inteligencia artificial tendrán un carácter informativo y estarán sujetos a revisión humana.

## Automatizaciones previstas

| Código | Workflow |
|---|---|
| WF-01 | Notificaciones por cambios de estado. |
| WF-02 | Alertas de vencimientos administrativos. |
| WF-03 | Generación periódica de reportes. |

## Identidad visual

La identidad de SIG-ZMT combina elementos administrativos y costeros con un diseño moderno, institucional y accesible.

| Color | HEX |
|---|---|
| Azul petróleo | #103B49 |
| Turquesa | #187B89 |
| Verde costero | #16816B |
| Arena | #D8B67A |
| Fondo | #F4F7F8 |
| Blanco | #FFFFFF |

Tipografías: Montserrat e Inter.

El diseño se desarrolla siguiendo los mockups de Figma y el libro de marca del proyecto.

## Metodología y control de versiones

Se utiliza una metodología ágil basada en Scrum, adaptada a la modalidad individual del proyecto.

- `main`: versión estable desplegada.
- `develop`: integración de funcionalidades.
- `feature/*`: desarrollo de funcionalidades.
- `fix/*`: corrección de errores.

Los cambios se integran mediante pull requests. Vercel y Render realizan despliegues automáticos desde la rama principal según su configuración.

## Seguridad y limitaciones

SIG-ZMT es un proyecto académico de apoyo a la tramitología administrativa.

- No constituye una plataforma oficial de la Municipalidad de Puntarenas.
- No sustituye decisiones jurídicas ni administrativas oficiales.
- No realiza aprobaciones automáticas de concesiones.
- No procesa pagos reales.
- No contempla procesos de desafectación, gestiones ante MINAE ni bonos de vivienda RAMT.
- Utiliza exclusivamente datos ficticios durante la demostración pública.

El registro público se mantiene deshabilitado en producción durante la etapa inicial de desarrollo.

## Autor

**Andrés Pérez Leiva**

Programa de Desarrollo Web Full Stack  
FWD Costa Rica  
Profesor: Steven Salas Ledezma

Puntarenas, Costa Rica — 2026.

---

**SIG-ZMT — Gestión clara. Trámites organizados.**
