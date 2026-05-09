"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { CalendarDays, Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type Task = {
  id: string;
  title: string;
  notes?: string;
  priority: "low" | "medium" | "high";
  dueDate?: string | null;
  tags?: string[];
  done?: boolean;
};

type TaskCardProps = {
  task: Task;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
};

const priorityStyles: Record<Task["priority"], string> = {
  low: "bg-emerald-500",
  medium: "bg-sky-500",
  high: "bg-rose-500"
};

export function TaskCard({ task, onDelete, onToggle }: TaskCardProps) {
  const x = useMotionValue(0);
  const deleteOpacity = useTransform(x, [-120, -40], [1, 0]);

  return (
    <div className="relative overflow-hidden rounded-[26px]">
      <motion.div
        style={{ opacity: deleteOpacity }}
        className="absolute inset-y-0 right-0 flex w-28 items-center justify-center bg-rose-500 text-white"
      >
        <Trash2 className="h-5 w-5" />
      </motion.div>
      <motion.article
        drag="x"
        dragConstraints={{ left: -130, right: 0 }}
        dragElastic={0.08}
        style={{ x }}
        onDragEnd={(_, info) => {
          if (info.offset.x < -96) onDelete(task.id);
        }}
        className="relative rounded-[26px] border border-white/76 bg-white/76 p-4 shadow-soft backdrop-blur-xl"
      >
        <div className="flex items-start gap-3">
          <button
            aria-label={task.done ? "Mark task incomplete" : "Mark task complete"}
            onClick={() => onToggle(task.id)}
            className={cn(
              "mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition",
              task.done ? "border-ink bg-ink text-white" : "border-black/12 bg-white/70 text-transparent"
            )}
          >
            <Check className="h-4 w-4" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", priorityStyles[task.priority])} />
              <p className="text-xs font-semibold uppercase tracking-normal text-black/40">{task.priority}</p>
            </div>
            <h2 className={cn("mt-2 text-lg font-semibold leading-snug", task.done && "text-black/35 line-through")}>
              {task.title}
            </h2>
            {task.notes ? <p className="mt-1 text-sm leading-5 text-black/48">{task.notes}</p> : null}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {task.dueDate ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] px-2.5 py-1 text-xs font-medium text-black/54">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {task.dueDate}
                </span>
              ) : null}
              {task.tags?.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-full bg-black/[0.05] px-2.5 py-1 text-xs font-medium text-black/48">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
