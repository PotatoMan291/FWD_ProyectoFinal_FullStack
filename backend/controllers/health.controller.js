const sequelize = require("../config/database");

const getHealth = async (req, res) => {
  try {
    await sequelize.authenticate();

    return res.status(200).json({
      status: "OK",
      application: "SIG-ZMT",
      version: "1.0.0",
      database: "CONNECTED",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error de conexión con la BD:", error.name);

    return res.status(503).json({
      status: "ERROR",
      application: "SIG-ZMT",
      database: "DISCONNECTED",
      timestamp: new Date().toISOString(),
    });
  }
};

module.exports = {
  getHealth,
};
