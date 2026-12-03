import {ArrowLeft, LoaderCircle} from 'lucide-react';
import {Link} from 'react-router-dom';
import Swal from 'sweetalert2';
export function BackButton({to}) {return <Link to={to} className="inline-flex items-center gap-2 rounded-lg border border-borde bg-white px-4 py-2.5 font-semibold text-petroleo hover:bg-fondo"><ArrowLeft size={18}/>Volver al listado</Link>}
export function Loading({label='Cargando registros...'}) {return <div role="status" className="flex items-center justify-center gap-3 p-8 text-muted"><LoaderCircle aria-hidden="true" size={25} className="text-turquesa motion-safe:animate-spin"/>{label}</div>}
const theme=()=>({customClass:{popup:'sig-alert'},confirmButtonColor:'#187B89'});
export const notifySuccess=(text='Operación registrada correctamente.')=>Swal.fire({...theme(),icon:'success',title:'Operación exitosa',text,confirmButtonText:'Aceptar'});
export const notifyError=text=>Swal.fire({...theme(),icon:'error',title:'No se pudo completar',text,confirmButtonText:'Aceptar'});

export const notifyLogin=()=>Swal.fire({...theme(),icon:'success',title:'Inicio de sesión exitoso',text:'Bienvenido a SIG-ZMT.',confirmButtonText:'Continuar'});
export const notifyRegistration=()=>Swal.fire({...theme(),icon:'success',title:'Cuenta creada',text:'Ya puedes iniciar sesión.',confirmButtonText:'Aceptar'});
export const confirmLogout=()=>Swal.fire({...theme(),icon:'question',title:'¿Cerrar sesión?',text:'Deberás iniciar sesión nuevamente.',showCancelButton:true,confirmButtonText:'Sí, cerrar sesión',cancelButtonText:'Cancelar',focusCancel:true,returnFocus:false});
