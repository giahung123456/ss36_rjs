import { useState } from "react";
import { Button, TextField, MenuItem, Select, InputLabel, FormControl } from "@mui/material";
import { addTask } from "../api/taskApi";
import type { Task } from "../types/task";


interface TaskFormProps {
  onTaskAdded: (task: Task) => void;
}

function TaskForm({ onTaskAdded }: TaskFormProps) {
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Medium");

  const handleAdd = async () => {
    if (!taskName.trim()) return;
    const newTask: Omit<Task, "id"> = {
      taskName,
      priority,
      completed: false,
    };
    const savedTask = await addTask(newTask);
    onTaskAdded(savedTask);
    setTaskName("");
  };

  return (
    <div className="flex gap-4 mb-6">
      <TextField
        fullWidth
        label="Cong viec moi"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <FormControl>
        <InputLabel>Uu tien</InputLabel>
        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Task["priority"])}
          style={{ minWidth: 120 }}
        >
          <MenuItem value="High">Cao</MenuItem>
          <MenuItem value="Medium">Trung binh</MenuItem>
          <MenuItem value="Low">Thap</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained" color="primary" onClick={handleAdd}>
        Them
      </Button>
    </div>
  );
}

export default TaskForm;
