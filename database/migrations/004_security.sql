-- =============================================
-- SIG-ZMT
-- Protección de tablas administrativas
-- =============================================

DO $$
DECLARE
    tabla text;
BEGIN
    FOREACH tabla IN ARRAY ARRAY[
        'roles',
        'permisos',
        'rol_permisos',
        'usuarios',
        'tokens_recuperacion',
        'distritos',
        'predios',
        'personas',
        'predio_personas',
        'regimenes_juridicos',
        'clasificaciones_predio',
        'censos',
        'censo_personas',
        'expedientes',
        'expediente_accesos',
        'categorias_documento',
        'documentos',
        'versiones_documento',
        'censo_documentos',
        'tipos_tramite',
        'estados_tramite',
        'transiciones_estado',
        'tramites',
        'requisitos',
        'tramite_requisitos',
        'requisito_documentos',
        'historial_estados',
        'revisiones_tecnicas',
        'gestiones_concejo',
        'gestiones_planificacion',
        'concesiones',
        'concesion_personas',
        'avaluos',
        'contratos',
        'canones',
        'comprobantes_pago',
        'planes_reguladores',
        'versiones_plan',
        'solicitudes_servicios',
        'notificaciones',
        'envios_notificacion',
        'agentes_ia',
        'ejecuciones_ia',
        'fuentes_conocimiento',
        'fragmentos_conocimiento',
        'workflows',
        'ejecuciones_workflow',
        'bitacora_auditoria',
        'politicas',
        'consentimientos',
        'solicitudes_baja'
    ]
    LOOP
        EXECUTE format(
            'ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY',
            tabla
        );

        EXECUTE format(
            'REVOKE ALL ON TABLE public.%I
             FROM PUBLIC, anon, authenticated, service_role',
            tabla
        );
    END LOOP;
END $$;