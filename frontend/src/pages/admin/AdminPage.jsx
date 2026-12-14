import FlowPanel from './FlowPanel';
import {useEffect,useRef,useState} from 'react';
import api from '../../services/api';
import {Loading,notifySuccess,notifyError} from '../../components/ui/Feedback';
import {displayLabel} from '../../utils/displayLabels';
import Swal from 'sweetalert2';
const field='w-full rounded-lg border border-borde px-3 py-2 bg-transparent';
const btn='rounded-lg bg-turquesa text-white px-4 py-2 disabled:opacity-50';
const panel='rounded-xl border border-borde bg-white p-4 space-y-3';
const cats=['distritos','tipos_tramite','categorias_documento','estados_tramite'];
const empty={nombre:'',correo:'',password:'',rol:'funcionario'};
const asRows=value=>Array.isArray(value)?value:Array.isArray(value?.items)?value.items:[];
export default function AdminPage({audit=false}){
 const [tab,setTab]=useState(audit?'auditoria':'usuarios'),[cat,setCat]=useState(cats[0]),[rows,setRows]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[form,setForm]=useState(empty),[name,setName]=useState(''),[selected,setSelected]=useState(null),[before,setBefore]=useState(null),[loadedEndpoint,setLoadedEndpoint]=useState('');
 const requestId=useRef(0);
 const endpoint=tab==='catalogos'?`/gestion/catalogos/${cat}`:`/gestion/${tab}`;
 async function load(cursor=null){
  const current=++requestId.current;setError('');setRows(null);setLoadedEndpoint('');
  try{const r=await api.get(endpoint,{params:cursor?{before:cursor}:{}});if(current===requestId.current){setRows(asRows(r.data?.data));setBefore(cursor);setLoadedEndpoint(endpoint);}}
  catch(e){if(current===requestId.current){setError(e.response?.data?.message||'No se pudo cargar.');setRows([]);setLoadedEndpoint(endpoint);}}
 }
 useEffect(()=>{requestId.current++;setSelected(null);setName('');void load();return()=>{requestId.current++;};},[endpoint]);
 async function run(fn){setBusy(true);try{await fn();setForm(empty);setName('');setSelected(null);await load();await notifySuccess();}catch(e){await notifyError(e.response?.data?.message||'No se pudo completar.');}finally{setBusy(false);}}
 async function confirm(fn){const r=await Swal.fire({title:'¿Confirmar cambio?',text:'Puede invalidar las sesiones de la cuenta.',showCancelButton:true,confirmButtonText:'Confirmar',cancelButtonText:'Cancelar'});if(r.isConfirmed)await run(fn);}
 const safeRows=asRows(rows);
 return <section className="space-y-4"><h1 className="text-2xl font-bold">{audit?'Bitácora de auditoría':'Administración'}</h1>
 {!audit&&<nav className="flex flex-wrap gap-2">{['usuarios','roles','catalogos'].map(t=><button key={t} className={btn} disabled={tab===t||busy} onClick={()=>setTab(t)}>{displayLabel(t)}</button>)}</nav>}
 {tab==='usuarios'&&!audit&&<form className={panel} onSubmit={e=>{e.preventDefault();void run(()=>api.post(endpoint,form));}}><h2 className="font-bold">Crear cuenta interna</h2>{[['nombre','text'],['correo','email'],['password','password']].map(([k,type])=><label className="block" key={k}>{displayLabel(k)}<input className={field} required type={type} autoComplete={k==='password'?'new-password':undefined} minLength={k==='password'?12:undefined} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/></label>)}<label className="block">Rol<select className={field} value={form.rol} onChange={e=>setForm({...form,rol:e.target.value})}><option value="funcionario">Funcionario</option><option value="jefatura">Jefatura</option></select></label><button className={btn} disabled={busy}>Crear usuario</button></form>}
 {tab==='catalogos'&&!audit&&<div className={panel}><label>Catálogo<select className={field} value={cat} onChange={e=>setCat(e.target.value)}>{cats.map(c=><option key={c} value={c}>{displayLabel(c)}</option>)}</select></label>{cat==='estados_tramite'?<p>Estados protegidos para preservar las transiciones administrativas.</p>:<form className="space-y-2" onSubmit={e=>{e.preventDefault();void run(()=>selected?api.put(`${endpoint}/${selected}`,{nombre:name}):api.post(endpoint,{nombre:name}));}}><label className="block">{selected?'Editar nombre':'Nuevo nombre'}<input className={field} required value={name} onChange={e=>setName(e.target.value)}/></label><button className={btn} disabled={busy}>Guardar</button>{selected&&<button type="button" onClick={()=>{setSelected(null);setName('');}}>Cancelar</button>}</form>}</div>}
 {error?<div role="alert">{error} <button onClick={()=>load()}>Reintentar</button></div>:(!rows||loadedEndpoint!==endpoint)?<Loading/>:<div className={panel}>{safeRows.length===0&&<p>No hay registros.</p>}{safeRows.map((r,i)=><article key={r?.id??i} className="border-b border-borde pb-3 space-y-2 break-words">
 {tab==='auditoria'?<><p>#{r.id} · {displayLabel(r.accion)} · {displayLabel(r.entidad)} {r.entidad_id}</p><p className="text-sm">Usuario ID: {r.usuario_id??'Sistema'} · {r.created_at?new Date(r.created_at).toLocaleString('es-CR'):'—'}</p>{(r.datos_anteriores||r.datos_nuevos)&&<details><summary>Valores permitidos de auditoría</summary><pre className="whitespace-pre-wrap break-all text-xs">{JSON.stringify({antes:r.datos_anteriores,despues:r.datos_nuevos},null,2)}</pre></details>}</>:<><p className="font-semibold">{displayLabel(r?.nombre||'Registro sin nombre')} {typeof r?.activo==='boolean'?(r.activo?'· Activo':'· Inactivo'):''}</p>
 {tab==='usuarios'&&<><p>{r?.correo||'Sin correo'} · {displayLabel(r?.rol)}</p>{typeof r?.correo==='string'&&!r.correo.endsWith('@sig-zmt.example')&&!r.correo.endsWith('@deleted.invalid')&&r.rol!=='administrador'&&<div className="flex flex-wrap gap-2"><button className={btn} disabled={busy} onClick={()=>confirm(()=>api.patch(`${endpoint}/${r.id}/estado`,{activo:!r.activo}))}>{r.activo?'Desactivar':'Activar'}</button>{['funcionario','jefatura'].includes(r.rol)&&<button className={btn} disabled={busy} onClick={()=>confirm(()=>api.patch(`${endpoint}/${r.id}/rol`,{rol:r.rol==='funcionario'?'jefatura':'funcionario'}))}>Cambiar a {r.rol==='funcionario'?'jefatura':'funcionario'}</button>}</div>}</>}
 {tab==='roles'&&<details><summary>Permisos asignados</summary><ul className="list-disc pl-5 text-sm">{(Array.isArray(r?.permisos)?r.permisos:[]).map(p=><li key={p}>{displayLabel(p)}</li>)}</ul>{!Array.isArray(r?.permisos)&&<p className="text-muted text-sm">No se recibió una lista de permisos.</p>}</details>}
 {tab==='catalogos'&&cat!=='estados_tramite'&&<button className={btn} onClick={()=>{setSelected(r.id);setName(r.nombre||'');}}>Editar</button>}</>}</article>)}
 {tab==='catalogos'&&cat==='tipos_tramite'&&<FlowPanel tipos={safeRows}/>}
 {tab==='auditoria'&&<div className="flex gap-3"><button className={btn} disabled={!before} onClick={()=>load()}>Inicio</button><button className={btn} disabled={safeRows.length<100} onClick={()=>load(safeRows.at(-1)?.id)}>Anteriores</button></div>}</div>}</section>;
}
