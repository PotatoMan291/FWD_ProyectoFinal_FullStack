import {useEffect,useState} from 'react';
import DrivePanel from './DrivePanel';
import api from '../../services/api';
import useAuth from '../../hooks/useAuth';
import {Loading,notifyError} from '../../components/ui/Feedback';

const ROUTER='IA-05';
const box='bg-white border border-borde rounded-xl p-5 space-y-4';
const field='w-full min-w-0 border border-borde rounded-lg p-3 bg-white';
const button='inline-flex items-center justify-center whitespace-nowrap bg-turquesa text-white rounded-lg px-5 py-3 font-semibold hover:bg-petroleo disabled:opacity-50';
const example='Necesito revisar qué requisitos faltan en un trámite ficticio. Explicá qué información debería verificar y qué pasos administrativos podrían corresponder, sin asumir decisiones oficiales.';

export default function AiPage(){
 const {hasPermission,user}=useAuth();
 const applicant=user?.rol==='solicitante';
 const [agents,setAgents]=useState([]),[text,setText]=useState(''),[exp,setExp]=useState(''),[pdfs,setPdfs]=useState([]),[version,setVersion]=useState(''),[exps,setExps]=useState([]),[confirmed,setConfirmed]=useState(false),[result,setResult]=useState(null),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[history,setHistory]=useState([]),[error,setError]=useState('');
 const canAttachExp=!applicant&&(hasPermission('ia.revision')||hasPermission('ia.analisis'));
 const historyLoad=()=>hasPermission('ia.historial')?api.get('/ia/historial').then(r=>setHistory(Array.isArray(r.data.data)?r.data.data:[])):Promise.resolve();
 useEffect(()=>{let live=true;Promise.all([
  api.get('/ia/agentes').then(r=>{if(live)setAgents(Array.isArray(r.data.data)?r.data.data:[])}),
  canAttachExp?api.get('/ia/expedientes').then(r=>{if(live)setExps(Array.isArray(r.data.data)?r.data.data:[])}):Promise.resolve(),
  historyLoad()
 ]).catch(e=>{if(live)setError(e.response?.data?.message||'No fue posible cargar el asistente')}).finally(()=>{if(live)setLoading(false)});return()=>{live=false};},[]);
 useEffect(()=>{setPdfs([]);setVersion('');if(!exp||!canAttachExp||!hasPermission('documentos.leer'))return;let live=true;api.get(`/ia/expedientes/${exp}/pdfs`).then(r=>{if(live)setPdfs(Array.isArray(r.data.data)?r.data.data:[])}).catch(e=>{if(live)setError(e.response?.data?.message||'No se pudieron consultar los PDF')});return()=>{live=false}},[exp,canAttachExp]);
 async function run(e){
  e.preventDefault();setBusy(true);setResult(null);setError('');
  try{const r=await api.post('/ia/agentes/'+ROUTER,{text,confirmado:confirmed,expedienteId:canAttachExp&&exp?Number(exp):null,versionId:canAttachExp&&version?Number(version):null});setResult(r.data.data);}
  catch(e){const msg=e.response?.data?.message||'No fue posible ejecutar el asistente';setError(msg);void notifyError(msg);}
  finally{setBusy(false);historyLoad().catch(()=>{});}
 }
 const routedAgent=agents.find(a=>a.codigo===result?.routedTo);
 return <div className="space-y-5">
  <div><h1 className="text-3xl font-bold">Asistente de inteligencia artificial</h1><p className="mt-2 text-muted">Un único asistente recibe tu consulta y selecciona automáticamente el agente especializado más adecuado según la intención y los permisos disponibles.</p></div>
  {applicant?<p className="rounded-xl border border-turquesa/30 bg-turquesa/5 p-4 text-texto">Asistente público de orientación. Solo consulta fuentes marcadas como públicas o de demostración; no puede consultar expedientes, datos personales ni documentos privados. La respuesta es informativa y debe verificarse con un funcionario.</p>:<p className="rounded-xl border border-borde bg-fondo p-4 text-muted">Uso académico. Utilizá datos ficticios o información pública. Las respuestas requieren revisión humana y no constituyen decisiones administrativas.</p>}
  {loading?<Loading label="Preparando el asistente..."/>:<form className={box} onSubmit={run}>
   <div className="flex items-center gap-3"><span className="rounded-xl bg-turquesa/10 px-3 py-2 font-bold text-turquesa">IA-05</span><div><h2 className="font-semibold">Enrutador inteligente</h2><p className="text-sm text-muted">Selección automática del agente especializado</p></div></div>
   {canAttachExp&&<label className="block">Expediente relacionado (opcional)<select disabled={busy} className={field} value={exp} onChange={e=>{setExp(e.target.value);setVersion('');setConfirmed(false)}}><option value="">Consulta general, sin expediente</option>{exps.map(x=><option key={x.id} value={x.id}>{x.codigo}</option>)}</select><span className="mt-1 block text-xs text-muted">Adjuntá un expediente únicamente si tu consulta requiere revisar información administrativa autorizada.</span></label>}
   {canAttachExp&&exp&&hasPermission('documentos.leer')&&<label className="block">PDF del expediente (opcional)<select className={field} value={version} disabled={busy} onChange={e=>{setVersion(e.target.value);setConfirmed(false)}}><option value="">No adjuntar PDF</option>{pdfs.map(v=><option key={v.version_id} value={v.version_id}>{v.titulo} · v{v.numero_version} · {v.nombre_archivo}</option>)}</select><small className="text-muted">Adjuntá únicamente documentos ficticios o autorizados. Se mantienen los límites de lectura del sistema.</small></label>}
   <label className="block font-medium">¿En qué te puedo ayudar?<textarea className={field+' mt-1'} rows={6} disabled={busy} maxLength={5000} required value={text} onChange={e=>setText(e.target.value)} placeholder="Escribí tu consulta aquí..."/></label>
   <button type="button" className="text-turquesa underline underline-offset-2" onClick={()=>setText(example)}>Cargar consulta de ejemplo</button>
   <label className="flex items-start gap-2 text-sm"><input className="mt-1" type="checkbox" required disabled={busy} checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/><span>{applicant?'Confirmo que no incluyo datos personales ni información privada. La consulta se enviará a Groq para generar orientación basada únicamente en fuentes públicas autorizadas.':'Confirmo que los datos son ficticios o públicos y autorizo su envío al proveedor de IA configurado para esta consulta.'}</span></label>
   <button className={button} disabled={busy||!confirmed||!text.trim()}>{busy?'Analizando consulta...':'Enviar consulta al asistente'}</button>
   {busy&&<Loading label="IA-05 está clasificando la consulta y preparando el agente especializado..."/>}
   {error&&<p role="alert" className="text-error">{error}</p>}
  </form>}
  {result&&<section className={box}><h2 className="text-xl font-bold">Respuesta para revisión humana</h2>{result.routedTo&&<p className="rounded-lg bg-fondo p-3 text-sm text-muted">IA-05 seleccionó automáticamente: <strong>{routedAgent?.nombre||result.routedTo}</strong> ({result.routedTo}) · Confianza {Math.round((result.routingConfidence||0)*100)}%</p>}<button type="button" className="text-turquesa underline" onClick={async()=>{try{await navigator.clipboard.writeText(result.answer)}catch{void notifyError('No se pudo copiar la respuesta')}}}>Copiar respuesta</button><p className="whitespace-pre-wrap break-words">{result.answer}</p>{result.sources?.map(s=><p key={s.ref} className="text-sm text-muted">[{s.ref}] {s.nombre}{s.pagina?' · Página '+s.pagina:''}</p>)}<p className="text-muted text-sm">Ejecución #{result.ejecucion_id} · {result.model||'Recuperación local'}{result.routerEjecucionId?` · Enrutador #${result.routerEjecucionId}`:''}</p></section>}
  {hasPermission('ia.rag')&&<DrivePanel canSync={hasPermission('integraciones.gestionar')}/>}
  {hasPermission('ia.historial')&&<details className={box}><summary className="text-xl font-bold cursor-pointer">Mis ejecuciones ({history.length})</summary>{history.length===0?<p>Sin ejecuciones.</p>:history.map(h=><div className="border-b border-borde pb-2" key={h.id}>#{h.id} · {h.nombre} · {h.estado} · {h.proveedor} · {h.modelo} · {h.duracion_ms??'—'} ms</div>)}</details>}
 </div>;
}
