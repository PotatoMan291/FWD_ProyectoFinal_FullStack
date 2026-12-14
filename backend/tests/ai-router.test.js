jest.mock('../services/agents/data',()=>({q:jest.fn()}));
jest.mock('../services/groq.service',()=>({model:()=> 'test-model',fail:(status,message,code)=>{throw Object.assign(new Error(message),{status,code});},generate:jest.fn()}));
jest.mock('../services/agents/rag.agent',()=>jest.fn(async()=>({answer:'respuesta pública',sources:[]})));
jest.mock('../services/agents/revision.agent',()=>jest.fn(async()=>({answer:'revisión',sources:[]})));
jest.mock('../services/agents/redaccion.agent',()=>jest.fn(async()=>({answer:'borrador',sources:[]})));
jest.mock('../services/agents/analisis.agent',()=>jest.fn(async()=>({answer:'análisis',sources:[]})));
const {q}=require('../services/agents/data');
const {generate}=require('../services/groq.service');
const rag=require('../services/agents/rag.agent');
const revision=require('../services/agents/revision.agent');
const {catalog,execute}=require('../services/ai.service');
let nextId=1;
beforeEach(()=>{process.env.ENABLE_DEMO_AI='true';jest.clearAllMocks();nextId=1;q.mockImplementation(async(sql)=>{if(sql.includes('SELECT codigo FROM agentes_ia'))return ['IA-01','IA-02','IA-03','IA-04','IA-05'].map(codigo=>({codigo}));if(sql.includes('SELECT id FROM agentes_ia'))return [{id:1}];if(sql.includes('INSERT INTO ejecuciones_ia'))return [{id:nextId++}];return [];});});
test('solicitante únicamente ve el asistente RAG público y no el enrutador',async()=>{
 const list=await catalog({rol:'solicitante',permisos:['ia.publico']});
 expect(list.map(x=>x.codigo)).toEqual(['IA-01']);
});
test('solicitante no puede invocar revisión documental aunque manipule el endpoint',async()=>{
 await expect(execute({id:7,rol:'solicitante',permisos:['ia.publico']},'IA-02',{text:'revisar',confirmado:true}))
  .rejects.toMatchObject({status:403});
 expect(revision).not.toHaveBeenCalled();
});
test('RAG de solicitante solicita únicamente fuentes marcadas públicas',async()=>{
 await execute({id:7,rol:'solicitante',permisos:['ia.publico']},'IA-01',{text:'requisitos ficticios',confirmado:true});
 expect(rag).toHaveBeenCalledWith(expect.objectContaining({publicOnly:true}));
});
test('el enrutador clasifica y deriva a un agente permitido, dejando registro de ambas ejecuciones',async()=>{
 generate.mockResolvedValueOnce({answer:'{"code":"IA-03","confidence":0.96}',model:'test-model'});
 const user={id:2,rol:'funcionario',permisos:['ia.redaccion']};
 const result=await execute(user,'IA-05',{text:'Redacta un oficio de subsanación',confirmado:true});
 expect(result.routedTo).toBe('IA-03');
 expect(result.answer).toBe('borrador');
 expect(q.mock.calls.filter(([sql])=>sql.includes('INSERT INTO ejecuciones_ia'))).toHaveLength(2);
});
test('el enrutador no ejecuta categorías para las que la cuenta no tiene permiso',async()=>{
 generate.mockResolvedValueOnce({answer:'{"code":"IA-02","confidence":0.99}',model:'test-model'});
 const user={id:2,rol:'funcionario',permisos:['ia.redaccion']};
 await expect(execute(user,'IA-05',{text:'revisa documentos',confirmado:true}))
  .rejects.toMatchObject({status:403});
});
