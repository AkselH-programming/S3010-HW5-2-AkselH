import { useState } from "react";
import { createUser } from "../api/users";
import "../App.css";

export default function UserForm({ onCreated }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    pass: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createUser(form);
    setForm({ username: "", email: "", pass: "" });
    onCreated();
  };

  return (
    <div className="app-container">
      <h2>Add User</h2>

      <div className="input-section">
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          type="text"
        />
      </div>

      <div className="input-section">
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          type="email"
        />
      </div>

      <div className="input-section">
        <input
          name="pass"
          value={form.pass}
          onChange={handleChange}
          placeholder="Password"
          type="password"
        />
        <button onClick={handleSubmit}>Add</button>
      </div>
    </div>
  );
}
