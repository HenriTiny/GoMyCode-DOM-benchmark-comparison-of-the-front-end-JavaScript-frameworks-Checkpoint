<script>
  import { createEventDispatcher } from "svelte";

  export let task;

  const dispatch = createEventDispatcher();

  let editing = false;
  let name = "";
  let priority = "";

  function startEdit() {
    editing = true;
    name = task.name;
    priority = task.priority;
  }

  function save() {
    dispatch("updateTask", {
      id: task.id,
      name,
      priority,
    });

    editing = false;
  }
</script>

<div class="task">
  {#if editing}
    <input bind:value={name} />

    <select bind:value={priority}>
      <option>High</option>
      <option>Medium</option>
      <option>Low</option>
    </select>

    <button on:click={save}> Save </button>
  {:else}
    <strong>{task.name}</strong>

    <p>Priority: {task.priority}</p>

    <button on:click={startEdit}> Edit </button>

    <button on:click={() => dispatch("deleteTask", task.id)}> Delete </button>
  {/if}
</div>

<style>
  .task {
    border: 1px solid #ddd;
    padding: 10px;
    margin-bottom: 8px;
    border-radius: 4px;
  }

  button {
    margin-right: 5px;
  }
</style>
