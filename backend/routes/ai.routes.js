const router=require('express').Router();const {authenticate,authorizePermissions:p}=require('../middlewares/auth.middleware');const {rateLimit}=require('express-rate-limit');const s=require('../services/ai.service');const {q}=require('../services/agents/data');const {exchange}=require('../services/hacienda.service');
const handle=fn=>async(req,res,next)=>{try{res.set('Cache-Control','no-store');res.json({success:true,data:await fn(req)});}catch(e){if(e.status)return res.status(e.status).json({success:false,message:e.message});next(e);}};
router.use(authenticate);
router.get('/agentes',handle(r=>s.catalog(r.user)));
router.get('/expedientes',p('ia.revision','expedientes.leer'),handle(()=>q("SELECT id,codigo FROM expedientes WHERE codigo LIKE 'DEMO-S6-%' ORDER BY codigo LIMIT 100")));
router.get('/historial',p('ia.historial'),handle(r=>q('SELECT e.id,a.nombre,e.estado,e.modelo,e.proveedor,e.duracion_ms,e.tokens_entrada,e.tokens_salida,e.error_codigo,e.created_at FROM ejecuciones_ia e JOIN agentes_ia a ON a.id=e.agente_id WHERE e.usuario_id=:id ORDER BY e.id DESC LIMIT 100',{id:r.user.id})));
router.post('/agentes/:code',rateLimit({windowMs:60000,limit:5,keyGenerator:r=>String(r.user.id),standardHeaders:true,legacyHeaders:false}),handle(r=>s.execute(r.user,r.params.code,r.body||{})));
router.get('/tipo-cambio',p('concesiones.leer'),handle(exchange));
module.exports=router;
