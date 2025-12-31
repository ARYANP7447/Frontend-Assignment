import React, { useEffect, useState } from "react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/api/v1/tasks", {
      headers: { Authorization: "Bearer " + token }
    });

    const data = await res.json();
    if (res.ok && Array.isArray(data)) setTasks(data);
  };

  const createTask = async () => {
    if (!title) return;

    await fetch("http://localhost:5000/api/v1/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ title })
    });

    setTitle("");
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="task-container">
      <h2>Dashboard</h2>

      <input
        placeholder="New task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <button onClick={createTask}>Add Task</button>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task._id}>{task.title}</li>
        ))}
      </ul>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
