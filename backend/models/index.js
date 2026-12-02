const sequelize = require("../config/database");

const Role = require("./Role");
const Permission = require("./Permission");
const RolePermission = require("./RolePermission");
const User = require("./User");

// Un rol puede pertenecer a múltiples usuarios

Role.hasMany(User, {
  foreignKey: "rol_id",
  as: "usuarios",
});

User.belongsTo(Role, {
  foreignKey: "rol_id",
  as: "rol",
});

// Relación muchos a muchos entre roles y permisos

Role.belongsToMany(Permission, {
  through: RolePermission,

  foreignKey: "rol_id",

  otherKey: "permiso_id",

  as: "permisos",
});

Permission.belongsToMany(Role, {
  through: RolePermission,

  foreignKey: "permiso_id",

  otherKey: "rol_id",

  as: "roles",
});

module.exports = {
  sequelize,
  Role,
  Permission,
  RolePermission,
  User,
};
