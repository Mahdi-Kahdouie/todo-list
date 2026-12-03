import { project } from "./project.js";
import { createTodo } from "./todo.js";

const STORAGE_KEY = "todoProjects";

export function saveProjects(projects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (error) {
    console.error("Failed to save projects to localStorage:", error);
  }
}

export function loadProjects() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) return [];

    const parsedProjects = JSON.parse(rawData);

    return parsedProjects.map((rawProj) => {
      const hydratedTodos = (rawProj.todos || []).map((rawTodo) =>
        createTodo(
          rawTodo.title,
          rawTodo.description,
          rawTodo.date,
          rawTodo.priority,
          rawTodo.isComplete,
          rawTodo.id
        )
      );

      return project(rawProj.name, hydratedTodos, rawProj.id);
    });
  } catch (error) {
    console.error("Failed to load projects from localStorage:", error);
    return [];
  }
}