/*
 * Exercicios de fixacao - AJAX
 *
 * Os exercicios usam os arquivos pagina1.html, pagina2.html e pagina3.html
 * desta mesma pasta.
 */

// Exercicio 1
// Crie uma funcao chamada buscarPagina(url) que:
// 1. Crie uma requisicao com XMLHttpRequest.
// 2. Faca uma requisicao GET para a URL recebida.
// 3. Exiba no console o conteudo retornado quando o status for 200.
// 4. Exiba uma mensagem de erro no console quando a requisicao falhar.
//
// Teste com: buscarPagina("pagina1.html");

function buscarPagina(url) {
    const xhr = new XMLHttpRequest()
    xhr.open('GET',url,true)
    xhr.addEventListener('load',()=>{
      if(xhr.status >= 200 && xhr.status <= 299){
        console.log(xhr.response)
      }else{
        console.log(xhr.status)
    }
    })
    xhr.send()
}

buscarPagina('pagina1.html')

// Exercicio 2
// Crie uma funcao chamada carregarPaginaComPromise(url) que:
// 1. Retorne uma Promise.
// 2. Use XMLHttpRequest para buscar a URL recebida.
// 3. Resolva a Promise com xhr.response quando o status estiver entre 200 e 299.
// 4. Rejeite a Promise com xhr.statusText quando houver erro.
// 5. Use then e catch para inserir o resultado no elemento .resultado.
//
// Teste com: carregarPaginaComPromise("pagina2.html");

function carregarPaginaComPromise(url) {
  return new Promise((resolve,reject)=>{
    const xhr = new XMLHttpRequest()
    xhr.open('GET',url,true)
    xhr.send()
    xhr.addEventListener('load',(res)=>{
      if(xhr.status >= 200 && xhr.status <= 300){
        resolve(xhr.response)
      }else{
        reject("Erro HTTP: " + xhr.statusText)
      }
    })

  })
}

carregarPaginaComPromise('pagina2.html').then(res=>console.log(res)).catch((e)=>console.error(e))
