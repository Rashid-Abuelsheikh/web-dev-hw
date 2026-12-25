import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { FiCheckCircle, FiPlus, FiRefreshCw, FiX } from "react-icons/fi";
import "./App.css";
import TaskItem from "./components/TaskItem";
import type { FilterType, Todo } from "./types";

const STORAGE_KEY = "FOCUSBOARD_TODOS";

const DEFAULT_TODOS: Todo[] = [
  { id: "1", text: "Review React Hooks & TypeScript", isFinished: false },
  { id: "2", text: "Deploy HW6 on Vercel", isFinished: true },
  { id: "3", text: "Finish To Do List app", isFinished: false },
];

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TODOS;
    } catch {
      return DEFAULT_TODOS;
    }
  });

  const [input, setInput] = useState<string>("");
  const [editId, setEditId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");

  const inputRef = useRef<HTMLInputElement>(null);

  // Sync todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    if (editId) {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === editId ? { ...todo, text: trimmed } : todo
        )
      );
      setEditId(null);
    } else {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text: trimmed,
        isFinished: false,
      };
      setTodos((prev) => [newTodo, ...prev]);
    }

    setInput("");
    inputRef.current?.focus();
  };

  const startEdit = (todo: Todo) => {
    setEditId(todo.id);
    setInput(todo.text);
    inputRef.current?.focus();
  };

  const cancelEdit = () => {
    setEditId(null);
    setInput("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isFinished: !todo.isFinished } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    if (editId === id) {
      cancelEdit();
    }
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.isFinished));
  };

  const completedCount = todos.filter((t) => t.isFinished).length;
  const progress =
    todos.length === 0 ? 0 : Math.round((completedCount / todos.length) * 100);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.isFinished;
    if (filter === "completed") return todo.isFinished;
    return true;
  });

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="paper-canvas min-h-screen px-4 py-10 font-sans text-stone-900 sm:py-16">
      <div className="mx-auto max-w-2xl">
        {/* Main Editorial Card */}
        <div className="overflow-hidden rounded-3xl border border-stone-300/80 bg-white shadow-[0_20px_60px_-24px_rgba(24,24,27,0.18)]">
          {/* Dark Ink Header */}
          <header className="bg-stone-950 px-6 py-7 text-stone-100 sm:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-widest text-stone-400 uppercase">
                  {todayLabel}
                </p>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
                  To Do List
                </h1>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-stone-800 bg-stone-900 px-3.5 py-1.5 font-mono text-xs font-semibold text-stone-200">
                <FiCheckCircle className="text-emerald-400" />
                <span>
                  {todos.length} {todos.length === 1 ? "Task" : "Tasks"}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between font-mono text-xs text-stone-400">
                <span>
                  {completedCount} of {todos.length} completed
                </span>
                <span className="text-emerald-400">{progress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-stone-800">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </header>

          {/* Body */}
          <div className="p-6 sm:p-8">
            {/* Add / Edit Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleInputChange}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && editId) cancelEdit();
                }}
                placeholder={
                  editId ? "Update your task..." : "Add a new task..."
                }
                className={`flex-1 rounded-2xl border px-4 py-3 text-[15px] outline-none transition ${
                  editId
                    ? "border-amber-400 bg-amber-50/40 ring-2 ring-amber-200"
                    : "border-stone-300 bg-stone-50/60 focus:border-stone-900 focus:bg-white focus:ring-2 focus:ring-stone-900/10"
                }`}
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition sm:flex-none ${
                    editId
                      ? "bg-amber-600 hover:bg-amber-700"
                      : "bg-stone-900 hover:bg-stone-800"
                  }`}
                >
                  {editId ? (
                    <>
                      <FiRefreshCw className="text-sm" />
                      Update
                    </>
                  ) : (
                    <>
                      <FiPlus className="text-base" />
                      Add Task
                    </>
                  )}
                </button>

                {editId && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    aria-label="Cancel edit"
                    className="flex cursor-pointer items-center justify-center rounded-2xl border border-stone-300 bg-white px-3.5 py-3 text-stone-600 transition hover:bg-stone-100"
                  >
                    <FiX className="text-base" />
                  </button>
                )}
              </div>
            </form>

            {/* Filter Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
              <div className="flex gap-1.5 rounded-xl bg-stone-100 p-1">
                {(["all", "active", "completed"] as FilterType[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
                      filter === tab
                        ? "bg-white text-stone-900 shadow-xs"
                        : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={clearCompleted}
                  className="cursor-pointer font-mono text-xs font-medium text-stone-500 transition hover:text-rose-600"
                >
                  Clear completed ({completedCount})
                </button>
              )}
            </div>

            {/* Tasks List */}
            {filteredTodos.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-medium text-stone-400">
                  {filter === "all"
                    ? "No tasks yet — add your first one above."
                    : `No ${filter} tasks right now.`}
                </p>
              </div>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {filteredTodos.map((todo) => (
                  <TaskItem
                    key={todo.id}
                    todo={todo}
                    isBeingEdited={editId === todo.id}
                    onToggle={toggleTodo}
                    onStartEdit={startEdit}
                    onDelete={deleteTodo}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
