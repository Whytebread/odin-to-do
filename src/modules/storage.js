// Module: storage
// Use localStorage to save and reload your project data.
// The app should keep this logic separate from the UI logic.

const STORAGE_KEY = 'odin_todo_projects_v1';

export function saveProjects(projects) {
  // TODO: convert each project and todo to plain JS objects
  // TODO: store them in localStorage with JSON.stringify
  // TODO: handle missing localStorage safely
}

export function loadProjects() {
  // TODO: read the saved data from localStorage
  // TODO: return null if no data exists
  // TODO: parse the JSON and restore project/todo structure
  // TODO: rehydrate objects if needed
}
