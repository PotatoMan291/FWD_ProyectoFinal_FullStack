const router=require('express').Router();
const {authenticate,authorizePermissions:p}=require('../middlewares/auth.middleware');
const c=require('../controllers/followup.controller');
router.use(authenticate);
for(const r of ['censos','tecnica','concejo','planificacion']){const scope=r==='censos'?'censos':'seguimiento';const base='/'+r;router.get(base,p(scope+'.leer'),c.list(r));router.get(base+'/catalogos',p(scope+'.leer'),c.catalogs(r));router.get(base+'/relaciones/:id',p(scope+'.leer',...(r==='censos'?['personas.leer','documentos.leer']:['documentos.leer'])),c.related(r));router.get(base+'/:id',p(scope+'.leer'),c.detail(r));router.post(base,p(scope+'.gestionar'),c.create(r));router.put(base+'/:id',p(scope+'.gestionar'),c.update(r));}
router.post('/censos/:id/personas',p('censos.gestionar','personas.leer'),c.attach('personas'));
router.post('/censos/:id/documentos',p('censos.gestionar','documentos.leer'),c.attach('documentos'));
module.exports=router;
