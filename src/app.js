import { createTodo } from "./todo.js";
import { project } from "./project.js";

export function app(projects = []) {
  let activeProject;

  function addProject(projectName) {
    const newProject = project(projectName);
    projects.push(newProject);
  }

  function removeProject(projectId) {
    if (projects[0] && projects[0].getId() === projectId) return;
    projects = projects.filter((proj) => proj.getId() !== projectId);
    if (activeProject.getId() === projectId) activeProject = projects[0];
  }

  const getProjects = () => [...projects];

  function setActiveProj(projectId) {
    const findProj = projects.find(findItem);
    if (findProj) activeProject = findProj;

    return findProj;

    function findItem(item) {
      return item.getId() === projectId;
    }
  }

  const getActiveProj = () => activeProject;

  const addProjectTodo = (title, description, date, priority) =>
    activeProject.addTodo(createTodo(title, description, date, priority));

  const removeProjectTodo = (todoId) => activeProject.removeTodo(todoId);

  if (projects.length === 0) projects.push(project("Inbox"));
  activeProject = projects[0];
  return {
    addProject,
    removeProject,
    getProjects,
    setActiveProj,
    getActiveProj,
    addProjectTodo,
    removeProjectTodo,
  };
}
