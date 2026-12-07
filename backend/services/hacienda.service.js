const {fail}=require('./groq.service');
async function exchange(){let r;try{r=await fetch('https://api.hacienda.go.cr/indicadores/tc/dolar',{signal:AbortSignal.timeout(8000),headers:{Accept:'application/json'}});if(!r.ok)throw Error();const d=await r.json();for(const k of ['compra','venta'])if(!Number.isFinite(d[k]?.valor)||d[k].valor<=0||typeof d[k].fecha!=='string')throw Error();return {compra:d.compra,venta:d.venta,fuente:'Ministerio de Hacienda de Costa Rica'};}catch{fail(502,'No fue posible consultar Hacienda. Intente nuevamente.','HACIENDA');}}
module.exports={exchange};
