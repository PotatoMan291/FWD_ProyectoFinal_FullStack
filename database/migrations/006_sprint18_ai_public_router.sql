BEGIN;
ALTER TABLE fuentes_conocimiento
  ADD COLUMN IF NOT EXISTS acceso_publico boolean NOT NULL DEFAULT false;
UPDATE fuentes_conocimiento SET acceso_publico=true, updated_at=now() WHERE origen='demo_ia';
INSERT INTO permisos(codigo,descripcion)
VALUES ('ia.publico','Consultar asistente de información pública')
ON CONFLICT (codigo) DO NOTHING;
INSERT INTO rol_permisos(rol_id,permiso_id)
SELECT r.id,p.id FROM roles r CROSS JOIN permisos p
WHERE r.nombre='solicitante' AND p.codigo='ia.publico'
ON CONFLICT DO NOTHING;
INSERT INTO agentes_ia(codigo,nombre,descripcion,activo)
VALUES ('IA-05','Enrutador inteligente',
'Clasifica la intención y deriva la consulta a uno de los cuatro agentes autorizados; no ejecuta decisiones ni acciones administrativas.',true)
ON CONFLICT (codigo) DO UPDATE SET nombre=EXCLUDED.nombre,descripcion=EXCLUDED.descripcion,activo=true;
COMMIT;
