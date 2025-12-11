import { useState } from "react";
import { createTask } from "../api/tasks";
import "../App.css";

export default function TaskForm({ onCreated }) {
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    if (!text.trim()) return;
    await createTask({ taskText: text, completed: false, taskListId: 1 });
    setText("");
    onCreated();
  };

  return (
    <div className="app-container">
      <h2>Add Task</h2>

      <div className="input-section">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add new task..."
          type="text"
        />
        <button onClick={handleSubmit}>Add</button>
      </div>
    </div>
  );
}
