const {generate}=require('../groq.service');
module.exports=async({text})=>generate('Redacta un borrador administrativo con encabezado BORRADOR NO OFICIAL, asunto, cuerpo y campos [POR COMPLETAR] para datos faltantes. No inventes acuerdos, fechas, firmas ni fundamentos legales.',{solicitud:text});
