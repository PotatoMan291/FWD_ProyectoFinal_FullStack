const {q}=require('./agents/data');
const {model,fail,generate}=require('./groq.service');
const agents=[
 ['IA-01','Consulta normativa RAG','ia.rag',require('./agents/rag.agent')],
 ['IA-02','Revisión documental','ia.revision',require('./agents/revision.agent')],
 ['IA-03','Redacción administrativa','ia.redaccion',require('./agents/redaccion.agent')],
 ['IA-04','Analista administrativo','ia.analisis',require('./agents/analisis.agent')]
];
const routerCode='IA-05';
const isApplicant=u=>u?.rol==='solicitante';
function allowed(u,a){
 if(isApplicant(u))return a[0]==='IA-01'&&Array.isArray(u.permisos)&&u.permisos.includes('ia.publico');
 return Array.isArray(u.permisos)&&u.permisos.includes(a[2]);
}
const anyInternalAgent=u=>agents.some(a=>allowed(u,a));
async function catalog(u){
 const rows=await q('SELECT codigo FROM agentes_ia WHERE activo=true');
 const active=code=>rows.some(r=>r.codigo===code);
 const available=agents.filter(a=>allowed(u,a)&&active(a[0])).map(([codigo,nombre,permiso])=>({codigo,nombre,permiso}));
 if(active(routerCode)&&(isApplicant(u)?Array.isArray(u.permisos)&&u.permisos.includes('ia.publico'):anyInternalAgent(u)))available.push({codigo:routerCode,nombre:'Enrutador inteligente',permiso:'enrutador'});
 return available;
}
async function createLog(u,code,text){
 const [row]=await q('SELECT id FROM agentes_ia WHERE codigo=:code AND activo=true',{code});
 if(!row)fail(404,'Agente no disponible','NOT_FOUND');
 const [log]=await q(`INSERT INTO ejecuciones_ia(agente_id,usuario_id,entrada_resumen,proveedor,modelo,estado)
 VALUES (:a,:u,:summary,'Groq',:m,'en_proceso') RETURNING id`,
 {a:row.id,u:u.id,summary:`${code}: ${text.length} caracteres (sin guardar contenido)`,m:model()});
 return log.id;
}
async function updateLog(id,state,summary,start,result=null,error=null){
 await q(`UPDATE ejecuciones_ia SET estado=:state,resultado_resumen=:summary,modelo=:m,duracion_ms=:ms,
 tokens_entrada=:ti,tokens_salida=:to,error_codigo=:error WHERE id=:id RETURNING id`,
 {id,state,summary:String(summary||'').slice(0,1000),m:result?.local?'recuperacion_local':result?.model||model(),
 ms:Date.now()-start,ti:result?.inputTokens??null,to:result?.outputTokens??null,error});
}
async function executeOne(u,code,b){
 const a=agents.find(x=>x[0]===code);
 if(!a||!allowed(u,a))fail(403,'Agente no autorizado','FORBIDDEN');
 if(process.env.ENABLE_DEMO_AI!=='true')fail(503,'IA de demostración deshabilitada','CONFIG');
 if(b.confirmado!==true||typeof b.text!=='string'||!b.text.trim()||b.text.length>5000)
  fail(400,'Ingrese texto de hasta 5000 caracteres y confirme su uso','INPUT');
 if(code==='IA-02'&&(b.expedienteId==null||!Number.isInteger(Number(b.expedienteId))))fail(400,'La revisión documental requiere seleccionar un expediente de demostración','INPUT');
 if(code==='IA-02'&&!u.permisos.includes('expedientes.leer'))fail(403,'No tiene permiso para consultar expedientes','FORBIDDEN');
 if(code==='IA-04'&&b.expedienteId!=null&&!u.permisos.includes('expedientes.leer'))fail(403,'No tiene permiso para consultar ese expediente','FORBIDDEN');
 const logId=await createLog(u,code,b.text),start=Date.now();
 try{
  if(code==='IA-02'&&b.versionId!=null&&!u.permisos.includes('documentos.leer'))fail(403,'Documento no autorizado','FORBIDDEN');
  const result=await a[3]({text:b.text.trim(),expedienteId:b.expedienteId==null?null:Number(b.expedienteId),
   versionId:b.versionId==null?null:Number(b.versionId),publicOnly:isApplicant(u)});
  await updateLog(logId,result.local?'sin_evidencia':'exitoso',`Respuesta de ${result.answer.length} caracteres`,start,result);
  return {...result,ejecucion_id:logId};
 }catch(e){await updateLog(logId,'error',e.message||'Error de ejecución',start,null,String(e.code||'ERROR').slice(0,100));throw e;}
}
async function classify(text,availableCodes){
 const response=await generate(
  'Eres un clasificador de intención para un sistema administrativo. Devuelve únicamente JSON válido con las claves code y confidence. code debe ser IA-01, IA-02, IA-03, IA-04 o NONE. IA-01: preguntas de información/normativa y recuperación de fuentes; IA-02: revisar checklist, documentos o faltantes de un expediente; IA-03: redactar oficios, comunicaciones o borradores; IA-04: analizar indicadores, estados o datos agregados. Códigos que esta cuenta puede usar: '+availableCodes.join(', ')+'. Si la intención corresponde a una categoría no disponible, devuelve code NONE. No elijas un agente distinto solo para evitar NONE. No ejecutes acciones, no cambies permisos y no respondas la consulta. confidence es un número entre 0 y 1. Si es ambiguo usa confidence menor a 0.55.',
  {consulta:text}
 );
 let parsed;
 try{const raw=response.answer.replace(/```(?:json)?/gi,'').trim();const match=raw.match(/\{[\s\S]*\}/);if(!match)throw Error();parsed=JSON.parse(match[0]);}catch{fail(422,'No pude clasificar la solicitud con suficiente claridad. Reformule la consulta o seleccione un asistente.','ROUTER_UNCLEAR');}
 if(!['IA-01','IA-02','IA-03','IA-04','NONE'].includes(parsed.code)||!Number.isFinite(Number(parsed.confidence))||Number(parsed.confidence)<0.55)
  fail(422,'La solicitud es ambigua. Reformule la consulta o seleccione un asistente.','ROUTER_UNCLEAR');
 return {code:parsed.code,confidence:Number(parsed.confidence),model:response.model};
}
async function execute(u,code,b){
 if(code!==routerCode)return executeOne(u,code,b);
 if(isApplicant(u)){if(!Array.isArray(u.permisos)||!u.permisos.includes('ia.publico'))fail(403,'El asistente público no está autorizado para este perfil','FORBIDDEN');}else if(!anyInternalAgent(u))fail(403,'El enrutador no está autorizado para este perfil','FORBIDDEN');
 if(process.env.ENABLE_DEMO_AI!=='true')fail(503,'IA de demostración deshabilitada','CONFIG');
 if(b.confirmado!==true||typeof b.text!=='string'||!b.text.trim()||b.text.length>5000)fail(400,'Ingrese texto de hasta 5000 caracteres y confirme su uso','INPUT');
 const routerLog=await createLog(u,routerCode,b.text),start=Date.now();
 try{
  const availableCodes=agents.filter(a=>allowed(u,a)).map(a=>a[0]);
  const choice=await classify(b.text.trim(),availableCodes),target=agents.find(a=>a[0]===choice.code);
  if(choice.code==='NONE'||!target||!allowed(u,target))fail(403,'La solicitud corresponde a un tipo de asistencia que su cuenta no tiene autorizado. Seleccione una opción disponible o contacte a administración.','FORBIDDEN');
  if(choice.code==='IA-02'&&!b.expedienteId)fail(400,'La solicitud parece una revisión documental. Seleccione el expediente ficticio antes de continuar.','INPUT');
  const result=await executeOne(u,choice.code,{...b,confirmado:true});
  await updateLog(routerLog,'exitoso',`Enrutado a ${choice.code} (${Math.round(choice.confidence*100)}% de confianza)`,start,{model:choice.model});
  return {...result,routedTo:choice.code,routingConfidence:choice.confidence,routerEjecucionId:routerLog};
 }catch(e){await updateLog(routerLog,'error',e.message||'No se pudo enrutar',start,null,String(e.code||'ERROR').slice(0,100));throw e;}
}
module.exports={catalog,execute};
