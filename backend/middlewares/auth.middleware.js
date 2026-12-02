const { verifyToken } = require("../utils/jwt");

const {
  getAuthenticatedUser,
  serializeUser,
} = require("../services/auth.service");

const authenticate = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Autenticación requerida",
    });
  }

  const token = authorization.slice(7);

  let payload;

  try {
    payload = verifyToken(token);
  } catch {
    return res.status(401).json({
      success: false,
      message: "Sesión inválida o expirada",
    });
  }

  try {
    const user = await getAuthenticatedUser(payload.sub);

    if (
      !user ||
      !user.activo ||
      !user.rol?.activo ||
      user.token_version !== payload.ver
    ) {
      return res.status(401).json({
        success: false,
        message: "Sesión no válida",
      });
    }

    req.user = serializeUser(user);

    next();
  } catch (error) {
    next(error);
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Autenticación requerida",
      });
    }

    if (!roles.includes(req.user.rol)) {
      return res.status(403).json({
        success: false,
        message: "No tiene permisos para esta acción",
      });
    }

    next();
  };
};

const authorizePermissions = (...permissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Autenticación requerida",
      });
    }

    const authorized = permissions.every((permission) =>
      req.user.permisos.includes(permission),
    );

    if (!authorized) {
      return res.status(403).json({
        success: false,
        message: "Permisos insuficientes",
      });
    }

    next();
  };
};

module.exports = {
  authenticate,
  authorizeRoles,
  authorizePermissions,
};
