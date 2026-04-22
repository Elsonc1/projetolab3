const { createProblemaService } = require("../../src/services/problemaService");

describe("problemaService", () => {
  test("create calcula respostaEsperada automaticamente", async () => {
    const repository = {
      create: jest.fn().mockImplementation(async (payload) => ({ id: 1, ...payload }))
    };
    const userRepository = { findById: jest.fn().mockResolvedValue({ id: 1 }) };
    const service = createProblemaService(repository, userRepository);

    const created = await service.create({
      titulo: "Soma",
      descricao: "2+2",
      expressao: "2 + 2 * 3",
      dificuldade: "facil",
      categoria: "aritmetica",
      criadoPorUsuarioId: 1
    });

    expect(created.respostaEsperada).toBe("8");
    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({ expressao: "2 + 2 * 3", respostaEsperada: "8" })
    );
  });

  test("update recalcula respostaEsperada quando expressao muda", async () => {
    const repository = {
      updateById: jest.fn().mockImplementation(async (id, payload) => ({ id, ...payload }))
    };
    const userRepository = { findById: jest.fn().mockResolvedValue({ id: 1 }) };
    const service = createProblemaService(repository, userRepository);

    const updated = await service.updateById(10, {
      titulo: "Soma",
      descricao: "3+3",
      expressao: "3 + 3",
      dificuldade: "facil",
      categoria: "aritmetica",
      criadoPorUsuarioId: 1
    });

    expect(updated.respostaEsperada).toBe("6");
  });

  test("tryAnswer valida resposta correta ignorando caixa e espaco", async () => {
    const repository = {
      findById: jest.fn().mockResolvedValue({ id: 1, respostaEsperada: "42" })
    };
    const userRepository = {};
    const service = createProblemaService(repository, userRepository);

    const result = await service.tryAnswer(1, " 42 ");

    expect(result.correto).toBe(true);
    expect(result.feedback).toBe("Resposta correta");
  });

  test("create falha quando usuario criador nao existe", async () => {
    const repository = { create: jest.fn() };
    const userRepository = { findById: jest.fn().mockResolvedValue(null) };
    const service = createProblemaService(repository, userRepository);

    await expect(
      service.create({
        titulo: "Soma",
        descricao: "2+2",
        expressao: "2+2",
        dificuldade: "facil",
        categoria: "aritmetica",
        criadoPorUsuarioId: 123
      })
    ).rejects.toThrow("Usuario criador nao encontrado");
  });

  test("create falha para expressao invalida", async () => {
    const repository = { create: jest.fn() };
    const userRepository = { findById: jest.fn().mockResolvedValue({ id: 1 }) };
    const service = createProblemaService(repository, userRepository);

    await expect(
      service.create({
        titulo: "Invalida",
        descricao: "nao deve avaliar",
        expressao: "2 + abc",
        dificuldade: "facil",
        categoria: "aritmetica",
        criadoPorUsuarioId: 1
      })
    ).rejects.toThrow("Expressao invalida");
  });
});
