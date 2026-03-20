// JavaScript logic for the todo application
document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");
  const addButton = document.getElementById("add-todo"); // ✅ fixed

  addButton.addEventListener("click", addTodo);
  todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  });

  function addTodo() {
    const todoText = todoInput.value.trim();
    if (todoText === "") return;

    const todoItem = document.createElement("li");
    todoItem.textContent = todoText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      todoList.removeChild(todoItem);
    });

    todoItem.appendChild(deleteButton);
    todoList.appendChild(todoItem);
    todoInput.value = "";
  }
});
