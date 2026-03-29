const input = document.getElementById('taskInput');
const btn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

// 1. Carregar tarefas do LocalStorage ao abrir a página
document.addEventListener('DOMContentLoaded', () => {
    const savedTasks = JSON.parse(localStorage.getItem('minhasTarefas')) || [];
    savedTasks.forEach(task => renderTask(task));
});

// 2. Função para criar a tarefa na tela (Renderizar)
function renderTask(taskText) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Excluir</button>
    `;

    // Funcionalidade de excluir
    li.querySelector('.delete-btn').addEventListener('click', () => {
        removeTaskFromStorage(taskText);
        li.remove();
    });

    list.appendChild(li);
}

// 3. Evento de clique para Adicionar
btn.addEventListener('click', () => {
    const taskText = input.value;

    if (taskText === '') {
        alert("Digite uma tarefa!");
        return;
    }

    renderTask(taskText);
    saveTaskToStorage(taskText);
    input.value = ''; 
});

// 4. Salvar no LocalStorage
function saveTaskToStorage(task) {
    const tasks = JSON.parse(localStorage.getItem('minhasTarefas')) || [];
    tasks.push(task);
    localStorage.setItem('minhasTarefas', JSON.stringify(tasks));
}

// 5. Remover do LocalStorage
function removeTaskFromStorage(taskToRemove) {
    let tasks = JSON.parse(localStorage.getItem('minhasTarefas')) || [];
    tasks = tasks.filter(task => task !== taskToRemove);
    localStorage.setItem('minhasTarefas', JSON.stringify(tasks));
}