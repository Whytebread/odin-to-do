import './styles.css';
import { loadProjects, saveProjects } from './modules/storage';
import { renderApp, bindUI } from './modules/dom';
import { Project } from './modules/project';

// App setup
// TODO: create a default project when the app first loads
// TODO: call loadProjects() and restore saved data if available
// TODO: call renderApp() to display the UI
// TODO: call bindUI() to attach click and form handlers

const projects = loadProjects() || [new Project('Default')];
renderApp(projects);
bindUI({ projects, saveProjects });

// TODO: save projects whenever state changes
// TODO: wire a beforeunload event if you want autosave on refresh
