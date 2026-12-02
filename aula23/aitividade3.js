// Atividade 3 - O Cleitinho quer criar departamentos mais organizados dentro site, pra isso você precisa categorizar os produtos em arrays separados. Crie uma função que receba o array original (com todos os produtos de todas as categorias) e um nome de categoria. Essa função deverá retornar o array filtrado, com apenas os produtos da categoria recebida como parâmetro.

let produtosEletronicos = produtos.filter((prod) => prod.categoria === "Eletrônicos")
let produtosPapelaria = produtos.filter((prod) => prod.categoria === "papelaria")
let produtosLivros = produtos.filter((prod) => prod.categoria ==="livros")
let produtosMoveis = produtos.filter((prod) => prod.categoria === "moveis")


function filPorCategoria(arrayProdutos, categoria){
    arrayProdutos = {...produtos}
    categoria = {produtosEletronicos,produtosPapelaria,produtosLivros,produtosMoveis}

    return arrayProdutos
    return categoria
}

console.log(filPorCategoria)

