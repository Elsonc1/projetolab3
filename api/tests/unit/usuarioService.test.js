const { createUsuarioService } = require("../../src/services/usuarioService");

describe("usuarioService", () => {
  test("create encaminha para repositorio", async () => {
    const repository = {
      create: jest.fn().mockResolvedValue({ id: 1, nome: "Ana", idade: 20, cidade: "Lages" })
    };
    const service = createUsuarioService(repository);

    const result = await service.create({ nome: "Ana", idade: 20, cidade: "Lages" });

    expect(repository.create).toHaveBeenCalledWith({ nome: "Ana", idade: 20, cidade: "Lages" });
    expect(result.id).toBe(1);
  });

  test("deleteById retorna false quando nao existe", async () => {
    const repository = {
      deleteById: jest.fn().mockResolvedValue(false)
    };
    const service = createUsuarioService(repository);
    const result = await service.deleteById(99);
    expect(result).toBe(false);
  });
});
