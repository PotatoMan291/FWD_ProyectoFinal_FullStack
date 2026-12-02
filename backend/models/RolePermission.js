const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const RolePermission = sequelize.define(
  "RolePermission",
  {
    rol_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },

    permiso_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
  },
  {
    tableName: "rol_permisos",
    timestamps: false,
  },
);

module.exports = RolePermission;
