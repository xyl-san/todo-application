"use server";

import { TodoService } from "@/lib/services/TodoService";
import { revalidatePath } from "next/cache";

export async function toggleTodo(id: string, completed: boolean) {
  const service = new TodoService();
  await service.toggleComplete(id, completed);
  revalidatePath('/');
}

export async function deleteTodo(id: string) {
  const service = new TodoService();
  await service.deleteTodo(id);
  revalidatePath('/');
}

export async function createTodo(content: string) {
  const service = new TodoService();
  await service.createTodo(content);
  revalidatePath('/');
}