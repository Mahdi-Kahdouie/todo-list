import { createTodo } from "./todo.js";
import { project } from "./project.js";
createTodo();
project();


// // const mytodo=createTodo("Work", "DO This", "2222/22/22", "High", false)
// // console.log(mytodo.getTitle());
// // console.log(mytodo.getDescription());
// // console.log(mytodo.getDate());
// // console.log(mytodo.getPriority());
// // console.log(mytodo.getId());




// const project1=project("Work")

// console.log(project1.getName());

// const mytodo=createTodo("Work", "DO This", "2222/22/22", "High", false,"1")
// console.log(mytodo.getId());

// project1.addTodo(mytodo)

// console.log(project1.getTodos())

// project1.removeTodo("1")
// console.log(project1.getTodos())




// // export function createTodo(
// //   title,
// //   description,
// //   date,
// //   priority,
// //   isComplete = false,
// //   id = crypto.randomUUID(),
// // ) {




// //   return {
// //     getTitle,
// //     getDescription,
// //     getDate,
// //     getPriority,
// //     giveToggle,
// //     getIsComplete,
// //     updateTodo,
// //     getId,
// //   };