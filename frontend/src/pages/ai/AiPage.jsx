import {useEffect,useState} from 'react';
import DrivePanel from './DrivePanel';
import api from '../../services/api';
import useAuth from '../../hooks/useAuth';
import {Loading,notifyError} from '../../components/ui/Feedback';
const box='bg-white border border-borde rounded-xl p-5 space-y-4';
const field='w-full border border-borde rounded-lg p-3 bg-white';
const button='bg-turquesa text-white rounded-lg px-4 py-3 disabled:opacity-50';
const examples={
 'IA-01':'¿Cuáles son los requisitos de la solicitud de concesión ficticia?',
 'IA-02':'Revisa el checklist de este expediente y señala requisitos pendientes.',
 'IA-03':'Redacta un oficio ficticio para solicitar subsanación documental.',
 'IA-04':'Analiza los estados de trámites y requisitos pendientes.',
 'IA-05':'Necesito revisar qué requisitos faltan en un trámite ficticio.'
};
export default function AiPage(){
 const {hasPermission,user}=useAuth();
 const applicant=user?.rol==='solicitante';
 const [agents,setAgents]=useState([]),[code,setCode]=useState(''),[text,setText]=useState(''),[exp,setExp]=useState(''),[pdfs,setPdfs]=useState([]),[version,setVersion]=useState(''),[exps,setExps]=useState([]),[confirmed,setConfirmed]=useState(false),[result,setResult]=useState(null),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[history,setHistory]=useState([]),[error,setError]=useState('');
 const historyLoad=()=>hasPermission('ia.historial')?api.get('/ia/historial').then(r=>setHistory(Array.isArray(r.data.data)?r.data.data:[])):Promise.resolve();
 useEffect(()=>{let live=true;Promise.all([
  api.get('/ia/agentes').then(r=>{if(live){const list=Array.isArray(r.data.data)?r.data.data:[];setAgents(list);setCode(list[0]?.codigo||'');}}),
  (!applicant&&(hasPermission('ia.revision')||hasPermission('ia.analisis')))?api.get('/ia/expedientes').then(r=>{if(live)setExps(Array.isArray(r.data.data)?r.data.data:[])}):Promise.resolve(),
  historyLoad()
 ]).catch(e=>{if(live)setError(e.response?.data?.message||'No fue posible cargar asistentes')}).finally(()=>{if(live)setLoading(false)});return()=>{live=false};},[]);
 const needsExp=code==='IA-02'||code==='IA-04'||(code==='IA-05'&&(hasPermission('ia.revision')||hasPermission('ia.analisis')));
 useEffect(()=>{setPdfs([]);setVersion('');if(!['IA-02','IA-05'].includes(code)||!exp||!hasPermission('documentos.leer'))return;let live=true;api.get(`/ia/expedientes/${exp}/pdfs`).then(r=>{if(live)setPdfs(Array.isArray(r.data.data)?r.data.data:[])}).catch(e=>{if(live)setError(e.response?.data?.message||'No se pudieron consultar PDF')});return()=>{live=false}},[code,exp]);
 async function run(e){
  e.preventDefault();setBusy(true);setResult(null);setError('');
  try{
   const r=await api.post('/ia/agentes/'+code,{text,confirmado:confirmed,expedienteId:needsExp&&exp?Number(exp):null,versionId:['IA-02','IA-05'].includes(code)&&version?Number(version):null});
   setResult(r.data.data);
  }catch(e){const msg=e.response?.data?.message||'No fue posible ejecutar el agente';setError(msg);void notifyError(msg);}
  finally{setBusy(false);historyLoad().catch(()=>{});}
 }
 const label=agents.find(a=>a.codigo===result?.routedTo)?.nombre;
 return <div className="space-y-5">
  <h1 className="text-3xl font-bold">Asistentes de inteligencia artificial</h1>
  {applicant?<p className="text-muted">Asistente público de orientación. Solo consulta fuentes marcadas como públicas o de demostración; no puede consultar expedientes, datos personales ni documentos privados. La respuesta es informativa y debe verificarse con un funcionario.</p>:<p className="text-muted">Uso académico. Utilice datos ficticios o información pública. Las respuestas requieren revisión humana.</p>}
  {loading?<Loading label="Cargando asistentes..."/>:<form className={box} onSubmit={run}>
   <fieldset disabled={busy}><legend className="font-semibold mb-2">{applicant?'Asistente disponible':'Elegí un asistente o dejá que el sistema clasifique la consulta'}</legend>
    <div className="grid sm:grid-cols-2 gap-2">{agents.map(a=><label key={a.codigo} className={`flex gap-2 items-start p-3 rounded-xl border cursor-pointer ${code===a.codigo?'border-turquesa ring-2 ring-turquesa/30':'border-borde'}`}><input type="radio" name="agente" value={a.codigo} checked={code===a.codigo} onChange={()=>{setCode(a.codigo);setExp('');setVersion('');setResult(null);setConfirmed(false)}}/><span><span className="block text-xs text-muted">{a.codigo}</span><span className="font-semibold">{a.nombre}</span>{a.codigo==='IA-05'&&<span className="block text-xs text-muted mt-1">Enruta a IA-01, IA-02, IA-03 o IA-04 según la intención y los permisos.</span>}</span></label>)}</div>
   </fieldset>
   {needsExp&&<label className="block">Expediente ficticio {code==='IA-02'?'(obligatorio)':'(si la consulta requiere revisar o analizar un expediente)'}<select required={code==='IA-02'} disabled={busy} className={field} value={exp} onChange={e=>{setExp(e.target.value);setVersion('');setConfirmed(false)}}><option value="">Seleccionar</option>{exps.map(x=><option key={x.id} value={x.id}>{x.codigo}</option>)}</select></label>}
   {['IA-02','IA-05'].includes(code)&&exp&&hasPermission('documentos.leer')&&<label className="block">PDF ficticio opcional<select className={field} value={version} disabled={busy} onChange={e=>{setVersion(e.target.value);setConfirmed(false)}}><option value="">Solo texto y checklist</option>{pdfs.map(v=><option key={v.version_id} value={v.version_id}>{v.titulo} · v{v.numero_version} · {v.nombre_archivo}</option>)}</select><small>Hasta 20 páginas y 18.000 caracteres, sin OCR. Verificá que el PDF no contenga datos personales.</small></label>}
   <label className="block">Consulta o texto<textarea className={field} rows={5} disabled={busy} maxLength={5000} required value={text} onChange={e=>setText(e.target.value)}/></label>
   <button type="button" className="text-turquesa underline" onClick={()=>setText(examples[code]||'')}>Usar ejemplo</button>
   <label className="flex gap-2"><input type="checkbox" required disabled={busy} checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>{applicant?'Confirmo que no incluyo datos personales ni información privada. La consulta se enviará a Groq para generar una orientación basada únicamente en fuentes públicas autorizadas.':'Confirmo que los datos son ficticios o públicos y autorizo su envío a Groq para esta consulta.'}</label>
   <button className={button} disabled={busy||!code||!confirmed}>{busy?'Consultando...':code==='IA-05'?'Clasificar y ejecutar automáticamente':'Ejecutar agente'}</button>
   {busy&&<Loading label={code==='IA-05'?'Clasificando la consulta y preparando el asistente...':'Generando respuesta...'}/>}
   {error&&<p role="alert" className="text-error">{error}</p>}
  </form>}
  {result&&<section className={box}><h2 className="text-xl font-bold">Respuesta para revisión humana</h2>{result.routedTo&&<p className="text-sm text-muted">Enrutado automáticamente a {result.routedTo} · {label||'Agente autorizado'} · Confianza {Math.round((result.routingConfidence||0)*100)}%</p>}<button type="button" className="text-turquesa underline" onClick={async()=>{try{await navigator.clipboard.writeText(result.answer)}catch{void notifyError("No se pudo copiar la respuesta")}}}>Copiar respuesta</button><p className="whitespace-pre-wrap break-words">{result.answer}</p>{result.sources?.map(s=><p key={s.ref}>[{s.ref}] {s.nombre}{s.pagina?' · Página '+s.pagina:''}</p>)}<p className="text-muted text-sm">Ejecución #{result.ejecucion_id} · {result.model||'Recuperación local'}{result.routerEjecucionId?` · Enrutador #${result.routerEjecucionId}`:''}</p></section>}
  {hasPermission('ia.rag')&&<DrivePanel canSync={hasPermission('integraciones.gestionar')}/>}
  {hasPermission('ia.historial')&&<details className={box}><summary className="text-xl font-bold cursor-pointer">Mis ejecuciones ({history.length})</summary>{history.length===0?<p>Sin ejecuciones.</p>:history.map(h=><div className="border-b border-borde pb-2" key={h.id}>#{h.id} · {h.nombre} · {h.estado} · {h.proveedor} · {h.modelo} · {h.duracion_ms??'—'} ms</div>)}</details>}
 </div>;
}
