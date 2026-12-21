// fetch("pessoas.json")
//   .then((response) => {
//     return response.json();
//   })
//   .then((obj) => {
//     carregarPessoasEmTabela(obj);
//   });

axios("pessoas1.json").then((response) => {
  carregarPessoasEmTabela(response.data);
});

function carregarPessoasEmTabela(obj) {
  let table = document.createElement("table");

  for (let pessoa of obj) {
    let tr = document.createElement("tr");

    let td = document.createElement("td");
    td.innerHTML = pessoa.nome;
    tr.appendChild(td);

    let td2 = document.createElement("td");
    td2.innerHTML = pessoa.idade;
    tr.appendChild(td2);

    let td3 = document.createElement("td");
    td3.innerHTML = pessoa.salario;
    tr.appendChild(td3);

    table.appendChild(tr);
  }

  console.log(table);

  let resultado = document.querySelector(".resultado");
  resultado.appendChild(table);
}
