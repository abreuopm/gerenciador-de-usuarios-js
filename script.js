const usuarios = [];

function adicionarUsuario() {
  const nome = document.getElementById("nome").value;
  const idade = document.getElementById("idade").value;
  const lista = document.getElementById("listaUsuarios");

  if (nome === "" || idade === "") {
    alert("Preencha todos os campos");
    return;
  }

  const usuario = {
    nome: nome,
    idade: Number(idade)
  };

  usuarios.push(usuario);
  atualizarLista();
  limparCampos();
}

function atualizarLista() {
  const lista = document.getElementById("listaUsuarios");
  lista.innerHTML = "";

  for (let i = 0; i < usuarios.length; i++) {
    const item = document.createElement("li");
    const status = usuarios[i].idade >= 18 ? "Maior" : "Menor";

    item.textContent = `${usuarios[i].nome} - ${usuarios[i].idade} anos (${status} de idade)`;
    lista.appendChild(item);
  }
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("idade").value = "";
}