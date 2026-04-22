const { problemaRepository } = require("../repositories/problemaRepository");
const { usuarioRepository } = require("../repositories/usuarioRepository");
const { calculateExpression } = require("../utils/expressionCalculator");

function normalizeAnswer(value) {
  return String(value ?? "").trim().toLowerCase();
}

function createProblemaService(
  repository = problemaRepository,
  userRepository = usuarioRepository
) {
  return {
    async create(data) {
      const user = await userRepository.findById(data.criadoPorUsuarioId);
      if (!user) {
        const error = new Error("Usuario criador nao encontrado");
        error.statusCode = 400;
        throw error;
      }
      const respostaEsperada = calculateExpression(data.expressao);
      return repository.create({ ...data, respostaEsperada });
    },
    findAll() {
      return repository.findAll();
    },
    findById(id) {
      return repository.findById(id);
    },
    async updateById(id, data) {
      const user = await userRepository.findById(data.criadoPorUsuarioId);
      if (!user) {
        const error = new Error("Usuario criador nao encontrado");
        error.statusCode = 400;
        throw error;
      }
      const respostaEsperada = calculateExpression(data.expressao);
      return repository.updateById(id, { ...data, respostaEsperada });
    },
    deleteById(id) {
      return repository.deleteById(id);
    },
    async tryAnswer(id, resposta) {
      const problema = await repository.findById(id);
      if (!problema) {
        const error = new Error("Problema nao encontrado");
        error.statusCode = 404;
        throw error;
      }
      const correta =
        normalizeAnswer(resposta) === normalizeAnswer(problema.respostaEsperada);
      return {
        problemaId: problema.id,
        correto: correta,
        respostaInformada: resposta,
        feedback: correta ? "Resposta correta" : "Resposta incorreta"
      };
    }
  };
}

const problemaService = createProblemaService();

module.exports = { problemaService, createProblemaService };
