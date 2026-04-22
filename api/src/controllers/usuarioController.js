const { usuarioService } = require("../services/usuarioService");

async function criar(req, res) {
  const novo = await usuarioService.create(req.body);
  res.status(201).json(novo);
}

async function listar(req, res) {
  const lista = await usuarioService.findAll();
  res.json(lista);
}

async function buscar(req, res) {
  const id = Number(req.params.id);
  const usuario = await usuarioService.findById(id);
  if (!usuario) return res.status(404).json({ error: "Usuario nao encontrado" });
  res.json(usuario);
}

async function atualizar(req, res) {
  const id = Number(req.params.id);
  const atualizado = await usuarioService.updateById(id, req.body);
  if (!atualizado) return res.status(404).json({ error: "Usuario nao encontrado" });
  res.json(atualizado);
}

async function remover(req, res) {
  const id = Number(req.params.id);
  const deleted = await usuarioService.deleteById(id);
  if (!deleted) return res.status(404).json({ error: "Usuario nao encontrado" });
  res.status(204).send();
}

module.exports = { criar, listar, buscar, atualizar, remover };

