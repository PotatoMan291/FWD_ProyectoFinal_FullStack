# Automatizaciones SIG-ZMT

Importar los tres JSON de `workflows/` en n8n. Crear una credencial Header Auth con nombre de cabecera `X-Workflow-Key` y el valor de `N8N_WORKFLOW_KEY` de Render. Seleccionarla en cada nodo HTTP Request. No exportar secretos. Ejecutar manualmente y después activar/publicar.

| Workflow | Disparador | Pasos | Problema |
|---|---|---|---|
| WF-01 | Cada 5 minutos | POST autenticado; backend busca cambios de los últimos 7 días; crea avisos para responsable y solicitantes autorizados solo si movimiento visible; registra ejecución | Seguimiento de estados |
| WF-02 | Diario 08:00 | POST; backend consulta plazos próximos 7 días; notifica responsables; registra ejecución | Prevención de vencimientos |
| WF-03 | Lunes 08:00 | POST; backend agrega indicadores; notifica jefatura; registra ejecución | Resumen periódico |

Zona horaria America/Costa_Rica. Las claves de evento únicas evitan duplicar notificaciones. Los JSON son plantillas importables, no exportaciones verificadas de una instancia activa: después de probar, exportar los workflows desde n8n y sustituirlos sin incluir credenciales. WF-01 es polling con ventana de 7 días, no webhook inmediato. Los avisos internos siempre se generan. Desde el cierre 15–17 existe envío Gmail opcional de un aviso genérico por ejecución, limitado al destinatario de prueba autorizado y a notificaciones nuevas; apagado por defecto. Ver `docs/cierre/sprint15-17.md` para configuración, registro de incidencias y limitaciones. WF-02 también purga destinatarios cifrados caducados de gobernanza.
