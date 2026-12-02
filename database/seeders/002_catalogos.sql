BEGIN;

-- Distritos de ejemplo para la demostración

INSERT INTO distritos (nombre)
VALUES
('Puntarenas'),
('Paquera'),
('Cóbano'),
('Lepanto'),
('Chira')
ON CONFLICT (nombre) DO NOTHING;

-- Categorías documentales

INSERT INTO categorias_documento (nombre, descripcion)
VALUES
('Solicitud', 'Documento de solicitud administrativa'),
('Identificación', 'Documento de identificación'),
('Plano', 'Plano o referencia territorial'),
('Informe técnico', 'Informe de revisión técnica'),
('Oficio', 'Comunicación administrativa'),
('Resolución', 'Resolución registrada'),
('Acuerdo municipal', 'Acuerdo del Concejo Municipal'),
('Avalúo', 'Documento de avalúo'),
('Contrato', 'Contrato registrado'),
('Comprobante de pago', 'Referencia de pago'),
('Evidencia censal', 'Evidencia de registro censal'),
('Otros', 'Otros documentos autorizados')
ON CONFLICT (nombre) DO NOTHING;

-- Tipos de trámites

INSERT INTO tipos_tramite (nombre, descripcion)
VALUES
(
    'Solicitud de concesión',
    'Registro administrativo de solicitud'
),
(
    'Solicitud de agua',
    'Seguimiento de solicitud de servicio de agua'
),
(
    'Solicitud de electricidad',
    'Seguimiento de solicitud de electricidad'
)
ON CONFLICT (nombre) DO NOTHING;

-- Estados administrativos

INSERT INTO estados_tramite (nombre, descripcion, color)
VALUES
('Recibido', 'Solicitud recibida', '#64748B'),
('En revisión administrativa', 'Solicitud en revisión', '#187B89'),
('Pendiente de subsanación', 'Requiere completar información', '#B45309'),
('Documentación completa', 'Documentación revisada', '#16816B'),
('Remitido', 'Remisión registrada', '#103B49'),
('En seguimiento', 'Seguimiento administrativo', '#187B89'),
('Archivado', 'Registro archivado', '#64748B')
ON CONFLICT (nombre) DO NOTHING;

-- Transiciones de demostración

INSERT INTO transiciones_estado (
    tipo_tramite_id,
    estado_origen_id,
    estado_destino_id
)
SELECT
    t.id,
    origen.id,
    destino.id
FROM tipos_tramite t
CROSS JOIN (
    VALUES
    ('Recibido', 'En revisión administrativa'),
    ('En revisión administrativa', 'Pendiente de subsanación'),
    ('Pendiente de subsanación', 'En revisión administrativa'),
    ('En revisión administrativa', 'Documentación completa'),
    ('Documentación completa', 'Remitido'),
    ('Remitido', 'En seguimiento'),
    ('En seguimiento', 'Archivado')
) AS flujo(estado_origen, estado_destino)
JOIN estados_tramite origen
    ON origen.nombre = flujo.estado_origen
JOIN estados_tramite destino
    ON destino.nombre = flujo.estado_destino
ON CONFLICT DO NOTHING;

-- Requisitos ficticios de demostración

INSERT INTO requisitos (
    tipo_tramite_id,
    nombre,
    descripcion,
    obligatorio,
    orden
)
SELECT
    t.id,
    datos.nombre,
    datos.descripcion,
    TRUE,
    datos.orden
FROM tipos_tramite t
CROSS JOIN (
    VALUES
    ('Formulario de solicitud', 'Formulario de demostración', 1),
    ('Documento de identificación', 'Identificación de prueba', 2),
    ('Plano de referencia', 'Plano ficticio del predio', 3),
    ('Documentación complementaria', 'Documentos de ejemplo', 4)
) AS datos(nombre, descripcion, orden)
WHERE t.nombre = 'Solicitud de concesión'
AND NOT EXISTS (
    SELECT 1
    FROM requisitos r
    WHERE r.tipo_tramite_id = t.id
    AND r.nombre = datos.nombre
);

COMMIT;