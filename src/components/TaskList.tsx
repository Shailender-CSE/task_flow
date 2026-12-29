import { Task } from "../types/task";
import { TaskCard } from "./TaskCard";

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskList({ tasks, ...actions }: Props) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks here yet.</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} {...actions} />
      ))}
    </ul>
  );
}
