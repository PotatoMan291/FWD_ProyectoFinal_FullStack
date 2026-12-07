const db=require('../../config/database');
const {QueryTypes}=require('sequelize');
const {fail}=require('../groq.service');
const q=(sql,replacements={},transaction)=>db.query(sql,{replacements,transaction,type:QueryTypes.SELECT});
async function demoExp(id){if(!Number.isInteger(id)||id<1)fail(400,'Seleccione expediente de demostración','INPUT'); const [e]=await q("SELECT id,codigo FROM expedientes WHERE id=:id AND codigo LIKE 'DEMO-S6-%'",{id});if(!e)fail(404,'Expediente de demostración no disponible','NOT_FOUND');return e;}
module.exports={q,demoExp};
