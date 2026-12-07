const session = require("../utils/session");
const authService = require("../services/auth.service");

const { User } = require("../models");

const login = async (req, res, next) => {
  try {
    const { correo, password } = req.body;

    const result = await authService.login(correo, password);

    if (!result) {
      return res.status(401).json({
        success: false,

        message: "Correo o contraseña incorrectos",
      });
    }

    session.set(res,result.token);
    return res.status(200).json({
      success: true,

      message: "Inicio de sesión exitoso",

      data: { usuario: result.usuario },
    });
  } catch (error) {
    next(error);
  }
};

const me = (req, res) => {
  return res.status(200).json({
    success: true,

    data: req.user,
  });
};

const logout = async (req, res, next) => {
  try {
    await User.increment("token_version", {
      by: 1,

      where: {
        id: req.user.id,
      },
    });

    session.clear(res);
    return res.status(200).json({
      success: true,

      message: "Sesión cerrada correctamente",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  me,
  logout,
};
