const { usuarioRepository } = require("../repositories/usuarioRepository");

function createUsuarioService(repository = usuarioRepository) {
  return {
    create(data) {
      return repository.create(data);
    },
    findAll() {
      return repository.findAll();
    },
    findById(id) {
      return repository.findById(id);
    },
    updateById(id, data) {
      return repository.updateById(id, data);
    },
    deleteById(id) {
      return repository.deleteById(id);
    }
  };
}

const usuarioService = createUsuarioService();

module.exports = { usuarioService, createUsuarioService };
