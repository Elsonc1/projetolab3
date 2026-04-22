function notFoundHandler(req, res) {
  res.status(404).json({ error: "Rota nao encontrada" });
}

function errorHandler(error, req, res, next) {
  if (error?.statusCode) {
    return res.status(error.statusCode).json({ error: error.message });
  }

  if (error?.name === "SequelizeForeignKeyConstraintError") {
    return res.status(400).json({ error: "Relacionamento invalido para os dados enviados" });
  }

  if (error?.name === "ZodError") {
    return res.status(400).json({
      error: "Payload invalido",
      details: error.issues?.map((i) => i.message) || []
    });
  }

  console.error(error);
  return res.status(500).json({ error: "Erro interno do servidor" });
}

module.exports = { notFoundHandler, errorHandler };
