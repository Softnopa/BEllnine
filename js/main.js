let todos = JSON.parse(localStorage.getItem("todos")) || [];

const todoList = document.querySelector(".todo-list");
const todoInput = document.querySelector(".todo-input");
const addBtn = document.querySelector(".add-btn");
const themeToggle = document.querySelector(".theme-toggle");
const madeByText = document.querySelector(".made-by");

if (localStorage.getItem("dark-mode") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.checked = true;
    if (madeByText) {
        madeByText.textContent = "Aziz Rules the Dark";
    }
}

themeToggle.addEventListener("change", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("dark-mode", "dark");
        themeToggle.checked = true;
        if (madeByText) madeByText.textContent = "Aziz Rules the Dark";
    } else {
        localStorage.setItem("dark-mode", "light");
        themeToggle.checked = false;
        if (madeByText) madeByText.textContent = "Made By Aziz";
    }
});

function renderTodos() {
    todoList.innerHTML = "";
    for (let i = 0; i < todos.length; i++) {
        const li = document.createElement("li");
        li.innerHTML = "<span class='task-text'>" + todos[i] + "</span><button class='delete-btn' id='" + i + "'>Delete</button>";
        todoList.appendChild(li);
    }
}

addBtn.addEventListener("click", function() {
    const text = todoInput.value.trim();
    if (text === "") return;
    
    todos.push(text);
    localStorage.setItem("todos", JSON.stringify(todos));
    todoInput.value = "";
    renderTodos();
});

todoInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addBtn.click();
});

todoList.addEventListener("click", function(e) {
    if (e.target.className === "delete-btn") {
        todos.splice(Number(e.target.id), 1);
        localStorage.setItem("todos", JSON.stringify(todos));
        renderTodos();
    }
});

renderTodos();