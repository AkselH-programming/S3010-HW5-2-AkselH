import { useState } from "react";
import "./App.css";

// PAGE IMPORTS
import LoginPage from "./pages/LoginPage";
import CreateAccountPage from "./pages/CreateAccountPage";
import ViewTasksPage from "./pages/ViewTasksPage";
import UpdateTaskPage from "./pages/UpdateTaskPage";
import AddTaskPage from "./pages/AddTaskPage";

export default function App() {
  // Tracks which page is active
  const [page, setPage] = useState("login");

  // Tracks login state
  const [loggedIn, setLoggedIn] = useState(false);

  // Callback passed into LoginPage to set login state
  const handleLoginSuccess = () => {
    setLoggedIn(true);
    setPage("view"); // redirect to tasks
  };

  const renderPage = () => {
    switch (page) {
      case "login":
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case "create":
        return <CreateAccountPage onAccountCreated={() => setPage("login")} />;
        
      // TODO COMPLETED: Protected routes
      // If the user is loggedIn, show the page. Otherwise, show LoginPage.
      case "view":
        return loggedIn ? <ViewTasksPage /> : <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case "update":
        return loggedIn ? <UpdateTaskPage /> : <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case "add":
        return loggedIn ? <AddTaskPage /> : <LoginPage onLoginSuccess={handleLoginSuccess} />;
      default:
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div className="app-wrapper">
      <nav className="nav-bar">
        <button onClick={() => setPage("login")} className="nav-btn">
          Login
        </button>

        <button onClick={() => setPage("create")} className="nav-btn">
          Create Account
        </button>

        {/* TODO COMPLETED: Conditional class names based on login state */}
        <button
          onClick={() => loggedIn && setPage("view")}
          className={`nav-btn ${!loggedIn ? "nav-disabled" : ""}`}
          disabled={!loggedIn}
        >
          View Tasks
        </button>

        <button
          onClick={() => loggedIn && setPage("add")}
          className={`nav-btn ${!loggedIn ? "nav-disabled" : ""}`}
          disabled={!loggedIn}
        >
          Add Task
        </button>

        <button
          onClick={() => loggedIn && setPage("update")}
          className={`nav-btn ${!loggedIn ? "nav-disabled" : ""}`}
          disabled={!loggedIn}
        >
          Update Tasks
        </button>
      </nav>

      <div className="page-content">{renderPage()}</div>
    </div>
  );
}
