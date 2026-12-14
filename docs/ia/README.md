# SIG-ZMT — Sprint 8: agentes y API externa

Prototipo académico: únicamente datos ficticios o públicos. No introducir datos personales. Groq procesa las entradas externamente. No se almacenan textos completos en ejecuciones_ia, solo longitud, estado, modelo, tokens y duración. El operador revisa toda salida; no hay acciones autónomas ni aprobación jurídica.

| Agente | Rol | Entrada | Salida | Protección |
|---|---|---|---|---|
| IA-01 | Consulta RAG | Pregunta + fragmentos de fuentes demo | Respuesta con referencias numeradas o abstención | ia.rag; recuperación lexical; evidencia no confiable; fuentes listadas separadamente |
| IA-02 | Revisión documental | Expediente DEMO-S6, checklist, conteos, texto ficticio y versión PDF opcional | Faltantes y observaciones | ia.revision; expediente demo; documentos.leer para PDF; confirmación de uso ficticio o público; no valida jurídicamente |
| IA-03 | Redacción | Solicitud ficticia | Borrador administrativo | ia.redaccion; campos pendientes; sin envío ni firma automática |
| IA-04 | Análisis | Pregunta, expediente demo opcional y conteos agregados demo | Interpretación y recomendaciones | ia.analisis; sin nombres ni identificaciones extraídos de BD |
| IA-05 | Enrutador inteligente | Consulta de hasta 5000 caracteres | Clasificación IA-01..04 y ejecución del destino autorizado | No es un agente ejecutor autónomo; requiere al menos un permiso de agente destino, confianza mínima 0.55, registra enrutador y destino por separado; no modifica permisos ni aprueba trámites |

Proveedor: Groq REST, modelo configurable GROQ_MODEL (predeterminado openai/gpt-oss-20b, verificar disponibilidad en Groq Console). Todos los agentes requieren JWT en cookie HttpOnly y permiso individual, confirmación de uso ficticio, máximo 5000 caracteres, límite de 5 ejecuciones/minuto por usuario y timeout de 45 segundos. Registro de ejecución antes de llamar al proveedor; actualización de estado y duración al finalizar. Las solicitudes inválidas o no autorizadas no crean ejecuciones. El RAG usa coincidencias léxicas, no embeddings; las citas generadas requieren revisión. Fuentes iniciales sintéticas más documentos de Drive; por defecto estos últimos son internos y solo se exponen a solicitantes si `DRIVE_PUBLIC_KNOWLEDGE=true` para una carpeta revisada como pública. Verificar vigencia de fuentes legales. IA-02 extrae texto de una versión PDF opcional (máx. 5 MB, 20 primeras páginas y 18.000 caracteres, sin OCR). Se envía texto autorizado a Groq; no se garantiza exhaustividad ni validez jurídica.

API Hacienda: GET https://api.hacienda.go.cr/indicadores/tc/dolar, backend services/hacienda.service.js; timeout 8 segundos, validación de respuesta y error controlado. Conversor en Concesiones > Avalúos, informativo de montos USD a CRC a tasa de venta; no altera montos administrativos. No requiere clave.

## Configuración
Agregar en backend/.env (y variables Render cuando se despliegue): GROQ_API_KEY, GROQ_MODEL, ENABLE_DEMO_AI=true. Mantener ALLOW_DEMO_SEED=true y NODE_ENV=development solo para seeder local. No subir secretos.
Desde backend: npm pkg set "scripts.db:seed:ia=node scripts/seedAiDemo.js"; npm run db:seed:ia. Desde frontend: npm run build. Probar IA-01..IA-05 como administrador, luego jefatura según sus permisos. Solicitante solo ve IA-01 y las fuentes con `acceso_publico=true`; el backend filtra la recuperación, y bloquea expedientes, PDF, Drive e historial. Ejecutar `npm test -- --runInBand tests/ai-router.test.js`. No se modifica autenticación en este incremento. No ejecutar sobre datos institucionales reales.

## Enrutador y RAG público — Sprint 18
Aplicar `database/migrations/006_sprint18_ai_public_router.sql` en bases existentes. La migración crea `ia.publico`, lo asigna al rol solicitante, agrega `fuentes_conocimiento.acceso_publico` y registra IA-05. Las fuentes `demo_ia` quedan marcadas públicas. Las fuentes Drive permanecen privadas por defecto; solo se marcan públicas si la carpeta fue revisada y se configura `DRIVE_PUBLIC_KNOWLEDGE=true` en el backend antes de sincronizarla. Sin esa variable, el contenido de Drive queda restringido a agentes internos.

El enrutador utiliza Groq para obtener un JSON con agente y confianza. Solo acepta IA-01..IA-04 y confianza de 0.55 o superior. Luego verifica el permiso específico del agente elegido y ejecuta el servicio ya existente. No hay ejecución de herramientas arbitrarias ni acciones de negocio. La selección IA-02 requiere expediente de demostración. Cada intento de enrutamiento y cada ejecución destino tienen filas separadas en `ejecuciones_ia`.

El solicitante solo puede invocar IA-01 mediante `ia.publico`; su consulta RAG añade un filtro SQL obligatorio `acceso_publico IS TRUE`. No se exponen fuentes, expedientes, documentos privados, Drive, ni historial interno. No cargar documentos con datos personales reales en fuentes públicas. La confirmación del formulario no sustituye el control de acceso del backend.
