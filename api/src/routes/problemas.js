const express = require("express");
const { z } = require("zod");
const problemaController = require("../controllers/problemaController");
const { validate } = require("../middlewares/validate");
const { asyncHandler } = require("../middlewares/asyncHandler");

const router = express.Router();

const problemaSchema = z.object({
  titulo: z.string().min(3, "titulo e obrigatorio"),
  descricao: z.string().min(3, "descricao e obrigatoria"),
  expressao: z.string().min(1, "expressao e obrigatoria"),
  dificuldade: z.string().min(3, "dificuldade e obrigatoria"),
  categoria: z.string().min(3, "categoria e obrigatoria"),
  criadoPorUsuarioId: z.number().int().positive("criadoPorUsuarioId invalido")
}).strict();

const tentativaSchema = z.object({
  resposta: z.string().min(1, "resposta e obrigatoria")
});

router.post("/", validate(problemaSchema), asyncHandler(problemaController.criar));
router.get("/", asyncHandler(problemaController.listar));
router.get("/:id", asyncHandler(problemaController.buscar));
router.put("/:id", validate(problemaSchema), asyncHandler(problemaController.atualizar));
router.delete("/:id", asyncHandler(problemaController.remover));
router.post(
  "/:id/tentar",
  validate(tentativaSchema),
  asyncHandler(problemaController.tentar)
);

module.exports = router;
