import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../api/tasks";
import "../App.css";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="app-container">
      <h2>Tasks</h2>

      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <span>{task.taskText}</span>

            <button
              className="delete-btn"
              onClick={() => {
                deleteTask(task.id);
                loadTasks();
              }}
            >
              ✖
            </button>
          </li>
        ))}
      </ul>

      <div className="stats">
        <p>
          Completed: {tasks.filter((t) => t.completed).length} / {tasks.length}
        </p>
      </div>
    </div>
  );
}
