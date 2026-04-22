const { problemaService } = require("../services/problemaService");

async function criar(req, res) {
  const novo = await problemaService.create(req.body);
  res.status(201).json(novo);
}

async function listar(req, res) {
  const lista = await problemaService.findAll();
  res.json(lista);
}

async function buscar(req, res) {
  const id = Number(req.params.id);
  const problema = await problemaService.findById(id);
  if (!problema) return res.status(404).json({ error: "Problema nao encontrado" });
  res.json(problema);
}

async function atualizar(req, res) {
  const id = Number(req.params.id);
  const atualizado = await problemaService.updateById(id, req.body);
  if (!atualizado) return res.status(404).json({ error: "Problema nao encontrado" });
  res.json(atualizado);
}

async function remover(req, res) {
  const id = Number(req.params.id);
  const deleted = await problemaService.deleteById(id);
  if (!deleted) return res.status(404).json({ error: "Problema nao encontrado" });
  res.status(204).send();
}

async function tentar(req, res) {
  const id = Number(req.params.id);
  const resultado = await problemaService.tryAnswer(id, req.body.resposta);
  res.json(resultado);
}

module.exports = { criar, listar, buscar, atualizar, remover, tentar };
