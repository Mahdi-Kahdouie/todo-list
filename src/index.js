import { app } from "./app.js";
import { dom } from "./dom.js";

let myApp = app();

// dom(myApp);




















// let myApp = app();

console.log("1. Default Project:", myApp.getActiveProj().getName()); // خروجی: "Inbox"

// ۲. افزودن کار به پروژه پیش‌فرض
// myApp.addProjectTodo("Task 1", "Desc 1", "2026-11-25", "High");
// console.log("2. Inbox Todos Count:", myApp.getActiveProj().getTodos().length); // خروجی: 1
// console.log("2. First Todo Title:", myApp.getActiveProj().getTodos()[0].getTitle()); // خروجی: "Task 1"

// // ۳. ساخت پروژه جدید و فعال‌سازی آن
// myApp.addProject("Work");
// const workProjId = myApp.getProjects()[1].getId();
// myApp.setActiveProj(workProjId);
// console.log("3. Total Projects:", myApp.getProjects().length); // خروجی: 2
// console.log("3. Active Project:", myApp.getActiveProj().getName()); // خروجی: "Work"
// console.log("3. Work Todos Count:", myApp.getActiveProj().getTodos().length); // خروجی: 0

// // ۴. افزودن و حذف کار در پروژه جدید
// myApp.addProjectTodo("Work Task", "Desc 2", "2026-11-26", "Medium");
// const workTodoId = myApp.getActiveProj().getTodos()[0].getId();
// myApp.removeProjectTodo(workTodoId);
// console.log("4. Work Todos After Remove:", myApp.getActiveProj().getTodos().length); // خروجی: 0

// // ۵. تست محافظت از Inbox و بازگشت خودکار هنگام حذف پروژه فعال
// const inboxId = myApp.getProjects()[0].getId();
// myApp.removeProject(inboxId);
// console.log("5. Projects After Trying to Delete Inbox:", myApp.getProjects().length); // خروجی: 2

// myApp.removeProject(workProjId);
// console.log("5. Active Project After Deleting Work:", myApp.getActiveProj().getName()); // خروجی: "Inbox"
dom(myApp);