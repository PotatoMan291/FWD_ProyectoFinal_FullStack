require("dotenv").config();

const bcrypt = require("bcrypt");

const { sequelize, User } = require("../models");

const accounts = [
  ["admin@sig-zmt.example", process.env.DEMO_ADMIN_PASSWORD],

  ["funcionario@sig-zmt.example", process.env.DEMO_FUNCIONARIO_PASSWORD],

  ["jefatura@sig-zmt.example", process.env.DEMO_JEFATURA_PASSWORD],

  ["solicitante@sig-zmt.example", process.env.DEMO_SOLICITANTE_PASSWORD],
];

async function run() {
  try {
    const passwords = accounts.map((account) => account[1]);

    if (
      passwords.some(
        (password) =>
          !password ||
          password.length < 12 ||
          Buffer.byteLength(password, "utf8") > 72,
      ) ||
      new Set(passwords).size !== accounts.length
    ) {
      throw new Error("Configure cuatro contraseñas seguras y diferentes");
    }

    await sequelize.transaction(async (transaction) => {
      for (const [correo, password] of accounts) {
        const user = await User.findOne({
          where: { correo },

          transaction,
        });

        if (!user) {
          throw new Error(`Cuenta no encontrada: ${correo}`);
        }

        await user.update(
          {
            password_hash: await bcrypt.hash(password, 12),
          },
          {
            transaction,
          },
        );

        await user.increment("token_version", {
          by: 1,
          transaction,
        });

        console.log(`Contraseña actualizada: ${correo}`);
      }
    });

    console.log("Actualización finalizada");
  } catch (error) {
    console.error("No fue posible actualizar las cuentas:", error.name);

    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

run();
