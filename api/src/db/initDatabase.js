const { sequelize } = require("./sequelize");
require("../models/Usuario");
require("../models/Problema");

async function initDatabase() {
  // SQLite + chaves estrangeiras: `sync({ alter: true })` costuma recriar tabelas
  // e falha com SQLITE_CONSTRAINT ao tentar DROP de `usuarios` enquanto
  // `problemas` ainda referencia a tabela. Evite `alter: true` no startup.
  // Quando o schema mudar, apague `api/data/database.sqlite` (dev) e suba de novo.
  const alter = process.env.SEQUELIZE_ALTER === "true";
  await sequelize.sync({ alter });
}

module.exports = { initDatabase };
