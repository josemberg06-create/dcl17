// ===== 1. SELECIONANDO OS ELEMENTOS =====
const lampada = document.getElementById('lampada')
const aviso = document.getElementById('aviso')


// ===== 2. ARRAY DE IMAGENS =====
const imagens = [
    { 
        nome: 'Lampada quebrada',
        imagem: 'https://raw.githubusercontent.com/techcomkathia/DC-L17/main/aula24/img/lampada-quebrada.svg' 
    },
    { 
        nome: 'Lampada Apagada',
        imagem: 'https://raw.githubusercontent.com/techcomkathia/DC-L17/main/aula24/img/lampada-apagada.svg' 
    } ,

    { 
    
        nome: 'Lampada acesa',
        imagem: 'https://raw.githubusercontent.com/techcomkathia/DC-L17/main/aula24/img/lampada-acesa.svg' 
    }

]

// ===== 3. FUNÇÃO QUE MOSTRA A MENSAGEM DE ERRO =====

// recebe a ação que deu errado ('trocar', 'acender' ou 'apagar')
// e mostra uma única mensagem com os dois motivos possíveis
function mostrarErro(acao){
switch(acao){

  case 'trocar':
            aviso.innerHTML = 'Perigo! Apague a lâmpada antes de trocar ou a lâmpada não está quebrada, não precisa trocar.'
            
            break;

    case 'acender':
            aviso.innerHTML = 'A lâmpada está quebrada, troque a lâmpada primeiro, ou a lâmpada já está acesa'
            break;
        
    case 'apagar':
        aviso.innerHTML = 'A lâmpada está quebrada, troque a lâmpada primeiro, ou a lâmpada já está apagada'
            break;

    case 'texo':
        aviso.innerHTML = ""
}
}

// ===== 4. FUNÇÕES DOS BOTÕES =====
// cada função confere o alt da imagem:
// se a ação for permitida, troca o src e o alt; se não, mostra o erro

// TROCAR: só funciona se a lâmpada estiver quebrada -> fica apagada

function trocar(){

    if(lampada.alt === imagens[0].nome){
        lampada.src = imagens[1].imagem
        lampada.alt= imagens[1].nome
        mostrarErro('texo')
    }else{
        mostrarErro('trocar')
    }
}

function acender(){

    if(lampada.alt === imagens[1].nome){
        lampada.src = imagens[2].imagem
        lampada.alt= imagens[2].nome
        mostrarErro('texo')
    }else{
        mostrarErro('acender')
    }
}

function apagar(){

    if(lampada.alt === imagens[2].nome){
        lampada.src = imagens[1].imagem
        lampada.alt= imagens[1].nome
        mostrarErro()
    }else{
        mostrarErro('apagar')
    }
}