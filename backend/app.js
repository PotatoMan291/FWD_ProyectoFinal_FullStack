require("dotenv").config({ quiet: true });

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const healthRoutes = require("./routes/health.routes");
const authRoutes = require('./routes/auth.routes');
const territorialRoutes = require('./routes/territorial.routes');

const { notFound, errorHandler } = require("./middlewares/error.middleware");

const app = express();

app.disable("x-powered-by");

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use("/api", (req,res,next)=>{res.set("Cache-Control","private, no-store");next();});

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "X-SIG-CSRF", "X-Workflow-Key"],
  }),
);

app.use(express.json({ limit: "1mb" }));

app.use(
  express.urlencoded({
    extended: false,
    limit: "1mb",
  }),
);

app.use(morgan("tiny"));

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: "Demasiadas solicitudes. Intente más tarde.",
    },
  }),
);

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    application: "SIG-ZMT",
    description: "API REST de SIG-ZMT",
    version: "1.0.0",
    environment: "Demostración académica",
  });
});

// Endpoint de disponibilidad del servidor
app.get("/api/ping", (req, res) => {
  res.json({
    status: "OK",
  });
});

app.use("/api/automatizaciones", require("./routes/workflows.routes"));
app.use("/api", require("./utils/session").csrf);

// Rutas
app.use("/api/health", healthRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/territorial', territorialRoutes);
app.use('/api/administrativo', require('./routes/administrative.routes'));
app.use('/api/documentos', require('./routes/documents.routes'));

app.use('/api/seguimiento', require('./routes/followup.routes'));
app.use('/api/concesiones', require('./routes/concessions.routes'));

app.use('/api/portal', require('./routes/portal.routes'));

app.use('/api/ia', require('./routes/ai.routes'));
app.use("/api/gobernanza", require("./routes/governance.routes"));

app.use("/api/indicadores", require("./routes/insights.routes"));
app.use("/api/gestion", require("./routes/admin.routes"));
app.use("/api/recuperacion", require("./routes/recovery.routes"));
// Documentación de API; no modifica autenticación ni permisos.
const swaggerUi = require('swagger-ui-express');
const openapi = require('./config/openapi.json');
app.get('/api/openapi.json', (req,res) => res.json(openapi));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapi, {
  swaggerOptions: { supportedSubmitMethods: ['get'], withCredentials: true,
    persistAuthorization: false, validatorUrl: null },
  customSiteTitle: 'SIG-ZMT | API REST'
}));
// Manejo de errores
app.use(notFound);
app.use(errorHandler);

module.exports = app;
