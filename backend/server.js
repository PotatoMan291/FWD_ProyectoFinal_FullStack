require("dotenv").config();

const app = require("./app");

const sequelize = require("./config/database");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log("PostgreSQL conectado correctamente");

    app.listen(PORT, "0.0.0.0", () => {
      console.log("================================");
      console.log("SIG-ZMT - Backend");
      console.log(`Puerto: ${PORT}`);
      console.log(`Entorno: ${process.env.NODE_ENV}`);
      console.log("================================");
    });
  } catch (error) {
    console.error("No fue posible iniciar el servidor:", error.message);

    process.exit(1);
  }
};

startServer();
