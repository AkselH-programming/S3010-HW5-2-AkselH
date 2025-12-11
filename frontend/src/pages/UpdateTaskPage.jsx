import { useState, useEffect } from "react";
// Ensure deleteTask and updateTask are imported!
import { getTasks, updateTask as apiUpdateTask, deleteTask as apiDeleteTask } from "../api/tasks";

export default function UpdateTaskPage() {
  const [tasks, setTasks] = useState([]);
  const [edit, setEdit] = useState(null);
  const [notification, setNotification] = useState("");

  const loadTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to load tasks", err);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleUpdate = async () => {
    try {
      // Use the actual update API, not createTask
      await apiUpdateTask(edit.id, edit);
      
      setNotification("Task Updated!");
      setEdit(null);
      loadTasks();
      setTimeout(() => setNotification(""), 3000);
    } catch (err) {
      console.error("Failed to update", err);
    }
  };

  const handleDelete = async (id) => {
    // Add confirmation
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await apiDeleteTask(id);
        setNotification("Task Deleted!");
        loadTasks();
        setTimeout(() => setNotification(""), 3000);
      } catch (err) {
        console.error("Failed to delete", err);
      }
    }
  };

  return (
    <div className="app-container">
      <h2>Update Tasks</h2>

      {notification && (
        <div style={{
          padding: "10px",
          marginBottom: "15px",
          backgroundColor: "#d4edda",
          color: "#155724",
          borderRadius: "5px",
          textAlign: "center"
        }}>
          {notification}
        </div>
      )}

      {!edit && (
        <ul className="todo-list">
          {tasks.map((task) => (
            <li key={task.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>{task.taskText}</span>
              <div>
                <button
                  className="nav-btn"
                  style={{ marginRight: "5px", padding: "5px 10px", fontSize: "12px" }}
                  onClick={() => setEdit({ ...task })}
                >
                  ✎ Edit
                </button>
                <button
                  className="delete-btn"
                  style={{ padding: "5px 10px", fontSize: "12px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px" }}
                  onClick={() => handleDelete(task.id)}
                >
                  ✖ Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {edit && (
        <>
          <h3>Editing Task</h3>
          <div className="input-section">
            <input
              value={edit.taskText}
              onChange={(e) =>
                setEdit({ ...edit, taskText: e.target.value })
              }
              placeholder="Task text..."
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <button onClick={handleUpdate} style={{ marginRight: "10px" }}>Save</button>
            <button onClick={() => setEdit(null)} style={{ backgroundColor: "#6c757d" }}>Cancel</button>
          </div>
        </>
      )}
    </div>
  );
}