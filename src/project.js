export function project(name, todos = [], id = crypto.randomUUID()) {
  const getName = () => name;
  const getId = () => id;

  function addTodo(todo) {
    todos.push(todo);
  }

  const getTodos = () => [...todos];

  function removeTodo(todoId) {
    todos = todos.filter((item) => item.getId() !== todoId);
  }

  function getTodoById(todoId) {
    return todos.find((item) => item.getId() === todoId);
  }

  const toJSON = () => ({
    name,
    todos,
    id,
  });

  return {
    getName,
    addTodo,
    getId,
    getTodos,
    removeTodo,
    getTodoById,
    toJSON,
  };
}