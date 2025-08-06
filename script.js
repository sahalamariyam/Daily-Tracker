// script.js
const addBtn = document.getElementById('add-btn');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', function() {
    const task = todoInput.value.trim();
    if (task) {
        const li = document.createElement('li');
        li.textContent = task;

        // Add a delete button
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = function() {
            todoList.removeChild(li);
        };
        li.appendChild(delBtn);

        todoList.appendChild(li);
        todoInput.value = '';
    }
});