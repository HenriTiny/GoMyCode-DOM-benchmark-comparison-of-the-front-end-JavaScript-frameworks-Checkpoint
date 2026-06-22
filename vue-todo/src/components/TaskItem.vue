<script setup>
import { ref } from "vue";

const props = defineProps({
  task: Object,
});

const emit = defineEmits(["update-task", "delete-task"]);

const editing = ref(false);

const name = ref("");
const priority = ref("");

const startEdit = () => {
  editing.value = true;
  name.value = props.task.name;
  priority.value = props.task.priority;
};

const save = () => {
  emit("update-task", {
    id: props.task.id,
    name: name.value,
    priority: priority.value,
  });

  editing.value = false;
};
</script>

<template>
  <div class="task">
    <template v-if="editing">
      <input v-model="name" />

      <select v-model="priority">
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button @click="save">Save</button>
    </template>

    <template v-else>
      <strong>{{ task.name }}</strong>

      <p>Priority: {{ task.priority }}</p>

      <button @click="startEdit">Edit</button>

      <button @click="emit('delete-task', task.id)">Delete</button>
    </template>
  </div>
</template>

<style scoped>
.task {
  border: 1px solid #ddd;
  padding: 10px;
  margin-bottom: 8px;
  border-radius: 4px;
}
</style>
