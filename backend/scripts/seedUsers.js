require("dotenv").config();

const bcrypt = require("bcrypt");

const { sequelize, User, Role } = require("../models");

const users = [
  {
    nombre: "Ana Vargas",
    correo: "admin@sig-zmt.example",
    rol: "administrador",
  },

  {
    nombre: "Daniela Mora",
    correo: "funcionario@sig-zmt.example",
    rol: "funcionario",
  },

  {
    nombre: "Luis Araya",
    correo: "jefatura@sig-zmt.example",
    rol: "jefatura",
  },

  {
    nombre: "María Rodríguez",
    correo: "solicitante@sig-zmt.example",
    rol: "solicitante",
  },
];

async function seedUsers() {
  try {
    if (process.env.NODE_ENV !== "development") {
      throw new Error(
        "El seeder solo se permite desde el entorno de desarrollo",
      );
    }

    const password = process.env.SEED_DEMO_PASSWORD;

    if (!password || password.length < 12) {
      throw new Error("SEED_DEMO_PASSWORD debe tener al menos 12 caracteres");
    }

    await sequelize.authenticate();

    await sequelize.transaction(async (transaction) => {
      for (const item of users) {
        const role = await Role.findOne({
          where: {
            nombre: item.rol,
          },
          transaction,
        });

        if (!role) {
          throw new Error(`Rol no encontrado: ${item.rol}`);
        }

        const existingUser = await User.findOne({
          where: {
            correo: item.correo,
          },
          transaction,
        });

        if (existingUser) {
          console.log(`Usuario existente: ${item.correo}`);

          continue;
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await User.create(
          {
            nombre: item.nombre,

            correo: item.correo,

            password_hash: passwordHash,

            rol_id: role.id,

            activo: true,
          },
          {
            transaction,
          },
        );

        console.log(`Usuario creado: ${item.correo}`);
      }
    });

    console.log("Seeder finalizado correctamente");
  } catch (error) {
    console.error("Error ejecutando seeder:", error.name);
    console.error("Mensaje:", error.message);
    console.error("Detalle:", error.parent?.detail);
    console.error("Código PostgreSQL:", error.parent?.code);

    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

seedUsers();
