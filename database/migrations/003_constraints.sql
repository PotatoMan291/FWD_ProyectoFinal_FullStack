-- =============================================
-- SIG-ZMT
-- Restricciones de integridad
-- =============================================

-- Usuarios

ALTER TABLE usuarios
ADD CONSTRAINT chk_usuarios_token_version
CHECK (token_version >= 0);

CREATE UNIQUE INDEX idx_usuarios_correo_normalizado
ON usuarios (LOWER(correo));

-- Predios

ALTER TABLE predios
ADD CONSTRAINT chk_predios_area
CHECK (area_m2 IS NULL OR area_m2 > 0);

ALTER TABLE predios
ADD CONSTRAINT chk_predios_latitud
CHECK (latitud BETWEEN -90 AND 90);

ALTER TABLE predios
ADD CONSTRAINT chk_predios_longitud
CHECK (longitud BETWEEN -180 AND 180);

-- Personas vinculadas

ALTER TABLE predio_personas
ADD CONSTRAINT chk_predio_personas_fechas
CHECK (
    fecha_fin IS NULL
    OR fecha_fin >= fecha_inicio
);

-- Censos

ALTER TABLE censos
ADD CONSTRAINT chk_censos_ocupantes
CHECK (
    cantidad_ocupantes IS NULL
    OR cantidad_ocupantes >= 0
);

-- Expedientes

ALTER TABLE expedientes
ADD CONSTRAINT chk_expedientes_fechas
CHECK (
    fecha_archivo IS NULL
    OR fecha_archivo >= fecha_apertura
);

-- Trámites

ALTER TABLE tramites
ADD CONSTRAINT chk_tramites_fechas
CHECK (
    fecha_limite IS NULL
    OR fecha_limite >= fecha_ingreso
);

-- Documentos

ALTER TABLE versiones_documento
ADD CONSTRAINT chk_documentos_version
CHECK (numero_version > 0);

ALTER TABLE versiones_documento
ADD CONSTRAINT chk_documentos_tamano
CHECK (
    tamano_bytes IS NULL
    OR tamano_bytes > 0
);

-- Concesiones

ALTER TABLE concesiones
ADD CONSTRAINT chk_concesiones_fechas
CHECK (
    fecha_vencimiento IS NULL
    OR fecha_inicio IS NULL
    OR fecha_vencimiento >= fecha_inicio
);

-- Avalúos

ALTER TABLE avaluos
ADD CONSTRAINT chk_avaluos_monto
CHECK (monto >= 0);

-- Cánones

ALTER TABLE canones
ADD CONSTRAINT chk_canones_monto
CHECK (monto >= 0);

ALTER TABLE canones
ADD CONSTRAINT chk_canones_periodo
CHECK (periodo BETWEEN 1900 AND 9999);

-- Comprobantes

ALTER TABLE comprobantes_pago
ADD CONSTRAINT chk_comprobantes_monto
CHECK (monto > 0);

-- Inteligencia artificial

ALTER TABLE fragmentos_conocimiento
ADD CONSTRAINT chk_fragmentos_numero
CHECK (numero_fragmento >= 0);

-- Transiciones administrativas

ALTER TABLE transiciones_estado
ADD CONSTRAINT chk_transiciones_estados
CHECK (estado_origen_id <> estado_destino_id);

-- =============================================
-- Índices para consultas frecuentes
-- =============================================

CREATE INDEX idx_predios_distrito
ON predios(distrito_id);

CREATE INDEX idx_predio_personas_predio
ON predio_personas(predio_id);

CREATE INDEX idx_predio_personas_persona
ON predio_personas(persona_id);

CREATE INDEX idx_censos_predio
ON censos(predio_id);

CREATE INDEX idx_tramites_expediente
ON tramites(expediente_id);

CREATE INDEX idx_tramites_estado
ON tramites(estado_id);

CREATE INDEX idx_tramites_solicitante
ON tramites(solicitante_id);

CREATE INDEX idx_tramites_fecha_limite
ON tramites(fecha_limite);

CREATE INDEX idx_documentos_expediente
ON documentos(expediente_id);

CREATE INDEX idx_documentos_tramite
ON documentos(tramite_id);

CREATE INDEX idx_historial_tramite
ON historial_estados(tramite_id);

CREATE INDEX idx_notificaciones_usuario
ON notificaciones(usuario_id);

CREATE INDEX idx_auditoria_usuario
ON bitacora_auditoria(usuario_id);

CREATE INDEX idx_auditoria_fecha
ON bitacora_auditoria(created_at);

CREATE INDEX idx_ejecuciones_ia_usuario
ON ejecuciones_ia(usuario_id);

CREATE INDEX idx_ejecuciones_ia_fecha
ON ejecuciones_ia(created_at);