let nome = 'Matheus';

export const soma = (a, b) => a + b;

export default class Pessoa{
    constructor(nome,idade){
        this.nome = nome;
        this.idade = idade;
    }
}

export { nome }