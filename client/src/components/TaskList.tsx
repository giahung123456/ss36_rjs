import type { Task } from "../types/task";
import TaskItem from "./TaskItem";


interface TaskListProps {
  tasks: Task[];
  onUpdated: (task: Task) => void;
  onDeleted: (id: number) => void;
}

function TaskList({ tasks, onUpdated, onDeleted }: TaskListProps) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdated={onUpdated}
          onDeleted={onDeleted}
        />
      ))}
    </ul>
  );
}

export default TaskList;
