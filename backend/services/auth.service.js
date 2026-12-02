const bcrypt = require("bcrypt");

const { User, Role, Permission } = require("../models");

const { generateToken } = require("../utils/jwt");

const roleInclude = {
  model: Role,
  as: "rol",
  include: [
    {
      model: Permission,
      as: "permisos",
      attributes: ["codigo"],
      through: {
        attributes: [],
      },
    },
  ],
};

const serializeUser = (user) => {
  return {
    id: user.id,
    nombre: user.nombre,
    correo: user.correo,
    persona_id: user.persona_id,

    rol: user.rol.nombre,

    permisos: user.rol.permisos.map((permiso) => permiso.codigo),
  };
};

const login = async (correo, password) => {
  const user = await User.scope("authentication").findOne({
    where: {
      correo: correo.trim().toLowerCase(),
    },

    include: [roleInclude],
  });

  if (!user || !user.activo || !user.password_hash || !user.rol?.activo) {
    return null;
  }

  const validPassword = await bcrypt.compare(password, user.password_hash);

  if (!validPassword) {
    return null;
  }

  await user.update({
    ultimo_acceso: new Date(),
  });

  return {
    token: generateToken(user),
    usuario: serializeUser(user),
  };
};

const getAuthenticatedUser = async (id) => {
  return User.scope("authentication").findByPk(id, {
    include: [roleInclude],
  });
};

module.exports = {
  login,
  getAuthenticatedUser,
  serializeUser,
};
