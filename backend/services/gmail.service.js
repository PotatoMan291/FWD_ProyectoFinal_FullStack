const required=['GMAIL_CLIENT_ID','GMAIL_CLIENT_SECRET','GMAIL_REFRESH_TOKEN','GMAIL_SENDER','GOV_DEMO_EMAIL'];
function configured(){return required.every(k=>Boolean(process.env[k]));}
async function sendMail(to,subject,body){
 if(!configured()||to.toLowerCase()!==process.env.GOV_DEMO_EMAIL.trim().toLowerCase())throw Error('Correo de prueba no autorizado o Gmail sin configurar');
 const sender=process.env.GMAIL_SENDER;
 if(!/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(sender)||!/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(to))throw Error('Correo inválido');
 const token=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({client_id:process.env.GMAIL_CLIENT_ID,client_secret:process.env.GMAIL_CLIENT_SECRET,refresh_token:process.env.GMAIL_REFRESH_TOKEN,grant_type:'refresh_token'}),signal:AbortSignal.timeout(10000)});
 if(!token.ok)throw Error('Gmail OAuth no disponible');
 const data=await token.json(); if(!data.access_token)throw Error('Gmail OAuth sin token');
 const raw=Buffer.from([`From: ${sender}`,`To: ${to}`,`Subject: ${subject}`,'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',Buffer.from(body).toString('base64').match(/.{1,76}/g).join('\r\n')].join('\r\n')).toString('base64url');
 const response=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',{method:'POST',headers:{Authorization:`Bearer ${data.access_token}`,'Content-Type':'application/json'},body:JSON.stringify({raw}),signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw Error(`Gmail HTTP ${response.status}`);
 const result=await response.json();if(!result.id)throw Error('Gmail sin confirmación');return result.id;
}
const sendResolution=(to,id,body)=>sendMail(to,`SIG-ZMT - Resolucion de solicitud ${id}`,body);
const sendRecovery=(to,body)=>sendMail(to,'SIG-ZMT - Recuperacion de contrasena',body);
const sendWorkflow=to=>sendMail(to,'SIG-ZMT - Nueva notificacion de demostracion','Tenes una nueva notificacion en el prototipo academico SIG-ZMT. Ingresa al sistema para consultarla. Este correo no constituye una comunicacion municipal oficial.');
module.exports={configured,sendResolution,sendRecovery,sendWorkflow};
