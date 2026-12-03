let paragrafos = document.getElementsByTagName('p')
console.log(paragrafos)

paragrafos[1].style.color = 'red'
paragrafos[1].style.backgroundColor = 'blue'
paragrafos[1].innerHTML = 'Fui alterado por JavaScript'
paragrafos[1].style.fontSize = '40px'
paragrafos[1].style.margin = '20px'
paragrafos[1].style.padding = '20px'
paragrafos[1].style.border = '2px solid black'

console.log(comClasse)

let comId = document.getElementById('especial')
console.log(comId)

//com relação ao conteúdo de uma tag
//innerHTML : todo o html (tags e conteúdo, incluindo o que está oculto por css)
console.log(comId.innerHTML)

//innerText: apenas o texto (sem tags) e o que está visível (ignora o que está oculto por css)
console.log(comId.innerText)

//textContent: apenas o texto (sem tags) e o que está oculto pelo css
console.log(comId.textContent)

let imagem = document.getElementsByTagName('img')[0]
console.log(imagem.src)
imagem.src = 'https://placehold.co/600x400/orange/white'

let container = document.getElementById('container')

container.innerHTML = `<h1>Alterado por JavaScript</h1>
<p>Este conteúdo foi alterado por JavaScript</p>`