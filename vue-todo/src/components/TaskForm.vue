<script setup>
import { ref } from "vue";

const emit = defineEmits(["add-task"]);

const taskName = ref("");
const priority = ref("Medium");

const addTask = () => {
  if (!taskName.value.trim()) return;

  emit("add-task", {
    name: taskName.value,
    priority: priority.value,
  });

  taskName.value = "";
  priority.value = "Medium";
};
</script>

<template>
  <div style="margin-bottom: 20px">
    <input v-model="taskName" placeholder="Task name" />

    <select v-model="priority">
      <option>High</option>
      <option>Medium</option>
      <option>Low</option>
    </select>

    <button @click="addTask">Add Task</button>
  </div>
</template>
