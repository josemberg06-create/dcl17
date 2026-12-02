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

console.log(promocoes)