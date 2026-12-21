/*
 * Exercicios de fixacao - Fetch API
 *
 * Use os exercicios em uma pagina HTML que tenha os elementos indicados
 * nos enunciados. As APIs utilizadas sao publicas e servem apenas para
 * estudo.
 */

// Exercicio 1
// Crie uma funcao chamada listarUsuarios() que:
// 1. Use fetch para buscar os usuarios da URL abaixo.
// 2. Converta a resposta para JSON.
// 3. Mostre o nome e o email de cada usuario no elemento .usuarios.
// 4. Crie um <li> para cada usuario encontrado.
// 5. Mostre uma mensagem de erro no elemento .mensagem quando a requisicao
//    falhar ou quando a resposta nao tiver status de sucesso.
// 6. Mostre "Carregando..." em .mensagem enquanto a requisicao estiver ativa.
//
// URL: https://jsonplaceholder.typicode.com/users
//
// Teste com: listarUsuarios();

let usersButton = document.getElementById("users");

usersButton.addEventListener("click", (event) => {
  event.preventDefault();
  listarUsuarios();
});

async function listarUsuarios() {
  const href = "https://jsonplaceholder.typicode.com/users";
  const resultado = document.querySelector(".resultado");
  resultado.textContent = "Carregando...";
  let list = document.createElement("ul");

  try {
    const response = await fetch(href);
    if (!response.ok) throw new Error("Erro ao carregar os usuarios!");
    const obj = await response.json();
    obj.forEach((value) => {
      let listElement = document.createElement("li");
      let textElement = document.createTextNode(
        `${value.name} - ${value.email}`,
      );
      listElement.appendChild(textElement);
      list.appendChild(listElement);
    });

    resultado.textContent = "";
    resultado.appendChild(list);
  } catch (e) {
    resultado.innerHTML = "<h2>Erro ao carregar os usuários</h2>";
    console.error(e);
  }
}

// Exercicio 2
// Crie uma funcao async chamada criarPost(titulo, conteudo) que:
// 1. Use fetch com o metodo POST para enviar os dados para a URL abaixo.
// 2. Envie um objeto JSON com as propriedades title, body e userId.
// 3. Configure o cabecalho Content-Type como application/json.
// 4. Converta a resposta para JSON e exiba o post criado no elemento .resultado.
// 5. Mostre "Enviando..." em .mensagem durante a requisicao.
// 6. Trate erros de rede e respostas que nao tenham status de sucesso.
// 7. Limpe o formulario depois que o post for criado com sucesso, caso exista
//    um formulario com a classe .formulario-post.
//
// URL: https://jsonplaceholder.typicode.com/posts
//

let createPostButton = document.getElementById('posts')
createPostButton.addEventListener('click',(event)=>{
  event.preventDefault()
  criarPost('First Title','Um novo começo para a nossa história')
})

async function criarPost(titulo, conteudo) {
  const href = "https://jsonplaceholder.typicode.com/posts";
  let result = document.querySelector('.resultado')
  result.textContent = ""
  let responseTextNode = document.createElement('p')

  try{
    let response = await fetch(href,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        title:titulo,
        body:conteudo,
        userId:12
      })
    })
    if(!response.ok) throw new Error('Erro na requisição')
    let data = await response.json()
    let responseText = document.createTextNode(`${data.id} - ${data.title} - ${data.body}`)
    responseTextNode.appendChild(responseText)
    result.appendChild(responseTextNode)
  }catch(e){
    console.log(e)
  }
}
