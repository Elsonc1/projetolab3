const express = require("express");
const { z } = require("zod");
const usuarioController = require("../controllers/usuarioController");
const { validate } = require("../middlewares/validate");
const { asyncHandler } = require("../middlewares/asyncHandler");

const router = express.Router();

const usuarioSchema = z.object({
  nome: z.string().min(2, "nome e obrigatorio"),
  idade: z.number().int().min(0, "idade invalida"),
  cidade: z.string().min(2, "cidade e obrigatoria")
});

router.post("/", validate(usuarioSchema), asyncHandler(usuarioController.criar));
router.get("/", asyncHandler(usuarioController.listar));
router.get("/:id", asyncHandler(usuarioController.buscar));
router.put("/:id", validate(usuarioSchema), asyncHandler(usuarioController.atualizar));
router.delete("/:id", asyncHandler(usuarioController.remover));

module.exports = router;