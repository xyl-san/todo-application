import { db } from "@/db/db";
import { todos } from "@/db/schema";
import { Todo } from "@/lib/domain/todo";
import { desc, eq } from "drizzle-orm";
import { todo } from "node:test";

export class TodoService {
  async getAllTodos(): Promise<Todo[]>{
    const rawTodos = await db.select().from(todos).orderBy(desc(todos.createdAt));
    return rawTodos.map(raw => new Todo(raw));
  }

  async createTodo(content: string): Promise<Todo> {
    const [rawTodo] = await db.insert(todos).values({ content }).returning();
    return new Todo(rawTodo);
  }

  async toggleComplete(id: string, completed: boolean): Promise<Todo> {
    const [rawTodo] = await db.update(todos).set({ completed, updatedAt: new Date() }).where(eq(todos.id, id)).returning();
    return new Todo(rawTodo);
  }

  async deleteTodo(id: string): Promise<void> {
    await db.delete(todos).where(eq(todos.id, id));
  }
}