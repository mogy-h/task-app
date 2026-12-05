// app/tasks/page.tsx
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog";
import { TaskTable } from "./task-table";

type Task = {
  id: string;
  title: string;
  status: string;
};

type TasksResponse = {
  tasks: Task[];
  pagination: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
};

async function getTasks(): Promise<TasksResponse> {
  const res = await fetch("http://localhost:3000/api/tasks", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("タスクの取得に失敗しました");
  }

  return res.json();
}

export default async function TasksPage() {
  const { tasks } = await getTasks();

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">タスク一覧</h1>
      <CreateTaskDialog />
      <TaskTable tasks={tasks} />
    </main>
  );
}
