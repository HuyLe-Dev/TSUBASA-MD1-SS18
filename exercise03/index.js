(function () {
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");

  // Load todos; migrate string array -> object array if necessary
  const raw = JSON.parse(localStorage.getItem("todos")) || [];
  let todos = raw.map((t) => {
    if (typeof t === "string") return { text: t, selected: false };
    // if already object, ensure fields exist
    return { text: t.text || "", selected: !!t.selected };
  });

  function save() {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  // Render all todos
  function renderTodos() {
    list.innerHTML = "";
    todos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.classList.add("todo-item");
      if (todo.selected) {
        li.classList.add("selected");
      }

      const span = document.createElement("span");
      span.textContent = todo.text;
      li.appendChild(span);

      const actions = document.createElement("div");
      actions.classList.add("actions");

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = (e) => {
        e.stopPropagation();
        editTodo(index);
      };
      actions.appendChild(editBtn);

      // Delete button
      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.onclick = (e) => {
        e.stopPropagation();
        deleteTodo(index);
      };
      actions.appendChild(delBtn);

      li.appendChild(actions);

      // Toggle selected state on click (ignore clicks on action buttons)
      li.addEventListener("click", () => {
        todo.selected = !todo.selected;
        li.classList.toggle("selected", todo.selected);
        save();
      });

      list.appendChild(li);
    });
    save();
  }

  // Create
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
      todos.push({ text, selected: false });
      input.value = "";
      renderTodos();
    }
  });

  // Update
  function editTodo(index) {
    const newTask = prompt("Edit task:", todos[index].text);
    if (newTask !== null) {
      const trimmed = newTask.trim();
      if (trimmed) {
        todos[index].text = trimmed;
        renderTodos();
      }
    }
  }

  // Delete
  function deleteTodo(index) {
    if (confirm("Delete this task?")) {
      todos.splice(index, 1);
      renderTodos();
    }
  }

  // Initial render
  renderTodos();
})();
