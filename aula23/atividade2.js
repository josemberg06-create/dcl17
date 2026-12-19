// Atividade 2 - Na black fraude do cleitinho foi padronizado um desconto por categoria. Então crie um array de "promoções" para exibir no site apenas nesse período de promoções. Os descontos serão:
//papelaria : 35 off
//móveis : 20 off
//livros : 50 off
//eletrônicos: 25 off


let promocoes = produtos.map ((promo)=>{
    let proDesconto = {...promo}
    if(proDesconto.categoria === "papelaria"){
        proDesconto.preco = proDesconto.preco * 0.65
    } else if (proDesconto.categoria === "moveis"){
	proDesconto.preco = proDesconto.preco * 0.8
    } else if (proDesconto.categoria === "livros"){
	proDesconto.preco = proDesconto.preco * 0.5
    } else if (proDesconto.categoria === "eletronicos"){
	proDesconto.preco = proDesconto.preco * 0.75
    }
     return proDesconto
})



//console.log(produtos, descontos)

//mostrar os produtos com desconto apenas se estiver no período promocional
function exibirProdutosProcionais(promocional){
    // se promocional true mostra o novo array modificado da promocao
    // se false  mostra o array original 
    promocional? console.log(promocoes): console.log(produtos)
}

exibirProdutosProcionais(true)

// let promocoes = produtos.map((promo)=>{

// let produtoPromo = {...promo}

// let papel = 0.35

// let movel = 0.20

// let livro = 0.50

// let eletronico = 0.25



// if(promo .categoria === "papelaria"){

// produtoPromo .preco  = promo .preco * (1 - papel )



// } else if(promo .categoria === "moveis"){

// produtoPromo .preco = promo .preco * (1 - movel )



// }else if(promo .categoria === "livros"){

// produtoPromo .preco = promo .preco * (1 - livro )



// }else if (promo .categoria === "eletronicos"){

// produtoPromo .preco = promo .preco * (1 - eletronico )

// }

// return produtoPromo

// });

// console.log(promocoes)