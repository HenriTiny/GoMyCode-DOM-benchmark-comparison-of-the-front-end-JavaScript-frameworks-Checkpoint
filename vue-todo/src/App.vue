<script setup>
import { ref } from "vue";
import TaskForm from "./components/TaskForm.vue";
import TaskList from "./components/TaskList.vue";

const tasks = ref([]);

const generateTasks = (count) => {
  return Array.from({ length: count }, (_, index) => ({
    id: crypto.randomUUID(),
    name: `Task ${index + 1}`,
    priority: ["High", "Medium", "Low"][index % 3],
  }));
};

const loadTasks = (count) => {
  const start = performance.now();

  tasks.value = generateTasks(count);

  requestAnimationFrame(() => {
    const end = performance.now();

    console.log(
      `Initial Render (${count} tasks): ${(end - start).toFixed(2)} ms`,
    );
  });
};

const addTask = (task) => {
  tasks.value.push({
    id: crypto.randomUUID(),
    ...task,
  });
};

const updateTask = ({ id, name, priority }) => {
  tasks.value = tasks.value.map((task) =>
    task.id === id
      ? {
          ...task,
          name,
          priority,
        }
      : task,
  );
};

const deleteTask = (id) => {
  tasks.value = tasks.value.filter((task) => task.id !== id);
};

const update50Tasks = () => {
  const start = performance.now();

  tasks.value = tasks.value.map((task, index) =>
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
};

const delete50Tasks = () => {
  const start = performance.now();

  tasks.value = tasks.value.slice(50);

  requestAnimationFrame(() => {
    const end = performance.now();

    console.log(`Delete 50 Tasks: ${(end - start).toFixed(2)} ms`);
  });
};
</script>

<template>
  <div class="container">
    <h1>Vue To-Do Benchmark</h1>

    <h3>Total Tasks: {{ tasks.length }}</h3>

    <div class="toolbar">
      <button @click="loadTasks(100)">Load 100 Tasks</button>

      <button @click="loadTasks(500)">Load 500 Tasks</button>

      <button @click="loadTasks(1000)">Load 1000 Tasks</button>

      <button @click="update50Tasks">Update First 50 Tasks</button>

      <button @click="delete50Tasks">Delete First 50 Tasks</button>
    </div>

    <TaskForm @add-task="addTask" />

    <TaskList
      :tasks="tasks"
      @update-task="updateTask"
      @delete-task="deleteTask"
    />
  </div>
</template>

<style>
.container {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}

.toolbar {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
</style>
