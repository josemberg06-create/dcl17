// atividade 1  - Para o array de produtos mostre no console as informações no seguinte formato: Nome Produto - R$ preço - Quantidade Disponível : qtd - Avaliação : nota

/*
function mostrarNoConsole(valor){
    let dobro = valor * 2
    console.log(`${valor} recebido como parâmetro e modifiquei para ${dobro}`)
}
original.forEach((item)=> mostrarNoConsole(item))

console.log(produtos)

*/

produtos.forEach(item => {
    console.log('-----------------')
    console.log(`Nome produto: ${item.nome} `)
    console.log(`Preço: ${item.preco} R$ `)
    console.log(`Quantidade disponivel: ${item.quantidade} `)
    console.log(`Nota: ${item.notas} `)
    
});
