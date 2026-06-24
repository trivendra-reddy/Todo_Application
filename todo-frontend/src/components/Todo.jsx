import React, { useEffect, useState } from "react";
import api from "../services/api";

function Todo() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editDescription, setEditDescription] = useState("");

  const loadTasks = async () => {
    const res = await api.get("");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    await api.post("", {
      title,
      description,
      dueDate,
      completed: false,
    });

    setTitle("");
    setDescription("");
    setDueDate("");

    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/${id}`);
    loadTasks();
  };

  const toggleStatus = async (task) => {
    await api.put(`/${task.id}`, {
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      completed: !task.completed,
    });

    loadTasks();
  };

  const updateDescription = async (task) => {
    await api.put(`/${task.id}`, {
      title: task.title,
      description: editDescription,
      dueDate: task.dueDate,
      completed: task.completed,
    });

    setEditingId(null);
    setEditDescription("");

    loadTasks();
  };
const totalTasks = tasks.length;

const completedTasks = tasks.filter(
  (task) => task.completed === true
).length;

const pendingTasks = totalTasks - completedTasks;
  return (
    <div className="container">

      <div className="header">
        <h1>Smart Task Manager</h1>
        <p>Manage your daily tasks efficiently</p>
      </div>
      <div className="stats-container">

  <div className="stat-card">
    <h2>{totalTasks}</h2>
    <p>Total Tasks</p>
  </div>

  <div className="stat-card">
    <h2>{completedTasks}</h2>
    <p>Completed</p>
  </div>

  <div className="stat-card">
    <h2>{pendingTasks}</h2>
    <p>Pending</p>
  </div>

</div>

      {/* ADD TASK */}
      <div className="input-section">

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button className="add-btn" onClick={addTask}>
          Add Task
        </button>
      </div>

      {/* TASK LIST */}
      <div className="task-grid">

        {tasks.map((task) => (
          <div className="task-card" key={task.id}>

            <h3>{task.title}</h3>

            {/* DESCRIPTION (EDITABLE) */}
            {editingId === task.id ? (
              <div>
                <textarea
                  value={editDescription}
                  onChange={(e) =>
                    setEditDescription(e.target.value)
                  }
                />

                <button
                  className="save-btn"
                  onClick={() => updateDescription(task)}
                >
                  Save
                </button>
              </div>
            ) : (
              <p className="task-description">
                {task.description}
              </p>
            )}

            <p>
              <b>Created:</b>{" "}
              {task.createdAt
                ? new Date(task.createdAt).toLocaleString()
                : ""}
            </p>

            <p>
              <b>Due:</b> {task.dueDate}
            </p>

            <p className={task.completed ? "completed" : "pending"}>
              {task.completed ? "Completed" : "Pending"}
            </p>

            <div className="actions">

              <button onClick={() => toggleStatus(task)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button
                className="edit-btn"
                onClick={() => {
                  setEditingId(task.id);
                  setEditDescription(task.description || "");
                }}
              >
                Edit
              </button>

              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo;