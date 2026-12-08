require('dotenv').config({quiet:true});
const request=require('supertest'),app=require('../app'),db=require('../config/database');
const enabled=process.env.RUN_DEMO_INTEGRATION==='true'&&process.env.NODE_ENV==='development';
(enabled?describe:describe.skip)('Gobernanza — pruebas no destructivas',()=>{
 let applicant,admin;
 async function login(correo,password){const r=await request(app).post('/api/auth/login').set('X-SIG-CSRF','1').send({correo,password});if(r.status!==200)throw Error(`Login ${correo}: HTTP ${r.status}`);return r.headers['set-cookie'][0].split(';')[0];}
 beforeAll(async()=>{applicant=await login('solicitante@sig-zmt.example',process.env.TEST_SOLICITANTE_PASSWORD);admin=await login('admin@sig-zmt.example',process.env.TEST_ADMIN_PASSWORD);},60000);
 test('políticas públicas vigentes',async()=>{const r=await request(app).get('/api/auth/policies');expect(r.status).toBe(200);expect(r.body.data.length).toBe(2);expect(r.body.data.every(p=>p.version==='demo-2.0')).toBe(true);});
 test('perfil sin sesión rechazado',async()=>expect((await request(app).get('/api/gobernanza/perfil')).status).toBe(401));
 test('perfil propio',async()=>{const r=await request(app).get('/api/gobernanza/perfil').set('Cookie',applicant);expect(r.status).toBe(200);expect(r.body.data.politicas.length).toBe(2);});
 test('solicitante no administra bajas',async()=>expect((await request(app).get('/api/gobernanza/gestion').set('Cookie',applicant)).status).toBe(403));
 test('administrador consulta bajas',async()=>expect((await request(app).get('/api/gobernanza/gestion').set('Cookie',admin)).status).toBe(200));
 test('baja sin CSRF rechazada',async()=>expect((await request(app).post('/api/gobernanza/bajas').set('Cookie',applicant).send({confirmar:true})).status).toBe(403));
 test('baja sin contraseña rechazada',async()=>expect((await request(app).post('/api/gobernanza/bajas').set('Cookie',applicant).set('X-SIG-CSRF','1').send({confirmar:true})).status).toBe(400));
 test('consentimiento incompleto rechazado',async()=>expect((await request(app).post('/api/gobernanza/consentimientos').set('Cookie',applicant).set('X-SIG-CSRF','1').send({ids:[]})).status).toBe(400));
});afterAll(async()=>db.close());
