BEGIN;

INSERT INTO politicas (
    tipo,
    version,
    titulo,
    contenido,
    fecha_publicacion,
    activa
)
VALUES
(
    'privacidad',
    'demo-1.0',
    'Política de privacidad de demostración',
    'SIG-ZMT es un prototipo académico. Utilice exclusivamente datos ficticios. El sistema almacena información de la cuenta para permitir la autenticación, gestionar permisos y registrar actividades de prueba.',
    NOW(),
    TRUE
),
(
    'terminos',
    'demo-1.0',
    'Términos y condiciones de demostración',
    'Esta plataforma tiene fines académicos. No constituye un sistema municipal oficial ni permite realizar trámites jurídicos reales. No incorpore expedientes ni información personal real.',
    NOW(),
    TRUE
)
ON CONFLICT (tipo, version) DO NOTHING;

COMMIT;