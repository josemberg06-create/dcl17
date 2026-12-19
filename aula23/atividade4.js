const atividade4 = document.querySelector("#atividade4")


  produtos.forEach((item) => {

    atividade4.innerHTML +=
   `      <div id = ${item.nome} style = "border:1px solid black" >
                <h1> ${item.nome}</h1>
                <h2> Preço do produto: ${item.preco}</h2>
                <h2> Qtd: ${item.quantidade}</h2>
                <h3> Avaliação: ${item.notas}</h3>
            </div>

    `
  })


// const atividade4 = document.querySelector("#atividade4")


// produtos.forEach((item)=>{
//     atividade4.innerHTML+=`
//     <div id="${item.nome}" class="card-produto">
//         <h1 class="card-nome">${item.nome}</h1>
//         <h2 class="card-preco">${item.preco}</h2>
//         <h2 class="card-quantidade">Quantidade Disponível: ${item.quantidade}</h2>
//         <h3 class="card-avaliacao">Avaliação: ${item.notas}</h3>
//     </div>
//     `
// })