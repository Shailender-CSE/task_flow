import { FormEvent, useState } from "react";
import { Task } from "../types/task";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskCard({ task, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const startEdit = () => {
    setDraft(task.title);
    setEditing(true);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (draft.trim()) onEdit(task.id, draft.trim());
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="card">
        <form className="edit-form" onSubmit={save}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Edit task"
            autoFocus
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className={task.done ? "card done" : "card"}>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span>{task.title}</span>
      </label>
      <button onClick={startEdit}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}
