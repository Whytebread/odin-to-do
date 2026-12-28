// Module: dom
// This module is only responsible for rendering and UI interactions.
// Keep event listeners here, not in the project or todo logic.

const appContainer = document.querySelector("#app");

export function renderApp(projects) {
  let container = appContainer
  container.textContent = ""
  // render header
  const header = document.createElement('h1');
  header.textContent = "Project List";
  document.body.appendChild(header);
  // Render Project List
const listContainer = document.getElementById('projects');
const projects = [];
  // TODO: render the header and project list
  // TODO: render each project's todo titles and due dates
  // TODO: show a placeholder for empty projects
}

export function bindUI(context) {
  // context: { projects, saveProjects }
  // TODO: handle project creation
  // TODO: handle todo creation
  // TODO: handle edit/delete actions
  // TODO: update the page after state changes
}
