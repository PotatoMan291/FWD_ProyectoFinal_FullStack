const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    rol_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    persona_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      unique: true,
    },

    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    correo: {
      type: DataTypes.STRING(254),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    activo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },

    ultimo_acceso: {
      type: DataTypes.DATE,
    },

    token_version: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: "usuarios",

    timestamps: true,

    underscored: true,

    defaultScope: {
      attributes: {
        exclude: ["password_hash", "token_version"],
      },
    },

    scopes: {
      authentication: {
        attributes: [
          "id",
          "rol_id",
          "persona_id",
          "nombre",
          "correo",
          "password_hash",
          "activo",
          "ultimo_acceso",
          "token_version",
        ],
      },
    },
  },
);

module.exports = User;
