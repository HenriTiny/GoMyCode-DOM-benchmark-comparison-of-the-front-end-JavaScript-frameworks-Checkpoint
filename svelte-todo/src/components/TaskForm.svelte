<script>
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  let taskName = "";
  let priority = "Medium";

  function addTask() {
    if (!taskName.trim()) return;

    dispatch("addTask", {
      name: taskName,
      priority: priority,
    });

    taskName = "";
    priority = "Medium";
  }
</script>

<div class="form">
  <input bind:value={taskName} placeholder="Task name" />

  <select bind:value={priority}>
    <option>High</option>
    <option>Medium</option>
    <option>Low</option>
  </select>

  <button on:click={addTask}> Add Task </button>
</div>

<style>
  .form {
    margin-bottom: 20px;
  }

  input,
  select {
    margin-right: 10px;
  }
</style>
