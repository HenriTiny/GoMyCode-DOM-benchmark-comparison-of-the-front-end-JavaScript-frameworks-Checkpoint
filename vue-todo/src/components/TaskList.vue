<script setup>
import TaskItem from "./TaskItem.vue";

defineProps({
  tasks: Array,
});

defineEmits(["update-task", "delete-task"]);
</script>

<template>
  <div>
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @update-task="$emit('update-task', $event)"
      @delete-task="$emit('delete-task', $event)"
    />
  </div>
</template>
