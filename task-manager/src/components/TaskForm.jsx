import { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState({
    title: "",
    priority: "Medium",
    deadline: ""
  });

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!task.title) return;

    addTask(task);

    // reset form
    setTask({
      title: "",
      priority: "Medium",
      deadline: ""
    });
  };

  return (
    <div className="form">
      <input
        name="title"
        placeholder="Enter task..."
        value={task.title}
        onChange={handleChange}
      />

      <select name="priority" onChange={handleChange}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        name="deadline"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}

export default TaskForm;