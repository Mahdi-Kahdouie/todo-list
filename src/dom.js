import { format, parseISO, isToday, isTomorrow, isPast } from "date-fns";

function formatTodoDate(dateString) {
  if (!dateString) return "";

  const parsedDate = parseISO(dateString);

  if (isToday(parsedDate)) {
    return "Today";
  }

  if (isTomorrow(parsedDate)) {
    return "Tomorrow";
  }

  return format(parsedDate, "MMM d, yyyy");
}

export function dom(myApp) {
  let editingTodo = null;
  const todoDialog = document.querySelector(".todoDialog");
  const todoForm = document.querySelector(".todoForm");
  const submitBtn = todoForm.querySelector('button[type="submit"]');

  function renderProjects() {
    const projectList = document.querySelector(".projectList");
    projectList.innerHTML = "";
    let projects = myApp.getProjects();

    projects.forEach((project, index) => {
      const list = document.createElement("li");
      projectList.appendChild(list);

      if (project.getId() === myApp.getActiveProj().getId()) {
        list.classList.add("active");
      }

      list.addEventListener("click", () => {
        myApp.setActiveProj(project.getId());
        renderProjects();
        renderTodos();
      });

      const projName = document.createElement("div");
      list.appendChild(projName);

      if (index !== 0) {
        const deleteProj = document.createElement("button");
        list.appendChild(deleteProj);
        deleteProj.innerText = "Delete";
        deleteProj.addEventListener("click", (e) => {
          e.stopPropagation();
          myApp.removeProject(project.getId());
          renderProjects();
          renderTodos();
        });
      }

      projName.textContent = project.getName();
      list.dataset.id = project.getId();
    });
  }

  function renderTodos() {
    const projectTitle = document.querySelector(".projectTitle");
    projectTitle.textContent = myApp.getActiveProj().getName();

    const todoList = document.querySelector(".todoList");
    todoList.innerHTML = "";
    let todos = myApp.getActiveProj().getTodos();

    todos.forEach((todo) => {
      const todoContainer = document.createElement("div");
      todoContainer.classList.add("todoCard", todo.getPriority());
      if (todo.getIsComplete()) {
        todoContainer.classList.add("completed");
      }
      todoContainer.dataset.id = todo.getId();
      todoList.appendChild(todoContainer);

      const checkBox = document.createElement("input");
      checkBox.type = "checkbox";
      checkBox.classList.add("todoCheckbox");
      checkBox.checked = todo.getIsComplete();
      todoContainer.appendChild(checkBox);

      checkBox.addEventListener("change", () => {
        myApp.toggleProjectTodo(todo.getId());
        renderTodos();
      });

      checkBox.addEventListener("click", (e) => {
        e.stopPropagation();
      });

      const todoInfo = document.createElement("div");
      todoInfo.classList.add("todoInfo");
      todoContainer.appendChild(todoInfo);

      const todoTitle = document.createElement("p");
      todoTitle.classList.add("todoTitle");
      todoTitle.textContent = todo.getTitle();
      todoInfo.appendChild(todoTitle);

      const todoDescription = document.createElement("p");
      todoDescription.classList.add("todoDescription");
      todoDescription.textContent = todo.getDescription();
      todoInfo.appendChild(todoDescription);

      const todoDate = document.createElement("p");
      todoDate.classList.add("todoDate");
      todoDate.textContent = formatTodoDate(todo.getDate());
      todoInfo.appendChild(todoDate);

      const deleteTodo = document.createElement("button");
      deleteTodo.classList.add("deleteTodoBtn");
      deleteTodo.innerText = "Delete";
      todoContainer.appendChild(deleteTodo);

      deleteTodo.addEventListener("click", (e) => {
        e.stopPropagation();
        myApp.removeProjectTodo(todo.getId());
        renderTodos();
      });

      todoContainer.addEventListener("click", () => {
        editingTodo = todo;
        todoForm.elements.title.value = todo.getTitle();
        todoForm.elements.description.value = todo.getDescription();
        todoForm.elements.todoDate.value = todo.getDate();
        todoForm.elements.priority.value = todo.getPriority();
        submitBtn.textContent = "Save";
        todoDialog.showModal();
      });
    });
  }

  function renderAddProject() {
    const addProjectBtn = document.querySelector(".addProjectBtn");
    const projectDialog = document.querySelector(".projectDialog");
    const cancelProjectBtn = document.querySelector(".cancelProjectBtn");
    const projectForm = document.querySelector(".projectForm");
    const projectName = document.querySelector("#name");

    addProjectBtn.addEventListener("click", () => {
      projectDialog.showModal();
    });

    cancelProjectBtn.addEventListener("click", () => {
      projectForm.reset();
      projectDialog.close();
    });

    projectForm.addEventListener("submit", (e) => {
      e.preventDefault();
      myApp.addProject(projectName.value);
      renderProjects();
      projectForm.reset();
      projectDialog.close();
    });
  }

  function renderAddTodo() {
    const addTodoBtn = document.querySelector(".addTodoBtn");
    const cancelTodoBtn = document.querySelector(".cancelTodoBtn");

    addTodoBtn.addEventListener("click", () => {
      editingTodo = null;
      submitBtn.textContent = "Create";
      todoForm.reset();
      todoDialog.showModal();
    });

    cancelTodoBtn.addEventListener("click", () => {
      editingTodo = null;
      todoForm.reset();
      todoDialog.close();
    });

    todoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(todoForm);
      const formTitle = data.get("title");
      const formDescription = data.get("description");
      const formDate = data.get("todoDate");
      const formPriority = data.get("priority");

      if (editingTodo) {
        myApp.updateProjectTodo(
          editingTodo.getId(),
          formTitle,
          formDescription,
          formDate,
          formPriority,
        );
        editingTodo = null;
      } else {
        myApp.addProjectTodo(
          formTitle,
          formDescription,
          formDate,
          formPriority,
        );
      }

      todoForm.reset();
      todoDialog.close();
      renderTodos();
    });
  }

  renderProjects();
  renderTodos();
  renderAddProject();
  renderAddTodo();
}
