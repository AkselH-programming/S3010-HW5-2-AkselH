import { useState } from "react";
import { loginUser } from "../api/auth"; // Make sure this path is correct!

export default function LoginPage({ onLoginSuccess }) {
  const [form, setForm] = useState({ email: "", pass: "" });
  const [notification, setNotification] = useState({ message: "", type: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setNotification({ message: "", type: "" });

    try {
      // Assuming loginUser returns the user object in res.data
      await loginUser(form.email, form.pass);
      
      setNotification({ message: "Login Successful!", type: "success" });
      
      // Slight delay to show the success message before switching pages
      setTimeout(() => {
        onLoginSuccess();
      }, 1000);

    } catch (err) {
      console.error("Login failed:", err);
      setNotification({ message: "Invalid email or password.", type: "error" });
    }
  };

  return (
    <div className="app-container">
      <h2>Login</h2>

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
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}