<script>
  import TaskForm from "./components/TaskForm.svelte";
  import TaskList from "./components/TaskList.svelte";

  let tasks = [];

  function generateTasks(count) {
    return Array.from({ length: count }, (_, index) => ({
      id: crypto.randomUUID(),
      name: `Task ${index + 1}`,
      priority: ["High", "Medium", "Low"][index % 3],
    }));
  }

  function loadTasks(count) {
    const start = performance.now();

    tasks = generateTasks(count);

    requestAnimationFrame(() => {
      const end = performance.now();

      console.log(
        `Initial Render (${count} tasks): ${(end - start).toFixed(2)} ms`,
      );
    });
  }

  function addTask(task) {
    tasks = [
      ...tasks,
      {
        id: crypto.randomUUID(),
        ...task,
      },
    ];
  }

  function updateTask(updatedTask) {
    tasks = tasks.map((task) =>
      task.id === updatedTask.id
        ? {
            ...task,
            name: updatedTask.name,
            priority: updatedTask.priority,
          }
        : task,
    );
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
  }

  function update50Tasks() {
    const start = performance.now();

    tasks = tasks.map((task, index) =>
      index < 50
        ? {
            ...task,
            name: `${task.name} (Updated)`,
          }
        : task,
    );

    requestAnimationFrame(() => {
      const end = performance.now();

      console.log(`Update 50 Tasks: ${(end - start).toFixed(2)} ms`);
    });
  }

  function delete50Tasks() {
    const start = performance.now();

    tasks = tasks.slice(50);

    requestAnimationFrame(() => {
      const end = performance.now();

      console.log(`Delete 50 Tasks: ${(end - start).toFixed(2)} ms`);
    });
  }
</script>

<h1>Svelte To-Do Benchmark</h1>

<h3>Total Tasks: {tasks.length}</h3>

<div class="toolbar">
  <button on:click={() => loadTasks(100)}> Load 100 Tasks </button>

  <button on:click={() => loadTasks(500)}> Load 500 Tasks </button>

  <button on:click={() => loadTasks(1000)}> Load 1000 Tasks </button>

  <button on:click={update50Tasks}> Update First 50 Tasks </button>

  <button on:click={delete50Tasks}> Delete First 50 Tasks </button>
</div>

<TaskForm on:addTask={(e) => addTask(e.detail)} />

<TaskList
  {tasks}
  on:updateTask={(e) => updateTask(e.detail)}
  on:deleteTask={(e) => deleteTask(e.detail)}
/>

<style>
  h1 {
    margin-bottom: 10px;
  }

  .toolbar {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 20px;
  }

  button {
    padding: 8px 12px;
    cursor: pointer;
  }
</style>
