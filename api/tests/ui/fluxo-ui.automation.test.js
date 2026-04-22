const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

describe("UI automation", () => {
  test("cria usuario, cria problema e valida tentativa", async () => {
    const html = `<!DOCTYPE html><html><body>
      <form id="usuarioForm"><input id="usuarioId"/><input id="nome"/><input id="idade"/><input id="cidade"/></form>
      <button id="reloadUsuarios"></button>
      <div id="usuariosLista"></div>
      <form id="problemaForm"><input id="problemaId"/><input id="titulo"/><input id="descricao"/><input id="expressao"/><input id="dificuldade"/><input id="categoria"/><input id="criadoPorUsuarioId"/></form>
      <button id="reloadProblemas"></button>
      <div id="problemasLista"></div>
      <form id="tentativaForm"><input id="tentativaProblemaId"/><input id="tentativaResposta"/></form>
      <pre id="resultado"></pre>
    </body></html>`;

    const dom = new JSDOM(html, { runScripts: "dangerously" });
    const { window } = dom;
    const state = { users: [], problems: [] };
    window.fetch = jest.fn().mockImplementation(async (url, options = {}) => {
      const method = options.method || "GET";
      let payload = {};
      if (options.body) payload = JSON.parse(options.body);

      if (url === "/api/usuarios" && method === "GET") {
        return { ok: true, json: async () => state.users };
      }
      if (url === "/api/problemas" && method === "GET") {
        return { ok: true, json: async () => state.problems };
      }
      if (url === "/api/usuarios" && method === "POST") {
        const created = { id: 1, ...payload };
        state.users = [created];
        return { ok: true, json: async () => created };
      }
      if (url === "/api/problemas" && method === "POST") {
        const created = { id: 1, ...payload };
        state.problems = [created];
        return { ok: true, json: async () => created };
      }
      if (url === "/api/problemas/1/tentar" && method === "POST") {
        return {
          ok: true,
          json: async () => ({ problemaId: 1, correto: true, feedback: "Resposta correta" })
        };
      }

      return { ok: false, json: async () => ({ error: "nao mockado" }) };
    });

    const scriptPath = path.resolve(__dirname, "../../..", "web/public/app.js");
    const script = fs.readFileSync(scriptPath, "utf8");
    window.eval(script);

    window.document.dispatchEvent(new window.Event("DOMContentLoaded"));
    window.dispatchEvent(new window.Event("load"));

    window.document.getElementById("nome").value = "Ana";
    window.document.getElementById("idade").value = "20";
    window.document.getElementById("cidade").value = "Lages";
    window.document.getElementById("usuarioForm").dispatchEvent(new window.Event("submit"));
    await new Promise((resolve) => setTimeout(resolve, 10));

    window.document.getElementById("titulo").value = "Soma";
    window.document.getElementById("descricao").value = "2+2";
    window.document.getElementById("expressao").value = "2 + 2";
    window.document.getElementById("dificuldade").value = "facil";
    window.document.getElementById("categoria").value = "aritmetica";
    window.document.getElementById("criadoPorUsuarioId").value = "1";
    window.document.getElementById("problemaForm").dispatchEvent(new window.Event("submit"));
    await new Promise((resolve) => setTimeout(resolve, 10));

    window.document.getElementById("tentativaProblemaId").value = "1";
    window.document.getElementById("tentativaResposta").value = "4";
    window.document.getElementById("tentativaForm").dispatchEvent(new window.Event("submit"));

    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(window.document.getElementById("resultado").textContent).toContain("Resposta correta");
  });
});
