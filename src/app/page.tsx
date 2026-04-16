import CreateTodoForm from '@/app/CreateTodoForm';
import FilterSection from '@/app/FilterSection';
import ThemeSwitcher from '@/app/ThemeSwitcher';
import TodoRow from '@/app/TodoRow';
import { TodoService } from '@/lib/services/TodoService';

type Filter = "all" | "active" | "completed";

export default async function TodoApp({
  searchParams,
}: {
  searchParams: { filter?: string }
}) {
  const todoService = new TodoService();
  const allTodos = await todoService.getAllTodos();
  const currentFilter: Filter = (searchParams.filter as Filter) || "all";

  const filteredTodos = allTodos.filter(todo => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true; // for "all"
  })

  const activeCount = allTodos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-base-200 py-12 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-primary mb-2">Todo Master</h1>
          <p className="text-base-content/70">Stay organized • Built with Tailwind + daisyUI</p>
        </div>

        {/* Add new todo card */}
        <CreateTodoForm />

        {/* Todo List */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body p-0">
            {allTodos.length === 0 ? (
              <div className="py-12 text-center text-base-content/60">
                No tasks here yet ✨
              </div>
            ) : (
              <ul className="divide-y divide-base-300">
                {allTodos.map((todo) => (
                  <li key={todo.id} className="flex items-center gap-4 px-6 py-4 hover:bg-base-200 transition-colors group">
                    <TodoRow todo={todo.toPlainObject()} />
                  </li>
                ))}
              </ul>
            )}

            {/* Footer stats & filters */}
            <FilterSection currentFilter={currentFilter} activeCount={activeCount} />
          </div>
        </div>

        {/* Theme switcher (bonus) */}
        <div className="flex justify-center mt-8 gap-3">
          <ThemeSwitcher />
        </div>
      </div>
    </div>
  );
}