import "./style.css";
import { app } from "./app.js";
import { dom } from "./dom.js";
import { loadProjects } from "./storage.js";

const savedProjects = loadProjects();
const myApp = app(savedProjects);
dom(myApp);
