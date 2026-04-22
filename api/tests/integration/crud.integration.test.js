const request = require("supertest");
const { createApp } = require("../../src/appFactory");
const { sequelize } = require("../../src/db/sequelize");
require("../../src/models/Usuario");
require("../../src/models/Problema");

describe("CRUD integration", () => {
  const app = createApp();

  beforeAll(async () => {
    process.env.NODE_ENV = "test";
    await sequelize.sync({ force: true });
  });

  beforeEach(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test("fluxo completo usuarios e problemas", async () => {
    const userRes = await request(app).post("/usuarios").send({
      nome: "Maria",
      idade: 24,
      cidade: "Lages"
    });
    expect(userRes.status).toBe(201);
    const userId = userRes.body.id;

    const updateUser = await request(app).put(`/usuarios/${userId}`).send({
      nome: "Maria Silva",
      idade: 25,
      cidade: "Lages"
    });
    expect(updateUser.status).toBe(200);

    const problemRes = await request(app).post("/problemas").send({
      titulo: "Multiplicacao",
      descricao: "6 x 7",
      expressao: "6 * 7",
      dificuldade: "media",
      categoria: "aritmetica",
      criadoPorUsuarioId: userId
    });
    expect(problemRes.status).toBe(201);
    expect(problemRes.body.respostaEsperada).toBe("42");
    const problemId = problemRes.body.id;

    const updateProblem = await request(app).put(`/problemas/${problemId}`).send({
      titulo: "Soma",
      descricao: "3+5",
      expressao: "3 + 5",
      dificuldade: "facil",
      categoria: "aritmetica",
      criadoPorUsuarioId: userId
    });
    expect(updateProblem.status).toBe(200);
    expect(updateProblem.body.respostaEsperada).toBe("8");

    const tryRes = await request(app).post(`/problemas/${problemId}/tentar`).send({ resposta: "42" });
    expect(tryRes.status).toBe(200);
    expect(tryRes.body.correto).toBe(false);

    const tryResCorrect = await request(app).post(`/problemas/${problemId}/tentar`).send({ resposta: "8" });
    expect(tryResCorrect.status).toBe(200);
    expect(tryResCorrect.body.correto).toBe(true);

    const listUsers = await request(app).get("/usuarios");
    expect(listUsers.status).toBe(200);
    expect(listUsers.body).toHaveLength(1);

    const listProblems = await request(app).get("/problemas");
    expect(listProblems.status).toBe(200);
    expect(listProblems.body).toHaveLength(1);

    const invalidExpression = await request(app).post("/problemas").send({
      titulo: "Invalido",
      descricao: "erro",
      expressao: "2 + abc",
      dificuldade: "media",
      categoria: "aritmetica",
      criadoPorUsuarioId: userId
    });
    expect(invalidExpression.status).toBe(400);

    const deleteProblem = await request(app).delete(`/problemas/${problemId}`);
    expect(deleteProblem.status).toBe(204);

    const deleteUser = await request(app).delete(`/usuarios/${userId}`);
    expect(deleteUser.status).toBe(204);
  });
});
