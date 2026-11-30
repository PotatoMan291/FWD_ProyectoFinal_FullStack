const notFound = (req, res) => {
  return res.status(404).json({
    success: false,
    message: "Ruta no encontrada",
  });
};

const errorHandler = (error, req, res, next) => {
  console.error("Error de aplicación:", error.name);

  if (res.headersSent) {
    return next(error);
  }

  return res.status(500).json({
    success: false,
    message: "Error interno del servidor",
  });
};

module.exports = {
  notFound,
  errorHandler,
};
