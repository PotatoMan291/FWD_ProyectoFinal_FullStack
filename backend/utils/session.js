const { verifyToken } = require('./jwt');
const name = 'sig_zmt_session';
const options = () => ({ httpOnly:true, secure:process.env.NODE_ENV==='production', sameSite:'strict', path:'/api' });
function read(req) {
  const matches=(req.headers.cookie||'').split(';').map(x=>x.trim()).filter(x=>x.startsWith(name+'='));
  return matches.length===1 ? matches[0].slice(name.length+1) : null;
}
function set(res,token){const {exp}=verifyToken(token);res.cookie(name,token,{...options(),maxAge:Math.max(0,exp*1000-Date.now())});}
function clear(res){res.clearCookie(name,options());}
function csrf(req,res,next){
 if(['GET','HEAD','OPTIONS'].includes(req.method))return next();
 const origins=(process.env.CLIENT_URL||'http://localhost:5173').split(',').map(x=>x.trim());
 if(req.get('X-SIG-CSRF')!=='1'||(req.get('Origin')&&!origins.includes(req.get('Origin'))))return res.status(403).json({success:false,message:'Origen o protección CSRF inválidos'});
 // Los navegadores no permiten que un sitio ajeno envíe esta cabecera sin preflight autorizado.
 next();
}
module.exports={name,read,set,clear,csrf};
