const router=require('express').Router();
const rateLimit=require('express-rate-limit');
const s=require('../services/recovery.service');
const h=fn=>async(req,res,next)=>{try{res.json({success:true,data:await fn(req.body)});}catch(e){if(e.status)return res.status(e.status).json({success:false,message:e.message});next(e);}};
router.use(rateLimit({windowMs:15*60*1000,limit:5,standardHeaders:true,legacyHeaders:false}));
router.post('/solicitar',h(s.request));router.post('/restablecer',h(s.reset));
module.exports=router;
