const router=require('express').Router();
const {authenticate,authorizePermissions}=require('../middlewares/auth.middleware');
const c=require('../controllers/territorial.controller');
router.use(authenticate);
router.get('/catalogos',authorizePermissions('predios.leer'),c.catalogs);
for(const r of ['predios','personas']){
  router.get('/'+r,authorizePermissions(r+'.leer'),c.list(r));
  router.get('/'+r+'/:id',authorizePermissions(r+'.leer'),c.detail(r));
  router.post('/'+r,authorizePermissions(r+'.gestionar'),c.create(r));
  router.put('/'+r+'/:id',authorizePermissions(r+'.gestionar'),c.update(r));
}
router.get('/predios/:id/personas',authorizePermissions('predios.leer','personas.leer'),c.links);
router.post('/predios/:id/personas',authorizePermissions('predios.gestionar','personas.gestionar'),c.link);
router.patch('/predios/:id/personas/:linkId/finalizar',authorizePermissions('predios.gestionar','personas.gestionar'),c.closeLink);
router.get('/predios/:id/clasificaciones',authorizePermissions('predios.leer'),c.classifications);
router.post('/predios/:id/clasificaciones',authorizePermissions('predios.gestionar'),c.classify);
module.exports=router;
