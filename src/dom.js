export function dom(myApp) {
  function renderProjects() {
    const sideBar = document.querySelector(".sideBar");
    const projectList = document.querySelector(".projectList");
    projectList.innerHTML = "";
    let projects = myApp.getProjects();
    projects.forEach((project) => {
      const list = document.createElement("li");
      projectList.appendChild(list);
      list.textContent = project.getName();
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

  renderProjects();
  renderTodos();
  renderAddProject();
}
