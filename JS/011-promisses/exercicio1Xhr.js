/*
 * EXERCICIO 1 - Revisao de XMLHttpRequest (XHR)
 *
 * Objetivo:
 * Criar uma funcao buscarUsuarioXHR que busca um usuario em uma API
 * publica usando XMLHttpRequest.
 *
 * URL: https://jsonplaceholder.typicode.com/users/1
 *
 * Requisitos:
 * 1. Criar uma instancia de XMLHttpRequest.
 * 2. Configurar uma requisicao GET para a URL recebida.
 * 3. Exibir os dados no console quando o status estiver entre 200 e 299.
 * 4. Exibir uma mensagem de erro no console em caso de falha HTTP ou de rede.
 * 5. Converta a resposta JSON antes de exibir o usuario.
 */

function buscarUsuarioXHR(url) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET',url,true)

  xhr.addEventListener('load',()=>{
    if(xhr.statusText >= 200 || xhr.statusText < 300){
      const usuario = JSON.parse(xhr.responseText)
      console.log(usuario)
    }else{
      console.error("Erro HTTP:", xhr.status)
    }
  })

  xhr.addEventListener('error',()=>{
    console.error("Falha de rede")
  })

  xhr.send()

}

// Teste no navegador:
buscarUsuarioXHR("https://jsonplaceholder.typicode.com/users/2");
