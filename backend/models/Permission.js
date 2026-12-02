const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Permission = sequelize.define(
  "Permission",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    codigo: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },

    descripcion: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "permisos",
    timestamps: false,
  },
);

module.exports = Permission;
