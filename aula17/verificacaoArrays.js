let pessoasAprovadas = [ 'Ana', 'Beatriz', 'Catarina', 'Daniela', 'João', 'Paulo', 'Carlos', 'Joaquim', 'Ana', 'João' ]

//vamos verificar se o josé foi aprovado:
console.log(pessoasAprovadas.includes('José')) //false
console.log(pessoasAprovadas.includes('Ana')) //true

// o josé não está na lista, mas podemos usar o método indexOf
console.log(pessoasAprovadas.indexOf('José')) //-1
console.log(pessoasAprovadas.indexOf('Ana')) //0

//você recebeu um array de notas, onde cada elemento do array é um array de 3 notas de um aluno.
//Você deverá calcular a média de cada aluno e adicionar em um array de médias

let medias = []
let notas = [
    [8,8,7],
    [10,8,6],
    [5,8,10],
    [7,8,10],
    [10,10,10]
]