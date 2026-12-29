// Module: project
// This class groups todos into a project.
// Add methods for creating, deleting, and updating todo items here.

export class Project {
  constructor(name = 'Untitled') {
    this.id = Date.now().toString();
    this.name = name;
    this.todos = [];
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  removeTo0do(todo) {
    this.todos.splice(todo);
  }

  getTodoById(id) {
    return this.todos.find(todo => todo.id === id);
  }

  updateTodo() {

  }
}
