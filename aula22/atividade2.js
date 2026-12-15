//etapas : criar os elementos/ adicionar conteúdo / atribuir filho ao pai.

//Mostre as seguintes informações dentro de uma div:
let infos= ['Cleitinho', '10 anos', 'cletinho@gatolaranja.com'] // h1, h2, h2
//Crie uma div com id no html e insira as informações acima, usando os métodos createElement e appendChild

const atividade2 = document.querySelector('#atividade2')
const h1 = document.createElement('h1')
const h2 = document.createElement('h2')
const h3 = document.createElement('h3') 

h1.innerHTML = infos[0]
h2.innerHTML = infos[1]
h3.innerHTML = infos[2]

atividade2.appendChild(h1)
atividade2.appendChild(h2)
atividade2.appendChild(h3)