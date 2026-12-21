import GeraCPF from './modules/geraCPF'

import './assets/css/style.css'

(function(){
    let geraCPF = new GeraCPF()
    let cpf = geraCPF.gerarCPF()

    let campoCPF = document.querySelector('.cpfGerado')
    campoCPF.innerHTML = cpf
})()
