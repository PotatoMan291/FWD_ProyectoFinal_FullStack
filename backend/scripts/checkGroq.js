require('dotenv').config({quiet:true});
const {generate,model}=require('../services/groq.service');
(async()=>{
 try{
  if(!process.env.GROQ_API_KEY)throw new Error('GROQ_API_KEY no configurada');
  const r=await fetch('https://api.groq.com/openai/v1/models',{headers:{Authorization:`Bearer ${process.env.GROQ_API_KEY}`},signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw new Error(`Listado de modelos: HTTP ${r.status}`);
  const data=await r.json();
  console.log('Modelos disponibles:',data.data?.map(m=>m.id).join('\n'));
  if(!data.data?.some(m=>m.id===model()))throw new Error(`Modelo no disponible: ${model()}`);
  const result=await generate('Responde brevemente con OK.',{test:'Prueba ficticia'});
  console.log('Generación correcta:',result.model,result.answer);
 }catch(e){console.error(e.message);process.exitCode=1;}
})();
