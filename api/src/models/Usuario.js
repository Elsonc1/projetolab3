const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/sequelize");

const Usuario = sequelize.define(
  "Usuario",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING(120), allowNull: false },
    idade: { type: DataTypes.INTEGER, allowNull: false },
    cidade: { type: DataTypes.STRING(120), allowNull: false }
  },
  {
    tableName: "usuarios",
    timestamps: true
  }
);

module.exports = { Usuario };
