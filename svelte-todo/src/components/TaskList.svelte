<script>
  import { createEventDispatcher } from "svelte";
  import TaskItem from "./TaskItem.svelte";

  export let tasks = [];

  const dispatch = createEventDispatcher();
</script>

{#each tasks as task (task.id)}
  <TaskItem
    {task}
    on:updateTask={(e) => dispatch("updateTask", e.detail)}
    on:deleteTask={(e) => dispatch("deleteTask", e.detail)}
  />
{/each}
