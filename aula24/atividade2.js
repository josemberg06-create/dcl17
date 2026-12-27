const centroLousa = document.getElementById('centroLousa')

const botaoVermelho = document.getElementById('botaoVermelho')

const botaoVerde = document.getElementById('botaoVerde')

const botaoAzul = document.getElementById('botaoAzul')

function pintarLousa (cor){
    centroLousa.style.backgroundColor = cor
}

botaoVermelho.addEventListener('click', function(){
    pintarLousa('red')
    centroLousa.innerHTML='VERMELHO'
})

botaoVerde.addEventListener('click', function(){
    pintarLousa('green')
    centroLousa.innerHTML='VERDE'

})

botaoAzul.addEventListener('click', function(){
    pintarLousa('blue')
     centroLousa.innerHTML='AZUL'
})


centroLousa.addEventListener('dblclick', function(){
    pintarLousa('black')
    centroLousa.innerHTML= ''
})
