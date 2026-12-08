BEGIN;
CREATE TABLE IF NOT EXISTS baja_notificaciones_pendientes (
 solicitud_id integer PRIMARY KEY REFERENCES solicitudes_baja(id),
 destinatario_cifrado text NOT NULL,
 expira_at timestamptz NOT NULL DEFAULT now()+interval '7 days',
 intentos integer NOT NULL DEFAULT 0,
 ultimo_intento timestamptz,
 estado varchar(20) NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','enviando','error'))
);
ALTER TABLE baja_notificaciones_pendientes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON baja_notificaciones_pendientes FROM PUBLIC, anon, authenticated, service_role;
-- Las versiones previas y sus consentimientos se conservan.
INSERT INTO politicas(tipo,version,titulo,contenido,fecha_publicacion,activa) VALUES
('privacidad','demo-2.0','Política de privacidad — SIG-ZMT', $p$1. Responsable y alcance. SIG-ZMT es un prototipo académico desarrollado por Andrés Pérez Leiva para FWD Costa Rica; no es un servicio oficial de la Municipalidad de Puntarenas. Utilice datos ficticios; para probar notificaciones, únicamente un correo propio autorizado.
2. Datos y finalidad. Se tratan nombre, correo, hash de contraseña, rol, consentimiento, actividad de acceso, datos ficticios de predios, personas, trámites, documentos y registros de auditoría para autenticación, control de acceso, demostración administrativa y evaluación académica. No se solicitan datos sensibles reales.
3. Terceros. Vercel y Render alojan la aplicación; Supabase almacena datos y archivos; Groq procesa exclusivamente consultas y contexto ficticio o público para generar asistencia; Hacienda proporciona tipos de cambio sin recibir datos personales de expedientes; n8n ejecuta automatizaciones; Gmail, si se configura, envía resoluciones a un buzón de prueba autorizado. No se debe enviar información personal real a los agentes. Los proveedores pueden procesar datos fuera de Costa Rica bajo sus propias condiciones.
4. Protección. Se emplean HTTPS en producción, cookies HttpOnly, control de roles, protección CSRF, hash de contraseña, almacenamiento privado y trazabilidad. Ninguna medida garantiza seguridad absoluta. No se publican credenciales.
5. Conservación. Los datos de cuenta se mantienen mientras sean necesarios para la demostración. Al resolver una baja se suprimen credenciales y se sustituyen identificadores directos de la cuenta, se revocan accesos y se conservan solo registros de trazabilidad y aquellos registros administrativos cuya conservación se justifique individualmente. La pseudonimización no equivale a anonimización irreversible. El destinatario de una notificación pendiente se cifra y tiene un plazo operativo de siete días; debe purgarse al vencer o al enviar. Copias de seguridad y registros históricos requieren revisión y purga separadas. No se afirma un plazo legal universal; para uso real se requiere una política de retención aprobada.
6. Derechos. La persona puede solicitar acceso, rectificación o supresión de sus datos y ejercer los derechos contemplados por la Ley 8968. En el perfil puede solicitar baja previa reautenticación; para otras solicitudes o aclaraciones, contacte al responsable del prototipo por el canal académico acordado. La resolución explica el tratamiento y la conservación. La demostración no sustituye los canales oficiales ni limita el ejercicio de derechos ante la autoridad competente.
7. Cambios. Las versiones de las políticas y la aceptación se registran; si se actualizan, el perfil permite aceptar la versión vigente. Antes de cualquier uso institucional se requieren revisión jurídica, contacto institucional, plazos específicos y evaluación de proveedores.$p$,now(),true),
('terminos','demo-2.0','Términos y condiciones — SIG-ZMT',$p$1. Uso académico. SIG-ZMT es un prototipo no oficial; no presenta, concede, deniega ni resuelve trámites reales. Los datos, documentos y montos son ficticios, salvo datos públicos de referencia y un correo propio para probar notificaciones.
2. Cuenta. El usuario debe mantener sus credenciales bajo reserva, usar exclusivamente su cuenta y respetar las autorizaciones. El registro no concede acceso automático a expedientes. Está prohibido intentar acceder a registros ajenos, alterar evidencias, introducir datos de terceros o abusar de las APIs.
3. Responsabilidades. Las personas usuarias revisan la información antes de utilizarla. El prototipo puede sufrir fallos, interrupciones o cambios. Los procedimientos y requisitos de demostración no constituyen normativa oficial ni asesoría jurídica. No se realizan pagos reales.
4. IA y APIs. Groq genera respuestas que pueden ser incorrectas o incompletas; ningún agente adopta decisiones jurídicas ni firma documentos. Se requiere revisión humana. Hacienda proporciona datos de referencia y no determina obligaciones municipales. No se permiten datos sensibles o reales en prompts.
5. Seguridad y privacidad. El sistema aplica controles por rol, registra operaciones y permite solicitar baja desde el perfil. La política de privacidad detalla tratamiento y conservación. La aceptación no implica renuncia a derechos legales.
6. Disponibilidad y cambios. Las funciones pueden modificarse durante el desarrollo académico. Las versiones de términos se conservan y se solicita aceptación expresa de las vigentes. Para uso institucional es necesaria una revisión previa y autorización del responsable competente.$p$,now(),true)
ON CONFLICT(tipo,version) DO NOTHING;
UPDATE politicas SET activa=false WHERE tipo IN ('privacidad','terminos') AND version='demo-1.0';
COMMIT;
