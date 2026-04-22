const { Sequelize } = require("sequelize");
const path = require("path");

const storage =
  process.env.NODE_ENV === "test"
    ? ":memory:"
    : path.resolve(__dirname, "../../data/database.sqlite");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage,
  logging: false
});

module.exports = { sequelize };
