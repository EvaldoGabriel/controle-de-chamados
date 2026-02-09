let chamados = JSON.parse(localStorage.getItem("chamados")) || [];

function criarChamado() {
  const titulo = document.getElementById("titulo").value;
  const descricao = document.getElementById("descricao").value;

  if (!titulo || !descricao) {
    alert("Preencha todos os campos!");
    return;
  }

  chamados.push({
    id: Date.now(),
    titulo,
    descricao,
    status: "Aberto"
  });

  salvar();
  limparFormulario();
  renderChamados();
}

function salvar() {
  localStorage.setItem("chamados", JSON.stringify(chamados));
}

function limparFormulario() {
  document.getElementById("titulo").value = "";
  document.getElementById("descricao").value = "";
}

function renderChamados() {
  const lista = document.getElementById("listaChamados");
  const filtro = document.getElementById("filtro").value;

  lista.innerHTML = "";

  chamados
    .filter(c => filtro === "todos" || c.status === filtro)
    .forEach(chamado => {
      const div = document.createElement("div");
      div.className = "chamado";

      div.innerHTML = `
        <h3>${chamado.titulo}</h3>
        <p>${chamado.descricao}</p>
        <p class="status ${chamado.status.split(" ")[0]}">
          Status: ${chamado.status}
        </p>

        <div class="actions">
          <button onclick="alterarStatus(${chamado.id}, 'Em andamento')">Em andamento</button>
          <button onclick="alterarStatus(${chamado.id}, 'Fechado')">Fechar</button>
          <button onclick="excluirChamado(${chamado.id})">Excluir</button>
        </div>
      `;

      lista.appendChild(div);
    });
}

function alterarStatus(id, status) {
  chamados = chamados.map(c =>
    c.id === id ? { ...c, status } : c
  );
  salvar();
  renderChamados();
}

function excluirChamado(id) {
  if (!confirm("Deseja excluir este chamado?")) return;
  chamados = chamados.filter(c => c.id !== id);
  salvar();
  renderChamados();
}

renderChamados();