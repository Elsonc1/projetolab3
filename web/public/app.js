const resultado = document.getElementById("resultado");
const usuariosLista = document.getElementById("usuariosLista");
const problemasLista = document.getElementById("problemasLista");

function showResult(data) {
  resultado.textContent = JSON.stringify(data, null, 2);
}

async function request(path, method = "GET", payload) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Erro na requisicao");
  return data;
}

function userFormPayload() {
  return {
    nome: document.getElementById("nome").value.trim(),
    idade: Number(document.getElementById("idade").value),
    cidade: document.getElementById("cidade").value.trim()
  };
}

function problemFormPayload() {
  return {
    titulo: document.getElementById("titulo").value.trim(),
    descricao: document.getElementById("descricao").value.trim(),
    expressao: document.getElementById("expressao").value.trim(),
    dificuldade: document.getElementById("dificuldade").value.trim(),
    categoria: document.getElementById("categoria").value.trim(),
    criadoPorUsuarioId: Number(document.getElementById("criadoPorUsuarioId").value)
  };
}

function fillUserForm(user) {
  document.getElementById("usuarioId").value = user?.id || "";
  document.getElementById("nome").value = user?.nome || "";
  document.getElementById("idade").value = user?.idade || "";
  document.getElementById("cidade").value = user?.cidade || "";
}

function fillProblemForm(problem) {
  document.getElementById("problemaId").value = problem?.id || "";
  document.getElementById("titulo").value = problem?.titulo || "";
  document.getElementById("descricao").value = problem?.descricao || "";
  document.getElementById("expressao").value = problem?.expressao || "";
  document.getElementById("dificuldade").value = problem?.dificuldade || "";
  document.getElementById("categoria").value = problem?.categoria || "";
  document.getElementById("criadoPorUsuarioId").value = problem?.criadoPorUsuarioId || "";
}

function renderUsers(users) {
  usuariosLista.innerHTML = "";
  users.forEach((user) => {
    const row = document.createElement("div");
    row.className = "row";
    const info = document.createElement("div");
    info.textContent = `#${user.id} - ${user.nome} (${user.idade}) - ${user.cidade}`;

    const actions = document.createElement("div");
    actions.className = "row-actions";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Editar";
    editBtn.addEventListener("click", () => fillUserForm(user));
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "Excluir";
    delBtn.className = "danger";
    delBtn.addEventListener("click", async () => {
      await request(`/usuarios/${user.id}`, "DELETE");
      await loadUsers();
      showResult({ mensagem: "Usuario removido" });
    });

    actions.append(editBtn, delBtn);
    row.append(info, actions);
    usuariosLista.appendChild(row);
  });
}

function renderProblems(problems) {
  problemasLista.innerHTML = "";
  problems.forEach((problem) => {
    const row = document.createElement("div");
    row.className = "row";
    const info = document.createElement("div");
    info.textContent = `#${problem.id} - ${problem.titulo} [${problem.categoria}/${problem.dificuldade}] expr="${problem.expressao}" => ${problem.respostaEsperada} (autor ${problem.criadoPorUsuarioId})`;

    const actions = document.createElement("div");
    actions.className = "row-actions";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Editar";
    editBtn.addEventListener("click", () => fillProblemForm(problem));
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "Excluir";
    delBtn.className = "danger";
    delBtn.addEventListener("click", async () => {
      await request(`/problemas/${problem.id}`, "DELETE");
      await loadProblems();
      showResult({ mensagem: "Problema removido" });
    });
    actions.append(editBtn, delBtn);
    row.append(info, actions);
    problemasLista.appendChild(row);
  });
}

async function loadUsers() {
  const users = await request("/usuarios");
  renderUsers(users);
}

async function loadProblems() {
  const problems = await request("/problemas");
  renderProblems(problems);
}

document.getElementById("usuarioForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const id = document.getElementById("usuarioId").value;
    const method = id ? "PUT" : "POST";
    const url = id ? `/usuarios/${id}` : "/usuarios";
    const saved = await request(url, method, userFormPayload());
    fillUserForm(null);
    await loadUsers();
    showResult(saved);
  } catch (error) {
    showResult({ error: error.message });
  }
});

document.getElementById("problemaForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const id = document.getElementById("problemaId").value;
    const method = id ? "PUT" : "POST";
    const url = id ? `/problemas/${id}` : "/problemas";
    const saved = await request(url, method, problemFormPayload());
    fillProblemForm(null);
    await loadProblems();
    showResult(saved);
  } catch (error) {
    showResult({ error: error.message });
  }
});

document.getElementById("tentativaForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const problemaId = Number(document.getElementById("tentativaProblemaId").value);
    const resposta = document.getElementById("tentativaResposta").value;
    const data = await request(`/problemas/${problemaId}/tentar`, "POST", { resposta });
    showResult(data);
  } catch (error) {
    showResult({ error: error.message });
  }
});

document.getElementById("reloadUsuarios").addEventListener("click", () => loadUsers());
document.getElementById("reloadProblemas").addEventListener("click", () => loadProblems());

window.addEventListener("load", async () => {
  try {
    await loadUsers();
    await loadProblems();
  } catch (error) {
    showResult({ error: error.message });
  }
});
