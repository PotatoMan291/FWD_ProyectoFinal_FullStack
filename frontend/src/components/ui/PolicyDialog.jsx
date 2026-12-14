import {useEffect,useRef} from 'react';
import {X} from 'lucide-react';
export default function PolicyDialog({policy,onClose}){
 const dialog=useRef(null),closeRef=useRef(null);
 useEffect(()=>{const node=dialog.current;if(!node)return;node.showModal();closeRef.current?.focus();const close=()=>onClose?.();node.addEventListener('close',close);return()=>{node.removeEventListener('close',close);if(node.open)node.close();};},[onClose]);
 return <dialog ref={dialog} aria-labelledby="policy-dialog-title" className="sig-policy-dialog w-[min(92vw,760px)] max-h-[85vh] rounded-2xl p-0 shadow-2xl backdrop:bg-black/60">
  <div className="flex items-start justify-between gap-4 border-b border-borde p-5"><div><h2 id="policy-dialog-title" className="text-xl font-bold">{policy.titulo}</h2><p className="text-sm text-muted mt-1">Versión {policy.version}</p></div><button ref={closeRef} type="button" onClick={()=>dialog.current?.close()} aria-label="Cerrar política" className="rounded-lg p-2 hover:bg-fondo"><X size={20}/></button></div>
  <div className="p-5 overflow-y-auto max-h-[65vh]"><p className="whitespace-pre-wrap text-sm leading-7">{policy.contenido}</p></div>
  <div className="border-t border-borde p-4 flex justify-end"><button type="button" onClick={()=>dialog.current?.close()} className="rounded-lg bg-turquesa text-white px-4 py-2">Cerrar</button></div>
 </dialog>;
}
