import './styles.css';
import { loadProjects, saveProjects } from './modules/storage';
import { renderApp, bindUI } from './modules/dom';
import { Project } from './modules/project';

// App setup

const projects = loadProjects() || [new Project('Default')]; // create default project when app first loads, loads projects or creates default project
renderApp(projects); // displays the ui
bindUI({ projects, saveProjects }); // attach click and form handlers

// TODO: save projects whenever state changes
// TODO: wire a beforeunload event if you want autosave on refresh
