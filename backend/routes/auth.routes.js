const express = require("express");

const { body } = require("express-validator");

const rateLimit = require("express-rate-limit");

const authController = require("../controllers/auth.controller");

const registrationController = require("../controllers/registration.controller");

const {
  authenticate,
  authorizeRoles,
  authorizePermissions,
} = require("../middlewares/auth.middleware");

const { validateRequest } = require("../middlewares/validation.middleware");

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 15,

  standardHeaders: true,

  legacyHeaders: false,

  skipSuccessfulRequests: true,

  message: {
    success: false,
    message: "Demasiados intentos. Intente más tarde.",
  },
});

router.post(
  "/login",

  loginLimiter,

  [
    body("correo")
      .isString()
      .bail()
      .trim()
      .isEmail()
      .withMessage("Correo electrónico inválido"),

    body("password")
      .isString()
      .bail()
      .notEmpty()
      .withMessage("La contraseña es obligatoria")
      .bail()
      .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
      .withMessage("Contraseña demasiado larga"),
  ],

  validateRequest,

  authController.login,
);

router.get("/me", authenticate, authController.me);

router.post("/logout", authenticate, authController.logout);

// Rutas temporales para comprobar permisos

router.get(
  "/test/admin",

  authenticate,

  authorizeRoles("administrador"),

  (req, res) => {
    res.json({
      success: true,
      message: "Acceso administrativo autorizado",
    });
  },
);

router.get(
  "/test/predios",

  authenticate,

  authorizePermissions("predios.gestionar"),

  (req, res) => {
    res.json({
      success: true,
      message: "Gestión de predios autorizada",
    });
  },
);

router.get("/policies", registrationController.policies);

router.post(
  "/register",

  rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
  }),

  [
    body("nombre").isString().bail().trim().isLength({ min: 3, max: 150 }),

    body("correo").isString().bail().trim().isEmail().isLength({ max: 254 }),

    body("password")
      .isString()
      .bail()
      .isLength({ min: 12 })
      .bail()
      .custom((value) => Buffer.byteLength(value, "utf8") <= 72),

    body("politicas_aceptadas").isArray({ min: 2, max: 2 }),

    body("politicas_aceptadas.*").isInt({ min: 1 }).toInt(),
  ],

  validateRequest,

  registrationController.register,
);

module.exports = router;
