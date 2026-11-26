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

  renderProjects();
}
