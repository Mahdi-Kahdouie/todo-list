export function project(name, todos = [], id = crypto.randomUUID()) {
  const getName = () => name;
  const getId = () => id;
  function addTodo(todo) {
    todos.push(todo);
  }

  return {
    getName,
    addTodo,
    getId,
  };
}
