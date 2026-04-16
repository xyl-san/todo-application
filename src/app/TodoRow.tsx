"use client";

import { deleteTodo, toggleTodo } from "@/actions/TodoActions";

export default function TodoRow({ todo }: { todo: { id: string; content: string; completed: boolean } }) {
  const handleToggle = async () => {
    await toggleTodo(todo.id, !todo.completed);
  };

  const handleDelete = async () => {
    await deleteTodo(todo.id);
  }

  return (
    <>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="checkbox checkbox-primary"
      />
      <span className={`flex-1 text-lg ${todo.completed ? 'line-through text-base-content/50' : ''}`}>
        {todo.content}
      </span>
      <button
        onClick={handleDelete}
        className="btn btn-ghost btn-sm opacity-0 group-hover:opacity-100 text-error hover:bg-error/10"
      >
        ✕
      </button>

    </>

  );
}