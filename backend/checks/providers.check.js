const {test}=require('node:test');const assert=require('node:assert/strict');
const groq=require('../services/groq.service');const hacienda=require('../services/hacienda.service');
// No network, no DB, no real secrets.
const originalFetch=global.fetch;const originalKey=process.env.GROQ_API_KEY;
async function mock(fn,body){global.fetch=fn;process.env.GROQ_API_KEY='mock-not-real';try{await body()}finally{global.fetch=originalFetch;if(originalKey===undefined)delete process.env.GROQ_API_KEY;else process.env.GROQ_API_KEY=originalKey;}}
test('Groq extracts response and usage',async()=>mock(async(url,options)=>{assert.match(url,/api\.groq\.com/);assert.equal(options.headers.Authorization,'Bearer mock-not-real');return Response.json({model:'test-model',choices:[{message:{content:'Respuesta ficticia'}}],usage:{prompt_tokens:3,completion_tokens:4}})},async()=>{const r=await groq.generate('Instrucción','Consulta');assert.equal(r.answer,'Respuesta ficticia');assert.equal(r.inputTokens,3);assert.equal(r.outputTokens,4)}));
test('Groq maps 503',async()=>mock(async()=>Response.json({},{status:503}),async()=>assert.rejects(()=>groq.generate('x',{}),{status:503,code:'GROQ_503'})));
test('Groq rejects empty output',async()=>mock(async()=>Response.json({choices:[]}),async()=>assert.rejects(()=>groq.generate('x',{}),{status:502,code:'EMPTY'})));
test('Groq handles connection failure',async()=>mock(async()=>{throw Error('network')},async()=>assert.rejects(()=>groq.generate('x',{}),{status:502,code:'NETWORK'})));
test('Hacienda validates positive numeric rates',async()=>mock(async()=>Response.json({compra:{valor:400,fecha:'2026-12-09'},venta:{valor:405,fecha:'2026-12-09'}}),async()=>assert.equal((await hacienda.exchange()).venta.valor,405)));
test('Hacienda rejects invalid values',async()=>mock(async()=>Response.json({compra:{valor:-1,fecha:'2026-12-09'}}),async()=>assert.rejects(()=>hacienda.exchange(),{status:502,code:'HACIENDA'})));
