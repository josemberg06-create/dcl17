
//metodos com os seletores do css
//retorna um nodeList com TODOS os elementos de um seletor específico
let titulos = document.querySelectorAll('h1')
// seletor de classe .minhaClasse
// seletor de ID #meuId

//retorna apenas a primeira ocorrência do seletor. Muito indicado para seleções com id
let unico = document.querySelector('#tituloRodape')


console.log(titulos)

titulos[0].innerHTML = 'Conteudo'
unico.innerHTML = 'Conteúdo inserido pelo javascript'


console.log(titulos[0].classList)


//adicionar nova classe
titulos[0].classList = 'verde'
console.log(titulos[0].classList);
titulos[0].classList = 'vermelho'
console.log(titulos[0].classList);
titulos[0].classList = 'grande'
console.log;(titulos[0].classList);


//Sempre usar o metodo add
titulos[0].classList.add('vermelho')
console.log(titulos[0].classList)

//para remover usar o metodo remove
titulos[0].classList.remove('vermelho')
console.log(titulos[0].classList)

//ATIVIDADE 1


//no css do arquivo do desafio crie a classe oculta ( com o display none)
//selecione o elemento do cardápio que mostra os acompanhamentos e oculte ele da visualização bem como o link que é mostrado no menu de navegação. Dica: crie uma função chamada ocultar, que receba como parâmetro os seletores do link do menu e da seção do cardápio. 

const linksMenu = document.querySelectorAll('a')