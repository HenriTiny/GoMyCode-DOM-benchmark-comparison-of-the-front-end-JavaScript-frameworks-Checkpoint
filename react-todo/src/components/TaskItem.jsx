import { useState, memo } from "react";

function TaskItem({ task, updateTask, deleteTask }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(task.name);
  const [priority, setPriority] = useState(task.priority);

  const saveChanges = () => {
    updateTask(task.id, {
      name,
      priority,
    });

    setEditing(false);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        marginBottom: "8px",
        borderRadius: "4px",
      }}
    >
      {editing ? (
        <>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button onClick={saveChanges}>Save</button>
        </>
      ) : (
        <>
          <strong>{task.name}</strong>
          <p>Priority: {task.priority}</p>

          <button onClick={() => setEditing(true)}>
            Edit
          </button>

          <button
            onClick={() => deleteTask(task.id)}
            style={{ marginLeft: "8px" }}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default memo(TaskItem);