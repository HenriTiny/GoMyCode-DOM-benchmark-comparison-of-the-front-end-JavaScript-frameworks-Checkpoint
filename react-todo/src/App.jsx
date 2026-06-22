import { useState, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";


const generateTasks = (count) => {
  return Array.from({ length: count }, (_, index) => ({
    id: crypto.randomUUID(),
    name: `Task ${index + 1}`,
    priority: ["High", "Medium", "Low"][index % 3],
  }));
};

function App() {
  const [tasks, setTasks] = useState([]);

  // ----------------------------
  // CRUD Operations
  // ----------------------------

  const addTask = useCallback((task) => {
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        ...task,
      },
    ]);
  }, []);

  const updateTask = useCallback((id, updatedTask) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  // ----------------------------
  // Benchmark Operations
  // ----------------------------

  const loadTasks = (count) => {
    const start = performance.now();

    setTasks(generateTasks(count));

    requestAnimationFrame(() => {
      const end = performance.now();
      console.log(
        `Initial Render (${count} tasks): ${(end - start).toFixed(2)} ms`
      );
    });
  };

  const update50Tasks = () => {
    const start = performance.now();

    setTasks((prev) =>
      prev.map((task, index) =>
        index < 50
          ? {
              ...task,
              name: `${task.name} (Updated)`,
            }
          : task
      )
    );

    requestAnimationFrame(() => {
      const end = performance.now();
      console.log(
        `Update 50 Tasks: ${(end - start).toFixed(2)} ms`
      );
    });
  };

  const delete50Tasks = () => {
    const start = performance.now();

    setTasks((prev) => prev.slice(50));

    requestAnimationFrame(() => {
      const end = performance.now();
      console.log(
        `Delete 50 Tasks: ${(end - start).toFixed(2)} ms`
      );
    });
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "20px auto",
        padding: "20px",
      }}
    >
      <h1>To-Do List Performance Benchmark</h1>

      <h3>Total Tasks: {tasks.length}</h3>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        <button onClick={() => loadTasks(100)}>
          Load 100 Tasks
        </button>

        <button onClick={() => loadTasks(500)}>
          Load 500 Tasks
        </button>

        <button onClick={() => loadTasks(1000)}>
          Load 1000 Tasks
        </button>

        <button onClick={update50Tasks}>
          Update First 50 Tasks
        </button>

        <button onClick={delete50Tasks}>
          Delete First 50 Tasks
        </button>
      </div>

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />
    </div>
  );
}

export default App;