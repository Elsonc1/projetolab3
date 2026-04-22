const { Problema } = require("../models/Problema");
const { Usuario } = require("../models/Usuario");

const includeAutor = [{ model: Usuario, as: "autor", attributes: ["id", "nome"] }];

const problemaRepository = {
  create(data) {
    return Problema.create(data);
  },
  findAll() {
    return Problema.findAll({ include: includeAutor, order: [["id", "ASC"]] });
  },
  findById(id) {
    return Problema.findByPk(id, { include: includeAutor });
  },
  async updateById(id, data) {
    const problema = await Problema.findByPk(id);
    if (!problema) return null;
    await problema.update(data);
    return Problema.findByPk(id, { include: includeAutor });
  },
  async deleteById(id) {
    const problema = await Problema.findByPk(id);
    if (!problema) return false;
    await problema.destroy();
    return true;
  }
};

module.exports = { problemaRepository };
