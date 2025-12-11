import { useState } from "react";
import { createTask } from "../api/tasks";

export default function AddTaskPage() {
  const [text, setText] = useState("");
  const [notification, setNotification] = useState("");

  const add = async () => {
    if (!text.trim()) return;

    try {
      await createTask({ taskText: text, completed: false, taskListId: 1 });
      setText("");
      setNotification("Task Added!");
      
      // Hide notification after 3 seconds
      setTimeout(() => setNotification(""), 3000);
    } catch (err) {
      console.error("Failed to add task", err);
      alert("Error adding task");
    }
  };

  return (
    <div className="app-container">
      <h2>Add Task</h2>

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

      <div className="input-section">
        <input
          type="text"
          placeholder="New Task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={add}>Add</button>
      </div>
    </div>
  );
}
