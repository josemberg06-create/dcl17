const formulario = document.getElementById('formTarefa')
const campoTarefa = document.getElementById('campoTarefa')
const aviso = document.getElementById('aviso')
const contador = document.getElementById('contador')
const listaTarefas = document.getElementById('listaTarefas')


// Capturar o envio do formulário
formulario.addEventListener('submit', function(event){
    event.preventDefault()
    const textoTarefa = campoTarefa.value.trim()
    aviso.textContent = ''
   

    if (textoTarefa === ''){
        aviso.textContent = 'Digite uma tarefa válida'
       return
    }

    const tarefa = document.createElement('li')
    tarefa.textContent = textoTarefa
    listaTarefas.appendChild(tarefa)
    contador.textContent = `Total de tarefas: ${ listaTarefas.children.length}`
    console.log(listaTarefas)
    campoTarefa.value = ''
})

// Captura o texto digitada