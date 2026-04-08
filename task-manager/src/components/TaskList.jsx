function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        tasks.map((task, index) => (
          <div
            className={`task-card ${task.completed ? "completed" : ""}`}
            key={index}
          >
            <h3>{task.title}</h3>

            <span className={`tag ${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>

            <p>📅 {task.deadline}</p>

            <div className="actions">
              <button onClick={() => toggleComplete(index)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteTask(index)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;