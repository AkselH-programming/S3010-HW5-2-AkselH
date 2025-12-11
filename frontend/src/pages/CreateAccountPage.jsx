import { useState } from "react";
import { createUser } from "../api/users"; // Make sure this path is correct!

export default function CreateAccountPage({ onAccountCreated }) {
  const [form, setForm] = useState({ username: "", email: "", pass: "" });
  const [notification, setNotification] = useState({ message: "", type: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    setNotification({ message: "", type: "" });

    try {
      await createUser(form);
      
      // Show success message
      setNotification({ message: "Account creation successful!", type: "success" });

      // Wait 1.5 seconds so user sees the message, then redirect
      setTimeout(() => {
        if (onAccountCreated) onAccountCreated();
      }, 1500);

    } catch (err) {
      console.error("Account creation failed:", err);
      setNotification({ message: "Failed to create account.", type: "error" });
    }
  };

  return (
    <div className="app-container">
      <h2>Create Account</h2>

      {/* Notification Banner */}
      {notification.message && (
        <div style={{
          padding: "10px",
          marginBottom: "15px",
          backgroundColor: notification.type === "success" ? "#d4edda" : "#f8d7da",
          color: notification.type === "success" ? "#155724" : "#721c24",
          borderRadius: "5px",
          textAlign: "center"
        }}>
          {notification.message}
        </div>
      )}

      <div className="input-section">
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
      </div>

      <div className="input-section">
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          type="email"
        />
      </div>

      <div className="input-section">
        <input
          name="pass"
          placeholder="Password"
          value={form.pass}
          onChange={handleChange}
          type="password"
        />
        <button onClick={handleCreate}>Create</button>
      </div>
    </div>
  );
}