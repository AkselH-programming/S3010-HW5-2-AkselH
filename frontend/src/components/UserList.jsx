import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/users";
import "../App.css";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="app-container">
      <h2>Users</h2>

      <ul className="todo-list">
        {users.map((u) => (
          <li key={u.id}>
            <span>
              {u.username} — {u.email}
            </span>
            <button
              className="delete-btn"
              onClick={() => {
                deleteUser(u.id);
                loadUsers();
              }}
            >
              ✖
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
