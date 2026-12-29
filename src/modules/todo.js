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
      this.completed = true;
    }
  };

  updateTodo({title, description, dueDate, priority, notes}) {
    if (title !== undefined) this.title = title;
    if (description !== undefined) this.description = description;
    if (dueDate !== undefined) this.dueDate = dueDate;
    if (priority !== undefined) this.priority = priority;
    if (notes !== undefined) this.notes = notes;
  }
  
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      dueDate: this.dueDate,
      priority: this.priority,
      notes: this.notes,
      completed: this.completed,
    };
  }
}
