"use server";

import { createTodo } from "@/actions/TodoActions";
import Form from "next/form";

export default async function CreateTodoForm() {
  const handleCreate = async (formData: FormData) => {
    "use server";

    const content = formData.get("content") as string;
    if (content.trim() === "") return;

    await createTodo(content);
  }


  return (
    <Form action={handleCreate}>
      <div className="card bg-base-100 shadow-xl mb-8">
        <div className="card-body">
          <div className="flex gap-3">
            <input
              className="input input-bordered input-primary flex-1 focus:outline-none"
              name="content"
            />
            <button type="submit" className="btn btn-primary">
              Add
            </button>
          </div>
        </div>
      </div>
    </Form>
  );
}
