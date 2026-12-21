import ValidaCPF from "./ValidaCPF";

export default class GeraCPF{
    rand(min=100000000,max=999999999){
        return String(Math.floor(Math.random()*(max-min)+min))
    }

    formatar(cpf){
        return `
            ${cpf.slice(0,3)}.${cpf.slice(3,6)}.${cpf.slice(6,9)}-${cpf.slice(9,11)}
        `
    }

    gerarCPF(){
        let cpfLimpo = this.rand()

        let digito1 = ValidaCPF.geraDigito(cpfLimpo)
        let digito2 = ValidaCPF.geraDigito(cpfLimpo + digito1)
        let cpfCompleto = cpfLimpo + digito1 + digito2
        return this.formatar(cpfCompleto)
    }

}