const { DataTypes: D } = require('sequelize');
const sequelize = require('../config/database');
const str = n => D.STRING(n);
const define = (name, tableName, fields, timestamps = true) => sequelize.define(name, {
  id: { type: D.INTEGER, primaryKey: true, autoIncrement: true }, ...fields
}, { tableName, timestamps, underscored: true });
const Distrito = define('Distrito','distritos',{nombre:str(100),activo:D.BOOLEAN},false);
const Persona = define('Persona','personas',{tipo_identificacion:str(30),identificacion:str(30),nombre:str(100),apellidos:str(150),correo:str(254),telefono:str(30),direccion:D.TEXT,activo:{type:D.BOOLEAN,defaultValue:true}});
const Predio = define('Predio','predios',{codigo:str(50),distrito_id:D.INTEGER,sector:str(150),isla:str(100),ubicacion:D.TEXT,area_m2:D.DECIMAL(14,2),linderos:D.TEXT,referencia_catastral:str(100),uso_actual:str(150),latitud:D.DECIMAL(10,7),longitud:D.DECIMAL(10,7),observaciones:D.TEXT,activo:{type:D.BOOLEAN,defaultValue:true},creado_por:D.INTEGER});
const Vinculo = define('Vinculo','predio_personas',{predio_id:D.INTEGER,persona_id:D.INTEGER,condicion:str(50),fecha_inicio:D.DATEONLY,fecha_fin:D.DATEONLY,observaciones:D.TEXT});
const Regimen = define('Regimen','regimenes_juridicos',{nombre:str(150),descripcion:D.TEXT,activo:D.BOOLEAN},false);
const Clasificacion = define('Clasificacion','clasificaciones_predio',{predio_id:D.INTEGER,regimen_id:D.INTEGER,documento_id:D.INTEGER,fundamento:D.TEXT,referencia_acto:str(150),fecha_validacion:D.DATEONLY,funcionario_id:D.INTEGER,created_at:{type:D.DATE,defaultValue:D.NOW}},false);
Predio.belongsTo(Distrito,{foreignKey:'distrito_id',as:'distrito'});
Vinculo.belongsTo(Persona,{foreignKey:'persona_id',as:'persona'});
Clasificacion.belongsTo(Regimen,{foreignKey:'regimen_id',as:'regimen'});
module.exports={Distrito,Persona,Predio,Vinculo,Regimen,Clasificacion};
