require("dotenv").config({ quiet: true });

const { Sequelize } = require("sequelize");
const fs = require("fs");
const path = require("path");

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL no configurada");
}

const useSSL = process.env.DB_SSL === "true";

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",

  logging: false,

  dialectOptions: {
    ssl: useSSL
      ? {
          require: true,
          rejectUnauthorized: true,
          ca: fs.readFileSync(
            path.join(__dirname, "../certs/supabase-ca.crt"),
            "utf8",
          ),
        }
      : false,
  },

  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },

  define: {
    timestamps: true,
    underscored: true,
    freezeTableName: true,
  },
});

module.exports = sequelize;
