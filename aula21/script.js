// =========================================
// LISTA DE PRODUTOS (array de objetos)
// Cada objeto é um produto da loja.
// =========================================

//selecionar elementos
const tituloPagina = document.getElementsByClassName('cabecalho-titulo')[0]

const subTituloPagina = document.getElementsByClassName('cabecalho-subtitulo')[0]

//Atividade 1
tituloPagina.innerHTML = 'Loja Live 17'
subTituloPagina.innerHTML = 'Resolução da Atividade 1'


const produtos = [
  // ----- Produto 1 (exemplo completo) -----
  {
    nome: "Fone de Ouvido Bluetooth",
    categoria: "Eletrônicos",
    descricao: "Som de alta qualidade, bateria de 20 horas e cancelamento de ruído.",
    preco: 199.9,
    precoAntigo: 299.9,   // opcional: aparece riscado
    selo: "Novo",         // opcional: etiqueta no canto do card
    imagem: "https://picsum.photos/seed/fone/400/300"
  },

  // ----- Produto 2 (incompleto) -----
  // TAREFA 2: complete este produto com categoria, descricao e preco
  //faça a seleção dos elementos do document que já existem no HTML e altere o conteúdo das tags.
  //Arquivos atualizados, considere a versão que estiver no gitHub ( removida as funções de montagem da vitrine.)
  {
    nome: "Mochila Escolar",
    imagem: "https://picsum.photos/seed/mochila/400/300",
    categoria: "Papelaria", 
    descricao: "Mochila para escola com alta capacidade e espaço, material resistente.",
    precoAntigo: 250.00,
    preco: 190.00,
    selo: "Novo"
  },

  // ----- Produto 3 -----
  // TAREFA 3: crie um produto novo aqui embaixo (não esqueça da vírgula entre os objetos!)

    {
    nome: "Mochila Escolar Outra",
    imagem: "https://picsum.photos/seed/mochila/400/300",
    categoria: "Papelaria", 
    descricao: "Mochila para escola com alta capacidade e espaço, material resistente.",
    precoAntigo: 450.00,
    preco: 390.00,
    selo: "Novo"
  },

];



// =========================================
// FUNÇÕES
// =========================================

// Transforma um número em preço: 199.9 -> "R$ 199,90"