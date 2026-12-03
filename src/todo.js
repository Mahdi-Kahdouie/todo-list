export function createTodo(
  title,
  description,
  date,
  priority,
  isComplete = false,
  id = crypto.randomUUID(),
) {
  const getTitle = () => title;
  const getDescription = () => description;
  const getDate = () => date;
  const getPriority = () => priority;

  function giveToggle() {
    isComplete = !isComplete;
  }

  const getIsComplete = () => isComplete;

  function updateTodo(newTitle, newDescription, newDate, newPriority) {
    title = newTitle;
    description = newDescription;
    date = newDate;
    priority = newPriority;
  }

  const getId = () => id;

  const toJSON = () => ({
    title,
    description,
    date,
    priority,
    isComplete,
    id,
  });

  return {
    getTitle,
    getDescription,
    getDate,
    getPriority,
    giveToggle,
    getIsComplete,
    updateTodo,
    getId,
    toJSON,
  };
}