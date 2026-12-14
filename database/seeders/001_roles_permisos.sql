BEGIN;

INSERT INTO roles (nombre, descripcion)
VALUES
(
    'administrador',
    'Administración general del sistema'
),
(
    'funcionario',
    'Gestión administrativa de predios y trámites'
),
(
    'jefatura',
    'Supervisión y seguimiento administrativo'
),
(
    'solicitante',
    'Consulta de información propia o autorizada'
)
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO permisos (codigo, descripcion)
VALUES
('usuarios.gestionar', 'Administrar usuarios'),
('roles.gestionar', 'Administrar roles y permisos'),
('catalogos.gestionar', 'Administrar catálogos'),
('predios.leer', 'Consultar predios'),
('predios.gestionar', 'Gestionar predios'),
('personas.leer', 'Consultar personas'),
('personas.gestionar', 'Gestionar personas'),
('censos.leer', 'Consultar censos'),
('censos.gestionar', 'Gestionar censos'),
('expedientes.leer', 'Consultar expedientes'),
('expedientes.gestionar', 'Gestionar expedientes'),
('documentos.leer', 'Consultar documentos'),
('documentos.gestionar', 'Gestionar documentos'),
('tramites.leer', 'Consultar trámites'),
('tramites.gestionar', 'Gestionar trámites'),
('seguimiento.leer', 'Consultar seguimiento'),
('seguimiento.gestionar', 'Gestionar seguimiento'),
('concesiones.leer', 'Consultar concesiones'),
('concesiones.gestionar', 'Gestionar concesiones'),
('mapas.leer', 'Consultar mapas'),
('planes.leer', 'Consultar planes reguladores'),
('reportes.leer', 'Consultar reportes'),
('reportes.exportar', 'Exportar reportes'),
('auditoria.leer', 'Consultar auditoría'),
('ia.rag', 'Utilizar asistente RAG'),\n('ia.publico', 'Consultar asistente de información pública'),
('ia.revision', 'Utilizar revisión documental'),
('ia.redaccion', 'Utilizar redacción administrativa'),
('ia.analisis', 'Utilizar analista IA'),
('ia.historial', 'Consultar historial de IA'),
('integraciones.gestionar', 'Gestionar integraciones'),
('gobernanza.gestionar', 'Gestionar solicitudes de baja'),
('portal.consultar', 'Consultar expedientes autorizados'),
('portal.documentos', 'Aportar documentos autorizados'),
('perfil.gestionar', 'Gestionar perfil propio'),
('notificaciones.leer', 'Consultar notificaciones propias')
ON CONFLICT (codigo) DO NOTHING;

-- Administrador

INSERT INTO rol_permisos (rol_id, permiso_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permisos p
WHERE r.nombre = 'administrador'
ON CONFLICT DO NOTHING;

-- Funcionario

INSERT INTO rol_permisos (rol_id, permiso_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permisos p
WHERE r.nombre = 'funcionario'
AND p.codigo IN (
    'predios.leer',
    'predios.gestionar',
    'personas.leer',
    'personas.gestionar',
    'censos.leer',
    'censos.gestionar',
    'expedientes.leer',
    'expedientes.gestionar',
    'documentos.leer',
    'documentos.gestionar',
    'tramites.leer',
    'tramites.gestionar',
    'seguimiento.leer',
    'seguimiento.gestionar',
    'concesiones.leer',
    'concesiones.gestionar',
    'mapas.leer',
    'planes.leer',
    'reportes.leer',
    'ia.rag',
    'ia.revision',
    'ia.redaccion',
    'ia.analisis',
    'ia.historial',
    'perfil.gestionar',
    'notificaciones.leer'
)
ON CONFLICT DO NOTHING;

-- Jefatura

INSERT INTO rol_permisos (rol_id, permiso_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permisos p
WHERE r.nombre = 'jefatura'
AND p.codigo IN (
    'predios.leer',
    'personas.leer',
    'censos.leer',
    'expedientes.leer',
    'documentos.leer',
    'tramites.leer',
    'seguimiento.leer',
    'concesiones.leer',
    'mapas.leer',
    'planes.leer',
    'reportes.leer',
    'reportes.exportar',
    'auditoria.leer',
    'ia.rag',
    'ia.redaccion',
    'ia.analisis',
    'ia.historial',
    'perfil.gestionar',
    'notificaciones.leer'
)
ON CONFLICT DO NOTHING;

-- Solicitante

INSERT INTO rol_permisos (rol_id, permiso_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permisos p
WHERE r.nombre = 'solicitante'
AND p.codigo IN (
    'portal.consultar',
    'portal.documentos',
    'ia.publico',
    'perfil.gestionar',
    'notificaciones.leer'
)
ON CONFLICT DO NOTHING;

COMMIT;