import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  // 🔹 Fetch tasks from backend
  const fetchTasks = async () => {
    const res = await fetch("http://127.0.0.1:5001/tasks");
    const data = await res.json();
    setTasks(data);
  };

  // 🔹 Load tasks on page load
  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔹 Add task
  const addTask = async (task) => {
    await fetch("http://127.0.0.1:5001/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });

    fetchTasks();
  };

  // 🔹 Delete task
  const deleteTask = async (index) => {
    await fetch(`http://127.0.0.1:5001/tasks/${index}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  // 🔹 Toggle complete
  const toggleComplete = async (index) => {
    await fetch(`http://127.0.0.1:5001/tasks/${index}`, {
      method: "PUT",
    });

    fetchTasks();
  };

  return (
    <div className="container">
      <h1>🧠 Task Manager</h1>

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default App;