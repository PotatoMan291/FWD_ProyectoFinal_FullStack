const router=require('express').Router();
const {timingSafeEqual}=require('node:crypto');
const service=require('../services/workflows.service');
const rateLimit=require('express-rate-limit');
router.use(rateLimit({windowMs:60000,limit:15}));
router.post('/:code',async(req,res,next)=>{const key=process.env.N8N_WORKFLOW_KEY||'',given=req.get('X-Workflow-Key')||'';if(key.length<32||Buffer.byteLength(key)!==Buffer.byteLength(given)||!timingSafeEqual(Buffer.from(key),Buffer.from(given)))return res.status(401).json({success:false,message:'Credencial de automatización inválida'});if(!['WF-01','WF-02','WF-03'].includes(req.params.code))return res.sendStatus(404);try{res.json({success:true,data:await service.run(req.params.code)});}catch(e){next(e);}});
module.exports=router;
