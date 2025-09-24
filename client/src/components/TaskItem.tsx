// import { Button } from "@mui/material";

// import { updateTask, deleteTask } from "../api/taskApi";
// import type { Task } from "../types/task";

// interface TaskItemProps {
//   task: Task;
//   onUpdated: (task: Task) => void;
//   onDeleted: (id: number) => void;
// }

// function TaskItem({ task, onUpdated, onDeleted }: TaskItemProps) {
//   const handleToggle = async () => {
//     const updated = { ...task, completed: !task.completed };
//     const res = await updateTask(task.id, updated);
//     onUpdated(res);
//   };

//   const handleDelete = async () => {
//     await deleteTask(task.id);
//     onDeleted(task.id);
//   };

//   return (
//     <li className="flex justify-between items-center p-3 rounded-lg shadow border">
//       <div>
//         <span className={`font-medium ${task.completed ? "line-through" : ""}`}>
//           {task.taskName}
//         </span>{" "}
//         <span
//           className={`ml-2 px-2 py-1 text-sm rounded text-white ${
//             task.priority === "High"
//               ? "bg-red-500"
//               : task.priority === "Medium"
//               ? "bg-yellow-500"
//               : "bg-green-500"
//           }`}
//         >
//           {task.priority}
//         </span>
//       </div>
//       <div className="flex gap-2">
//         <Button
//           variant="outlined"
//           size="small"
//           color="success"
//           onClick={handleToggle}
//         >
//           {task.completed ? "Bo hoan thanh" : "Hoan thanh"}
//         </Button>
//         <Button
//           variant="outlined"
//           size="small"
//           color="error"
//           onClick={handleDelete}
//         >
//           Xoa
//         </Button>
//       </div>
//     </li>
//   );
// }

// export default TaskItem;
import { Button, Checkbox } from "@mui/material";
import { updateTask, deleteTask } from "../api/taskApi";
import type { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  onUpdated: (task: Task) => void;
  onDeleted: (id: number) => void;
}

function TaskItem({ task, onUpdated, onDeleted }: TaskItemProps) {
  const handleToggle = async () => {
    const updated = { ...task, completed: !task.completed };
    const res = await updateTask(task.id, updated);
    onUpdated(res);
  };

  const handleDelete = async () => {
    await deleteTask(task.id);
    onDeleted(task.id);
  };

  return (
    <li className="flex justify-between items-center p-3 rounded-lg shadow border">
      <div className="flex items-center gap-2">
        {/* Checkbox thay cho nut hoan thanh */}
        <Checkbox
          checked={task.completed}
          onChange={handleToggle}
          color="success"
        />
        <span className={`font-medium ${task.completed ? "line-through" : ""}`}>
          {task.taskName}
        </span>
        <span
          className={`ml-2 px-2 py-1 text-sm rounded text-white ${
            task.priority === "High"
              ? "bg-red-500"
              : task.priority === "Medium"
              ? "bg-yellow-500"
              : "bg-green-500"
          }`}
        >
          {task.priority}
        </span>
      </div>

      <div className="flex gap-2">
        <Button
          variant="outlined"
          size="small"
          color="error"
          onClick={handleDelete}
        >
          Xoa
        </Button>
      </div>
    </li>
  );
}

export default TaskItem;
