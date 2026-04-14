'use client';

import { useState } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn Docker with WSL2", completed: true },
    { id: 2, text: "Build a nice Todo UI with Tailwind", completed: false },
    { id: 3, text: "Deploy the app", completed: false },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-primary mb-2">todos</h1>
          <p className="text-base-content/70">Stay organized • Built with Tailwind + daisyUI</p>
        </div>

        {/* Add new todo card */}
        <div className="card bg-base-100 shadow-xl mb-8">
          <div className="card-body">
            <div className="flex gap-3">
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTodo()}
                placeholder="What needs to be done?"
                className="input input-bordered input-primary flex-1 focus:outline-none"
              />
              <button onClick={addTodo} className="btn btn-primary">
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Todo List */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body p-0">
            {filteredTodos.length === 0 ? (
              <div className="py-12 text-center text-base-content/60">
                No tasks here yet ✨
              </div>
            ) : (
              <ul className="divide-y divide-base-300">
                {filteredTodos.map((todo) => (
                  <li key={todo.id} className="flex items-center gap-4 px-6 py-4 hover:bg-base-200 transition-colors group">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="checkbox checkbox-primary"
                    />
                    <span className={`flex-1 text-lg ${todo.completed ? 'line-through text-base-content/50' : ''}`}>
                      {todo.text}
                    </span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="btn btn-ghost btn-sm opacity-0 group-hover:opacity-100 text-error hover:bg-error/10"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {/* Footer stats & filters */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-base-300 text-sm text-base-content/70">
              <div>{activeCount} tasks left</div>
              
              <div className="flex gap-1">
                <button onClick={() => setFilter("all")} className={`btn btn-ghost btn-sm ${filter === 'all' ? 'btn-active' : ''}`}>All</button>
                <button onClick={() => setFilter("active")} className={`btn btn-ghost btn-sm ${filter === 'active' ? 'btn-active' : ''}`}>Active</button>
                <button onClick={() => setFilter("completed")} className={`btn btn-ghost btn-sm ${filter === 'completed' ? 'btn-active' : ''}`}>Completed</button>
              </div>

              <button
                onClick={() => setTodos(todos.filter(t => !t.completed))}
                className="btn btn-ghost btn-sm text-error hover:bg-error/10"
              >
                Clear completed
              </button>
            </div>
          </div>
        </div>

        {/* Theme switcher (bonus) */}
        <div className="flex justify-center mt-8 gap-3">
          <button onClick={() => document.documentElement.setAttribute('data-theme', 'light')} className="btn btn-sm">☀️ Light</button>
          <button onClick={() => document.documentElement.setAttribute('data-theme', 'dark')} className="btn btn-sm">🌙 Dark</button>
          <button onClick={() => document.documentElement.setAttribute('data-theme', 'cupcake')} className="btn btn-sm">🧁 Cupcake</button>
        </div>
      </div>
    </div>
  );
}