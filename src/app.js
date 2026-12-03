import { createTodo } from "./todo.js";
import { project } from "./project.js";
import { saveProjects } from "./storage.js";

export function app(projects = []) {
  let activeProject;

  function addProject(projectName) {
    const newProject = project(projectName);
    projects.push(newProject);
    saveProjects(projects);
  }

  function removeProject(projectId) {
    if (projects[0] && projects[0].getId() === projectId) return;
    projects = projects.filter((proj) => proj.getId() !== projectId);
    if (activeProject.getId() === projectId) activeProject = projects[0];
    saveProjects(projects);
  }

  const getProjects = () => [...projects];

  function setActiveProj(projectId) {
    const findProj = projects.find((item) => item.getId() === projectId);
    if (findProj) activeProject = findProj;
    return findProj;
  }

  const getActiveProj = () => activeProject;

  function addProjectTodo(title, description, date, priority) {
    activeProject.addTodo(createTodo(title, description, date, priority));
    saveProjects(projects);
  }

  function removeProjectTodo(todoId) {
    activeProject.removeTodo(todoId);
    saveProjects(projects);
  }

  function toggleProjectTodo(todoId) {
    const todo = activeProject.getTodoById(todoId);
    if (todo) {
      todo.giveToggle();
      saveProjects(projects);
    }
  }

  function updateProjectTodo(todoId, newTitle, newDescription, newDate, newPriority) {
    const todo = activeProject.getTodoById(todoId);
    if (todo) {
      todo.updateTodo(newTitle, newDescription, newDate, newPriority);
      saveProjects(projects);
    }
  }

  if (projects.length === 0) {
    projects.push(project("Inbox"));
    saveProjects(projects);
  }
  activeProject = projects[0];

  return {
    addProject,
    removeProject,
    getProjects,
    setActiveProj,
    getActiveProj,
    addProjectTodo,
    removeProjectTodo,
    toggleProjectTodo,
    updateProjectTodo,
  };
}