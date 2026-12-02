require("dotenv").config();

const { sequelize, User, Role } = require("../models");

async function testDatabase() {
  try {
    await sequelize.authenticate();

    console.log("Conexión con PostgreSQL: OK");

    const totalRoles = await Role.count();

    const totalUsers = await User.count();

    console.log("Roles registrados:", totalRoles);

    console.log("Usuarios registrados:", totalUsers);

    const roles = await Role.findAll({
      include: [
        {
          association: "permisos",

          attributes: ["codigo"],

          through: {
            attributes: [],
          },
        },
      ],
    });

    for (const role of roles) {
      console.log(`${role.nombre}: ${role.permisos.length} permisos`);
    }

    console.log("Prueba finalizada correctamente");
  } catch (error) {
    console.error("Error:", error.name);

    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

testDatabase();
