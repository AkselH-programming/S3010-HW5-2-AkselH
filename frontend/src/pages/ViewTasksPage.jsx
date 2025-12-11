import { useEffect, useState } from "react";
import { getTasks, updateTask } from "../api/tasks";

export default function ViewTasksPage() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const toggleCompleted = async (task) => {
    const updated = { ...task, completed: !task.completed };
    await updateTask(task.id, updated);
    loadTasks(); // refresh UI
  };

  return (
    <div className="app-container">
      <h2>My Tasks</h2>

      <ul className="todo-list">
        {tasks.map((t) => (
          <li
            key={t.id}
            className={t.completed ? "completed" : ""}
            onClick={() => toggleCompleted(t)}
            style={{ cursor: "pointer" }}
          >
            <span>{t.taskText}</span>
          </li>
        ))}
      </ul>

      <div className="stats">
        Completed: {tasks.filter((t) => t.completed).length} / {tasks.length}
      </div>
    </div>
  );
}
