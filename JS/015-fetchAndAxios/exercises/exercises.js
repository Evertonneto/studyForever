/*
 * Exercícios de fixação - Fetch e Axios
 *
 * Implemente cada função de acordo com o enunciado em index.html.
 * As funções são chamadas pelos controles da página para facilitar os testes.
 */

const API_URL = "https://jsonplaceholder.typicode.com";

document.querySelector("#listar-usuarios").addEventListener("click", listarUsuarios);
document.querySelector("#form-posts").addEventListener("submit", (event) => {
  event.preventDefault();
  const userId = document.querySelector("#user-id").value;
  listarPostsPorUsuario(userId);
});
document.querySelector("#form-criacao").addEventListener("submit", (event) => {
  event.preventDefault();
  const titulo = document.querySelector("#titulo").value;
  const conteudo = document.querySelector("#conteudo").value;
  criarPost(titulo, conteudo);
});
document.querySelector("#carregar-pessoas").addEventListener("click", carregarPessoas);

async function listarUsuarios() {
  // Exercício 1: use fetch para buscar e exibir os usuários.
}

async function listarPostsPorUsuario(userId) {
  // Exercício 2: use axios.get e o parâmetro userId para buscar os posts.
}

async function criarPost(titulo, conteudo) {
  // Exercício 3: use fetch com POST para criar um post.
}

async function carregarPessoas() {
  // Exercício 4: use axios para carregar pessoas.json e montar uma tabela.
}
