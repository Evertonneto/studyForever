
document.addEventListener('click',(event)=>{
    
    let el = event.target
    let tagName = el.tagName.toLowerCase()
    if(tagName === 'a'){
        event.preventDefault()
        carregarResultado(el)
    }
})

async function carregarResultado(el){
    let href = el.getAttribute('href')

    try{
        let response = await fetch(href)
        if(response.status > 400 && response.status < 500) throw new Error('Erro ao carregar a página!')
        let html = await response.text()
        carregarPagina(html)

    }catch(e){
        carregarPagina("<p>Erro ao encontrar a página!!!</p>")
        console.error(e)
    }

    // fetch(href)
    // .then(response => {
    //     if(response.status > 400 && response.status < 500){
    //         // return "<p>Erro ao encontrar a página!</p>"
    //         throw new Error('Página não encontrada')
    //     }
    //     return response.text()}
    // )
    // .then(HTML => carregarPagina(HTML))
    // .catch(e=>{
    //     carregarPagina("<p>Erro ao encontrar a página!!!</p>")
    //     console.log(e)
    // })

}

function carregarPagina(html){
    let resultado = document.querySelector('.resultado')
    resultado.innerHTML = html
}