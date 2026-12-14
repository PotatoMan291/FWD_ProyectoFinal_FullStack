import {useEffect,useState} from 'react';
import api from '../../services/api';
import {notifySuccess,notifyError} from '../../components/ui/Feedback';
import {Field,primaryClass} from '../../components/territorial/Fields';
export default function ManagementPanel({data,refresh}){
 const [users,setUsers]=useState([]),[busy,setBusy]=useState(false),[error,setError]=useState(''),[form,setForm]=useState({responsable_id:data.responsable_id||'',fecha_limite:data.fecha_limite||'',observaciones:data.observaciones||''});
 useEffect(()=>{let live=true;api.get('/administrativo/responsables').then(r=>{if(live)setUsers(Array.isArray(r.data.data)?r.data.data:[])}).catch(()=>{if(live)setError('No se pudieron consultar responsables. Recargá la página.')});return()=>{live=false}},[]);
 async function save(e){e.preventDefault();setBusy(true);try{await api.patch(`/administrativo/tramites/${data.id}/gestion`,form);await refresh();await notifySuccess()}catch(e){await notifyError(e.response?.data?.message||'No se pudo actualizar')}finally{setBusy(false)}}
 return <section className="bg-white border border-borde rounded-xl p-4 space-y-3"><h2 className="text-xl font-semibold">Gestión interna</h2><p className="text-muted text-sm">Reasignación, plazo y observaciones no visibles al solicitante.</p>{error&&<p role="alert">{error}</p>}<form onSubmit={save} className="space-y-3">{[{key:'responsable_id',label:'Responsable',required:true,options:users.map(u=>({value:u.id,label:u.nombre}))},{key:'fecha_limite',label:'Fecha límite',type:'date'},{key:'observaciones',label:'Observaciones internas',type:'textarea',max:4000}].map(f=><Field key={f.key} field={f} value={form[f.key]} onChange={(k,v)=>setForm(old=>({...old,[k]:v}))}/>)}<button disabled={busy||!users.length} className={primaryClass}>{busy?'Guardando...':'Actualizar gestión'}</button></form></section>
}
