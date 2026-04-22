const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/sequelize");
const { Usuario } = require("./Usuario");

const Problema = sequelize.define(
  "Problema",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    titulo: { type: DataTypes.STRING(150), allowNull: false },
    descricao: { type: DataTypes.TEXT, allowNull: false },
    expressao: { type: DataTypes.STRING(150), allowNull: false },
    dificuldade: { type: DataTypes.STRING(30), allowNull: false },
    categoria: { type: DataTypes.STRING(80), allowNull: false },
    respostaEsperada: { type: DataTypes.STRING(120), allowNull: false },
    criadoPorUsuarioId: { type: DataTypes.INTEGER, allowNull: false }
  },
  {
    tableName: "problemas",
    timestamps: true
  }
);

Usuario.hasMany(Problema, { foreignKey: "criadoPorUsuarioId", as: "problemas" });
Problema.belongsTo(Usuario, { foreignKey: "criadoPorUsuarioId", as: "autor" });

module.exports = { Problema };
