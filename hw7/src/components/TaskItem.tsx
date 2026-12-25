import { FiCheck, FiEdit2, FiTrash2 } from "react-icons/fi";
import type { Todo } from "../types";

type TaskItemProps = {
  todo: Todo;
  isBeingEdited: boolean;
  onToggle: (id: string) => void;
  onStartEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
};

function TaskItem({
  todo,
  isBeingEdited,
  onToggle,
  onStartEdit,
  onDelete,
}: TaskItemProps) {
  return (
    <li
      className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-200 ${
        isBeingEdited
          ? "border-amber-400 bg-amber-50/70 shadow-sm ring-2 ring-amber-200/60"
          : todo.isFinished
            ? "border-stone-200/80 bg-stone-50/80"
            : "border-stone-200 bg-white hover:border-stone-300 hover:shadow-xs"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          aria-label={todo.isFinished ? "Mark as incomplete" : "Mark as complete"}
          className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 transition-all ${
            todo.isFinished
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-stone-300 bg-white text-transparent hover:border-stone-900"
          }`}
        >
          <FiCheck className="text-sm stroke-[3]" />
        </button>

        <span
          onClick={() => onToggle(todo.id)}
          className={`cursor-pointer truncate text-[15px] font-medium transition-colors select-none ${
            todo.isFinished
              ? "text-stone-400 line-through decoration-stone-400 decoration-2"
              : "text-stone-800"
          }`}
        >
          {todo.text}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => onStartEdit(todo)}
          className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
        >
          <FiEdit2 className="text-xs" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
        >
          <FiTrash2 className="text-xs" />
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
