export function dom(myApp) {
  function renderProjects() {
    const sideBar = document.querySelector(".sideBar");
    const projectList = document.querySelector(".projectList");
    projectList.innerHTML = "";
    let projects = myApp.getProjects();
    projects.forEach((project, index) => {
      const list = document.createElement("li");
      projectList.appendChild(list);
      list.addEventListener("click", () => {
        myApp.setActiveProj(project.getId());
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
    const main = document.querySelector(".main");
    const projectTitle = document.querySelector(".projectTitle");
    projectTitle.innerHTML = "";
    projectTitle.textContent = myApp.getActiveProj().getName();
    const todoList = document.querySelector(".todoList");
    todoList.innerHTML = "";
    let todos = myApp.getActiveProj().getTodos();
    todos.forEach((todo) => {
      const todoContainer = document.createElement("div");
      todoList.appendChild(todoContainer);
      todoContainer.textContent = todo.getTitle();
      todoContainer.dataset.id = todo.getId();
      const todoDescription = document.createElement("p");
      todoContainer.appendChild(todoDescription);
      todoDescription.textContent = todo.getDescription();
      const todoDate = document.createElement("p");
      todoContainer.appendChild(todoDate);
      todoDate.textContent = todo.getDate();
      const todoPriority = document.createElement("p");
      todoContainer.appendChild(todoPriority);
      todoPriority.textContent = todo.getPriority();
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
    const todoDialog = document.querySelector(".todoDialog");
    const cancelTodoBtn = document.querySelector(".cancelTodoBtn");
    const todoForm = document.querySelector(".todoForm");

    addTodoBtn.addEventListener("click", () => {
      todoDialog.showModal();
    });

    cancelTodoBtn.addEventListener("click", () => {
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
      myApp.addProjectTodo(formTitle, formDescription, formDate, formPriority);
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
