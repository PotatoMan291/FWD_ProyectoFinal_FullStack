const db=require('../config/database');
const {QueryTypes}=require('sequelize');
const q=(sql,replacements={},transaction)=>db.query(sql,{replacements,transaction,type:QueryTypes.SELECT});
const day="(now() AT TIME ZONE 'America/Costa_Rica')::date";
const statements={
 'WF-01':`INSERT INTO notificaciones(usuario_id,tramite_id,tipo,titulo,mensaje,clave_evento)
 SELECT DISTINCT u.id,t.id,'estado','Actualización de trámite','El trámite '||t.codigo||' registra un cambio de estado. Consulte el sistema.','WF-01:'||h.id||':'||u.id
 FROM historial_estados h JOIN tramites t ON t.id=h.tramite_id JOIN usuarios u ON u.activo=true JOIN roles r ON r.id=u.rol_id AND r.activo=true
 WHERE h.estado_anterior_id IS NOT NULL AND h.created_at>=now()-interval '7 days' AND ((r.nombre IN ('administrador','funcionario','jefatura') AND u.id=t.responsable_id) OR (r.nombre='solicitante' AND h.visible_solicitante=true AND EXISTS(SELECT 1 FROM expediente_accesos a WHERE a.expediente_id=t.expediente_id AND a.usuario_id=u.id AND a.activo=true)))
 ON CONFLICT(clave_evento) DO NOTHING RETURNING id`,
 'WF-02':`INSERT INTO notificaciones(usuario_id,tramite_id,tipo,titulo,mensaje,clave_evento)
 SELECT u.id,t.id,'vencimiento','Plazo administrativo próximo','Revise el plazo registrado del trámite '||t.codigo||'.','WF-02:'||t.id||':'||u.id||':'||t.fecha_limite
 FROM tramites t JOIN estados_tramite s ON s.id=t.estado_id JOIN usuarios u ON u.id=t.responsable_id AND u.activo=true JOIN roles r ON r.id=u.rol_id AND r.activo=true
 WHERE s.nombre<>'Archivado' AND r.nombre IN ('administrador','funcionario','jefatura') AND t.fecha_limite BETWEEN ${day} AND ${day}+7
 ON CONFLICT(clave_evento) DO NOTHING RETURNING id`,
 'WF-03':`INSERT INTO notificaciones(usuario_id,tipo,titulo,mensaje,clave_evento)
 SELECT u.id,'reporte','Resumen administrativo semanal','Trámites registrados: '||(SELECT count(*) FROM tramites)||'. Requisitos pendientes u observados: '||(SELECT count(*) FROM tramite_requisitos WHERE estado IN ('pendiente','observado'))||'. Concesiones registradas: '||(SELECT count(*) FROM concesiones)||'.','WF-03:'||u.id||':'||to_char(${day},'IYYY-IW')
 FROM usuarios u JOIN roles r ON r.id=u.rol_id WHERE u.activo=true AND r.activo=true AND r.nombre='jefatura'
 ON CONFLICT(clave_evento) DO NOTHING RETURNING id`
};
async function run(code){if(code==='WF-02')await require('./governance.service').purge();const [wf]=await q('SELECT id FROM workflows WHERE codigo=:code AND activo=true',{code});if(!wf)throw Error('Workflow no habilitado');const [execution]=await q("INSERT INTO ejecuciones_workflow(workflow_id,estado,fecha_inicio) VALUES (:id,'en_proceso',now()) RETURNING id",{id:wf.id});try{const rows=await db.transaction(t=>q(statements[code],{},t));let correo={enviados:0,inciertos:0,omitidos:0};try{correo=await require('./workflow-mail.service').deliver(code,rows.map(r=>r.id));}catch{correo.inciertos=1;}await q("UPDATE ejecuciones_workflow SET estado='exitoso',resultado_resumen=:summary,fecha_fin=now() WHERE id=:id RETURNING id",{id:execution.id,summary:`Notificaciones creadas: ${rows.length}; correos aceptados: ${correo.enviados}; incidencias correo: ${correo.inciertos}`});return {workflow:code,execution_id:execution.id,notificaciones:rows.length,correo};}catch(e){await q("UPDATE ejecuciones_workflow SET estado='error',resultado_resumen='Error interno',fecha_fin=now() WHERE id=:id RETURNING id",{id:execution.id});throw e;}}
module.exports={run};
