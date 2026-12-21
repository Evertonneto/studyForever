/*
 * EXERCICIO 2 - Reforco de Promise
 *
 * Problema real:
 * Ao montar o painel de uma loja, a aplicacao precisa buscar tres dados:
 * - Perfil do usuario;
 * - Pedidos recentes;
 * - Produtos em promocao.
 *
 * Os dados podem demorar tempos diferentes. Use Promises para aguardar
 * todas as etapas e montar um objeto com o resultado final.
 */

function buscarDados(nome, tempo, falhar = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (falhar) {
        reject(new Error(`Falha ao buscar ${nome}`));
        return;
      }

      resolve({ nome, tempo });
    }, tempo);
  });
}

function montarPainelDaLoja() {
  const perfil = buscarDados("perfil do usuario", 800);
  const pedidos = buscarDados("pedidos recentes", 500);
  const promocao = buscarDados("produtos em promocao", 700);

  // Implemente a resolucao das tres Promises em paralelo.
  // Requisitos:
  // - Use Promise.all.
  // - Retorne um objeto com perfil, pedidos e promocao.
  // - Trate a rejeicao com catch.

  return Promise.all([perfil,pedidos,promocao]).then((values)=>{
    return {
      perfil: {nome:values[0].nome, tempo:values[0].tempo},
      pedidos: {nome:values[1].nome, tempo:values[1].tempo},
      promocao: {nome:values[2].nome, tempo:values[2].tempo}
    }
  }).catch((e)=>{
    throw new Error(e.message)
  })

}

// Teste no navegador ou no Node.js:
montarPainelDaLoja()
  .then((painel) => console.log("Painel montado:", painel))
  .catch((erro) => console.error("Nao foi possivel montar o painel:", erro.message));

/*
 * Desafio extra:
 * Mude o terceiro argumento de uma das chamadas para true e confirme
 * que o catch recebe a mensagem de erro correta.
 */
