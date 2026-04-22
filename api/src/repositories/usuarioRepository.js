const { Usuario } = require("../models/Usuario");

const usuarioRepository = {
  create(data) {
    return Usuario.create(data);
  },
  findAll() {
    return Usuario.findAll({ order: [["id", "ASC"]] });
  },
  findById(id) {
    return Usuario.findByPk(id);
  },
  async updateById(id, data) {
    const user = await Usuario.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return user;
  },
  async deleteById(id) {
    const user = await Usuario.findByPk(id);
    if (!user) return false;
    await user.destroy();
    return true;
  }
};

module.exports = { usuarioRepository };
