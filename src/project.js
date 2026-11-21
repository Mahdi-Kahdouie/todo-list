export function project(name, todos = [], id = crypto.randomUUID()) {
  const getName = () => name;
  const getId = () => id;
  function addTodo(todo) {
    todos.push(todo);
  }
  const getTodos = () => [...todos];
  function removeTodo(todoId) {
    todos = todos.filter(removeItem);

    function removeItem(item) {
      return item.getId() !== todoId;
    }
  }

  function getTodoById(todoId) {
    return todos.find(findItem);

    function findItem(item) {
      return item.getId() === todoId;
    }
  }
  return {
    getName,
    addTodo,
    getId,
    getTodos,
    removeTodo,
    getTodoById,
  };
}
