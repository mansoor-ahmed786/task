"use client";

import { Plus, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { TaskCard, type Task } from "@/components/tasks/TaskCard";
import { VoiceInput } from "@/components/voice/VoiceInput";

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Review launch checklist",
    notes: "Confirm Vercel env vars and Supabase tables.",
    priority: "high",
    dueDate: "Today",
    tags: ["deploy", "ops"]
  },
  {
    id: "2",
    title: "Plan tomorrow's deep work",
    notes: "Block two focused sessions for product polish.",
    priority: "medium",
    dueDate: "Tomorrow",
    tags: ["planning"]
  }
];

export function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [text, setText] = useState("");
  const [isParsing, setIsParsing] = useState(false);

  const completedCount = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);

  async function addTask(input: string) {
    const cleanInput = input.trim();
    if (!cleanInput) return;

    setIsParsing(true);
    try {
      const response = await fetch("/api/ai/parse-task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: cleanInput })
      });
      const data = await response.json();
      const task = data.task as Omit<Task, "id">;

      setTasks((current) => [
        {
          id: crypto.randomUUID(),
          title: task.title || cleanInput,
          notes: task.notes || "",
          priority: task.priority || "medium",
          dueDate: task.dueDate || "Someday",
          tags: task.tags || []
        },
        ...current
      ]);
      setText("");
    } finally {
      setIsParsing(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col sm:min-h-[860px]">
      <header className="px-5 pb-4 pt-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-black/48">Today</p>
            <h1 className="mt-1 text-4xl font-semibold tracking-normal text-ink">Tasks</h1>
          </div>
          <div className="rounded-full border border-white/70 bg-white/60 px-3 py-2 text-sm font-semibold shadow-soft backdrop-blur-xl">
            {completedCount}/{tasks.length}
          </div>
        </div>
        <div className="mt-6 rounded-[28px] border border-white/70 bg-white/66 p-4 shadow-soft backdrop-blur-xl">
          <VoiceInput onResult={addTask} disabled={isParsing} />
          <div className="mt-4 flex items-center gap-2 rounded-2xl bg-black/[0.04] px-3 py-2">
            <Sparkles className="h-4 w-4 shrink-0 text-black/42" />
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") addTask(text);
              }}
              placeholder="Type a task for AI parsing"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-black/36"
            />
            <button
              aria-label="Add task"
              onClick={() => addTask(text)}
              disabled={isParsing}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white transition active:scale-95 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <section className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-5 pb-8">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={(id) => setTasks((current) => current.filter((item) => item.id !== id))}
            onToggle={(id) =>
              setTasks((current) =>
                current.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
              )
            }
          />
        ))}
      </section>
    </div>
  );
}
