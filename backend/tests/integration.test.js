require("dotenv").config({ quiet: true });
const request = require("supertest");
const app = require("../app");
const db = require("../config/database");
const enabled =
  process.env.RUN_DEMO_INTEGRATION === "true" &&
  process.env.NODE_ENV === "development";
const suite = enabled ? describe : describe.skip;
suite("SIG-ZMT integración (lectura y autorización)", () => {
  let admin, chief, applicant;
  const login = async (email, pw) => {
    if (!pw) throw Error("Configure contraseñas TEST_* en .env");
    const r = await request(app)
      .post("/api/auth/login").set("X-SIG-CSRF","1")
      .send({ correo: email, password: pw });
    expect(r.status).toBe(200);
    return r.headers["set-cookie"][0].split(";")[0];
  };
  beforeAll(async () => {
    admin = await login(
      "admin@sig-zmt.example",
      process.env.TEST_ADMIN_PASSWORD,
    );
    chief = await login(
      "jefatura@sig-zmt.example",
      process.env.TEST_JEFATURA_PASSWORD,
    );
    applicant = await login(
      "solicitante@sig-zmt.example",
      process.env.TEST_SOLICITANTE_PASSWORD,
    );
  }, 60000);
  const get = (url, token) =>
    request(app)
      .get("/api/" + url)
      .set("Cookie", token);
  test("health", async () =>
    expect((await request(app).get("/api/health")).status).toBe(200));
  test.each([
    "territorial/predios",
    "territorial/personas",
    "administrativo/expedientes",
    "administrativo/tramites",
    "seguimiento/censos",
    "seguimiento/tecnica",
    "seguimiento/concejo",
    "seguimiento/planificacion",
    "concesiones/concesiones",
    "concesiones/avaluos",
    "concesiones/contratos",
    "concesiones/canones",
    "concesiones/comprobantes_pago",
    "concesiones/solicitudes_servicios",
    "concesiones/concesion_personas",
  ])(
    "%s: admin y jefatura leen; solicitante no",
    async (url) => {
      expect((await get(url, admin)).status).toBe(200);
      expect((await get(url, chief)).status).toBe(200);
      expect((await get(url, applicant)).status).toBe(403);
    },
    30000,
  );
  test("sin token", async () =>
    expect(
      (await request(app).get("/api/concesiones/concesiones")).status,
    ).toBe(401));
  test("jefatura no escribe", async () =>
    expect(
      (
        await request(app)
          .post("/api/concesiones/concesiones")
          .set("Cookie", chief).set("X-SIG-CSRF","1")
          .send({})
      ).status,
    ).toBe(403));
  test("datos inválidos rechazados", async () =>
    expect(
      (
        await request(app)
          .post("/api/concesiones/concesiones")
          .set("Cookie", admin).set("X-SIG-CSRF","1")
          .send({})
      ).status,
    ).toBe(400));
});
afterAll(async () => db.close());
