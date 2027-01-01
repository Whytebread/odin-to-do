// Module: dom
// This module is only responsible for rendering and UI interactions.
// Keep event listeners here, not in the project or todo logic.

//consts
const appContainer = document.querySelector("#app");
const editToDoBtn = document.querySelector("#editToDoButton");
const saveBtn = document.querySelector("#saveButton");
const deleteBtn = document.querySelector("#deleteButton");

//event listeners
editToDoBtn.addEventListener("click",)
saveBtn.addEventListener("click",)
deleteBtn.addEventListener("click",)

export function renderApp(projects) {
  let container = appContainer
  container.textContent = ""
  // render header
  const header = document.createElement('h1');
  header.textContent = "Project List";
  // Render Project List
  const listContainer = document.createElement('div');
  listContainer.id = 'projects';
  container.appendChild(listContainer);
  container.appendChild(header);
  // TODO: render each project's todo titles and due dates
  projects.forEach(project => {
    const title = document.createElement("h3");
    const dueDate = document.createElement("p");
    title.textContent = project.title;
    dueDate.textContent = project.dueDate;
    container.appendChild(title);
    container.appendChild(dueDate);
  });

  // TODO: show a placeholder for empty projects
  if (listContainer === "") {
    const title = document.createElement("h3");
    const dueDate = document.createElement("p");
    title.textContent = "Example Title";
    dueDate.textContent = "Example Date"
    container.appendChild(title);
    container.appendChild(dueDate);
  }
}

export function bindUI() {
  // context: { projects, saveProjects }
  // TODO: handle project creation
  // TODO: handle todo creation
  // TODO: handle edit/delete actions
  // TODO: update the page after state changes
}
