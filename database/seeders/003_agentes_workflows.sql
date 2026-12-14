BEGIN;

INSERT INTO agentes_ia (codigo, nombre, descripcion)
VALUES
(
    'IA-01',
    'Asistente normativo RAG',
    'Consultas documentales con fuentes y referencias'
),
(
    'IA-02',
    'Revisión documental',
    'Identificación de posibles requisitos pendientes'
),
(
    'IA-03',
    'Redacción administrativa',
    'Generación de borradores de documentos'
),
(
    'IA-04',
    'Analista administrativo',
    'Análisis de expedientes e indicadores'
),
(
    'IA-05',
    'Enrutador inteligente',
    'Clasifica la intención y deriva a uno de los cuatro agentes autorizados sin ejecutar decisiones'
)
ON CONFLICT (codigo) DO NOTHING;

INSERT INTO workflows (codigo, nombre, descripcion)
VALUES
(
    'WF-01',
    'Notificaciones por cambio de estado',
    'Generación de avisos administrativos'
),
(
    'WF-02',
    'Control de vencimientos',
    'Identificación de fechas próximas a vencer'
),
(
    'WF-03',
    'Reporte administrativo periódico',
    'Generación de reportes para jefatura'
)
ON CONFLICT (codigo) DO NOTHING;

COMMIT;