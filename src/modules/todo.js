// Module: todo
// This class represents one todo item.
// Add the actual logic for editing, toggling complete, and serializing to JSON here.

export class Todo {
  constructor({
    id = null,
    title = '',
    description = '',
    dueDate = null,
    priority = 'low',
    notes = [],
    completed = false,
  } = {}) {
    this.id = id || Date.now().toString();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority; // 'low' | 'medium' | 'high'
    this.notes = notes;
    this.completed = completed;
  }

  toggleComplete() {
    if (this.completed === false) {
      this.completed === true;
    }
  };

  updateTodo() {
    
  }
  
  // TODO: toJSON()
}
