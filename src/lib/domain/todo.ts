export class Todo {
  id: string;
  content: string;
  completed: boolean;
  createdAt: Date;

  constructor(raw: {
    id: string;
    content: string;
    completed: boolean;
    createdAt: Date;
  }){
    this.id = raw.id;
    this.content = raw.content;
    this.completed = raw.completed;
    this.createdAt = raw.createdAt;
  }

  markCompleted(){
    this.completed = true;
  }

  markIncomplete(){
    this.completed = false;
  }

  toPlainObject(){
    return {
      id: this.id,
      content: this.content,
      completed: this.completed,
      createdAt: this.createdAt.toISOString(),
    }
  }
}