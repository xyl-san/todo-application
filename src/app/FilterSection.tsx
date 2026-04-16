"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function FilterSection({ currentFilter, activeCount }: { currentFilter: string, activeCount: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = (newFilter: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (newFilter === "all") {
      params.delete("filter");
    } else {
      params.set("filter", newFilter);
    }
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-base-300 text-sm text-base-content/70">
      <div>{activeCount} tasks left</div>

      <div className="flex gap-1">
        <button onClick={() => updateFilter("all")} className={`btn btn-ghost btn-sm ${currentFilter === 'all' ? 'btn-active' : ''}`}>All</button>
        <button onClick={() => updateFilter("active")} className={`btn btn-ghost btn-sm ${currentFilter === 'active' ? 'btn-active' : ''}`}>Active</button>
        <button onClick={() => updateFilter("completed")} className={`btn btn-ghost btn-sm ${currentFilter === 'completed' ? 'btn-active' : ''}`}>Completed</button>
      </div>

      {/* <button
                onClick={() => setTodos(todos.filter(t => !t.completed))}
                className="btn btn-ghost btn-sm text-error hover:bg-error/10"
              >
                Clear completed
              </button> */}
    </div>
  );
}