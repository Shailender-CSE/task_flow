import { AddTaskForm } from "../../components/AddTaskForm";
import { TaskList } from "../../components/TaskList";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { Filter, Task } from "../../types/task";

const filters: Filter[] = ["all", "active", "done"];

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [filter, setFilter] = useLocalStorage<Filter>("filter", "all");

  const addTask = (title: string) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    setTasks((prev) => [...prev, { id, title, done: false }]);
  };

  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const editTask = (id: string, title: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));

  // derived from state, so no extra useState or effect needed
  const openCount = tasks.filter((t) => !t.done).length;
  const visible = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  return (
    <section>
      <AddTaskForm onAdd={addTask} />
      <div className="toolbar">
        <div className="filters">
          {filters.map((f) => (
            <button
              key={f}
              className={f === filter ? "selected" : ""}
              onClick={() => setFilter(f)}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <span>
          {openCount} open {openCount === 1 ? "task" : "tasks"}
        </span>
      </div>
      <TaskList tasks={visible} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
    </section>
  );
}
