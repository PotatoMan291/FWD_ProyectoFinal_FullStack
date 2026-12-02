-- Catálogo ilustrativo, no determina el régimen aplicable a un predio.
INSERT INTO regimenes_juridicos(nombre,descripcion) VALUES
('Ley 6043','Referencia normativa de demostración; requiere acto de autoridad competente.'),
('Ley 4071','Referencia normativa de demostración; requiere acto de autoridad competente.'),
('Otro régimen documentado','Únicamente cuando exista validación documentada.')
ON CONFLICT(nombre) DO NOTHING;
