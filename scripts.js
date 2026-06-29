// Seletores
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");

const editForm = document.querySelector("#edit-form");
const editInput = document.querySelector("#edit-input");
const cancelEditBtn = document.querySelector("#cancel-edit-btn");

const searchInput = document.querySelector("#search-input");
const eraseBtn = document.querySelector("#erase-button");
const filterSelect = document.querySelector("#filter-select");

let oldInputValue;

// Criar tarefa
function saveTodo(text) {
  const todo = document.createElement("div");
  todo.classList.add("todo");

  const todoTitle = document.createElement("h3");
  todoTitle.innerText = text;
  todo.appendChild(todoTitle);

  const doneBtn = document.createElement("button");
  doneBtn.classList.add("finish-todo");
  doneBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
  todo.appendChild(doneBtn);

  const editBtn = document.createElement("button");
  editBtn.classList.add("edit-todo");
  editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
  todo.appendChild(editBtn);

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("remove-todo");
  deleteBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  todo.appendChild(deleteBtn);

  todoList.appendChild(todo);

  todoInput.value = "";
  todoInput.focus();
}

// ✅ Alterna modo edição
function toggleForms() {
  editForm.classList.toggle("hide");
  todoForm.classList.toggle("hide");
  todoList.classList.toggle("hide");
}

// ✅ Atualizar tarefa
function updateTodo(text) {
  const todos = document.querySelectorAll(".todo");

  todos.forEach((todo) => {
    let todoTitle = todo.querySelector("h3");

    if (todoTitle.innerText === oldInputValue) {
      todoTitle.innerText = text;
    }
  });
}

// ✅ Buscar tarefa
function getSearchTodos(value) {
  const todos = document.querySelectorAll(".todo");

  todos.forEach((todo) => {
    const title = todo.querySelector("h3").innerText.toLowerCase();

    if (!title.includes(value)) {
      todo.style.display = "none";
    } else {
      todo.style.display = "flex";
    }
  });
}

// ✅ Filtrar tarefas
function filterTodos(filterValue) {
  const todos = document.querySelectorAll(".todo");

  todos.forEach((todo) => {
    switch (filterValue) {
      case "all":
        todo.style.display = "flex";
        break;

      case "done":
        todo.style.display = todo.classList.contains("done")
          ? "flex"
          : "none";
        break;

      case "todo":
        todo.style.display = !todo.classList.contains("done")
          ? "flex"
          : "none";
        break;
    }
  });
}

//// EVENTOS ////

// Adicionar
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputValue = todoInput.value.trim();

  if (inputValue) {
    saveTodo(inputValue);
  }
});

// Clique geral (delegação)
document.addEventListener("click", (e) => {
  const target = e.target;
  const parentEl = target.closest(".todo");

  if (!parentEl) return;

  let todoTitle;

  if (parentEl.querySelector("h3")) {
    todoTitle = parentEl.querySelector("h3").innerText;
  }

  // ✅ Finalizar
  if (target.classList.contains("finish-todo") || target.parentElement.classList.contains("finish-todo")) {
    parentEl.classList.toggle("done");
  }

  // ✅ Editar
  if (target.classList.contains("edit-todo") || target.parentElement.classList.contains("edit-todo")) {
    toggleForms();

    editInput.value = todoTitle;
    oldInputValue = todoTitle;
  }

  // ✅ Remover
  if (target.classList.contains("remove-todo") || target.parentElement.classList.contains("remove-todo")) {
    parentEl.remove();
  }
});

// Atualizar edição
editForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const editValue = editInput.value;

  updateTodo(editValue);

  toggleForms();
});

// Cancelar edição
cancelEditBtn.addEventListener("click", (e) => {
  e.preventDefault();
  toggleForms();
});

// Buscar
searchInput.addEventListener("keyup", (e) => {
  const value = e.target.value.toLowerCase();

  getSearchTodos(value);
});

// Limpar busca
eraseBtn.addEventListener("click", (e) => {
  e.preventDefault();

  searchInput.value = "";
  searchInput.dispatchEvent(new Event("keyup"));
});

// Filtro
filterSelect.addEventListener("change", (e) => {
  const value = e.target.value;

  filterTodos(value);
});
``
