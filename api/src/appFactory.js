const express = require("express");
const usuariosRoutes = require("./routes/usuarios");
const problemasRoutes = require("./routes/problemas");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");

function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/", (req, res) => {
    res.json({ status: "ok", service: "projetolab3-api" });
  });

  app.use("/usuarios", usuariosRoutes);
  app.use("/problemas", problemasRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
