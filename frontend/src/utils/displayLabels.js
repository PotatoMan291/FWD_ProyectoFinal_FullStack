const labels = {
  administrador: 'Administrador', funcionario: 'Funcionario', jefatura: 'Jefatura',
  usuarios: 'Usuarios', roles: 'Roles', catalogos: 'Catálogos', auditoria: 'Auditoría',
  nombre: 'Nombre', correo: 'Correo electrónico', password: 'Contraseña', activo: 'Estado',
  personas: 'Personas', expedientes: 'Expedientes', tramites: 'Trámites',
  predios: 'Predios', censos: 'Censos', documentos: 'Documentos', concesiones: 'Concesiones',
  seed_demo: 'Carga de demostración', crear_usuario: 'Creación de usuario',
  estado_usuario: 'Cambio de estado de usuario', asignar_rol: 'Asignación de rol',
  editar_catalogo: 'Edición de catálogo', crear_catalogo: 'Creación de catálogo',
  editar_perfil: 'Edición de perfil', cambiar_estado: 'Cambio de estado',
  crear: 'Creación de registro', actualizar: 'Actualización de registro',
  sincronizar: 'Sincronización', resolver_baja: 'Resolución de solicitud de baja',
  solicitante: 'Solicitante', activo: 'Activo', inactivo: 'Inactivo',
  pendiente: 'Pendiente', recibido: 'Recibido', observado: 'Observado', vencido: 'Vencido',
  archivado: 'Archivado', 'documentacion completa': 'Documentación completa',
  distritos: 'Distritos', tipos_tramite: 'Tipos de trámite',
  categorias_documento: 'Categorías de documento', estados_tramite: 'Estados de trámite',
  'usuarios.gestionar': 'Administrar usuarios', 'roles.gestionar': 'Administrar roles',
  'catalogos.gestionar': 'Administrar catálogos', 'predios.leer': 'Consultar predios',
  'predios.gestionar': 'Gestionar predios', 'personas.leer': 'Consultar personas',
  'personas.gestionar': 'Gestionar personas', 'censos.leer': 'Consultar censos',
  'censos.gestionar': 'Gestionar censos', 'expedientes.leer': 'Consultar expedientes',
  'expedientes.gestionar': 'Gestionar expedientes', 'documentos.leer': 'Consultar documentos',
  'documentos.gestionar': 'Gestionar documentos', 'tramites.leer': 'Consultar trámites',
  'tramites.gestionar': 'Gestionar trámites', 'seguimiento.leer': 'Consultar seguimiento',
  'seguimiento.gestionar': 'Gestionar seguimiento', 'concesiones.leer': 'Consultar concesiones',
  'concesiones.gestionar': 'Gestionar concesiones', 'mapas.leer': 'Consultar mapas',
  'planes.leer': 'Consultar planes reguladores', 'reportes.leer': 'Consultar reportes',
  'reportes.exportar': 'Exportar reportes', 'auditoria.leer': 'Consultar auditoría',
  'ia.rag': 'Asistente normativo', 'ia.publico': 'Asistente de información pública',
  'ia.revision': 'Revisión documental', 'ia.redaccion': 'Redacción administrativa',
  'ia.analisis': 'Análisis administrativo', 'ia.historial': 'Consultar historial de IA',
  'integraciones.gestionar': 'Gestionar integraciones', 'gobernanza.gestionar': 'Gestionar gobernanza',
  'portal.consultar': 'Consultar expedientes autorizados', 'portal.documentos': 'Aportar documentos',
  'perfil.gestionar': 'Gestionar perfil', 'notificaciones.leer': 'Consultar notificaciones',
};
export function displayLabel(value) {
  if (value == null || value === '') return '—';
  const raw = String(value);
  const key = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (Object.hasOwn(labels, key)) return labels[key];
  return raw.replace(/[_\.]+/g, ' ').replace(/\s+/g, ' ').trim()
    .replace(/\b\p{L}/gu, c => c.toLocaleUpperCase('es-CR'));
}
