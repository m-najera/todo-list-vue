<script setup lang="ts">
const tasks = Array.from(Array(15).keys()).map((i) => ({
  name: 'Task ' + (i + 1),
  completed: Boolean(i % 3 == 0),
  id: i,
}))
</script>
<template>
  <header>
    <circle color="{{color}}" />
    <h2 class="green">Tasks</h2>
    <h3>{{ tasks.length }} items</h3>
  </header>
  <div class="details">
    <label v-for="{ completed, name, id } in tasks" :key="id">
      <input type="checkbox" :checked="completed" />
      {{ name }}
    </label>
  </div>
</template>

<style scoped>
header {
  padding-left: 10px;
}
.details {
  margin-top: 8px;
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 8px;
  height: calc(100vh - 200px);
  padding-left: 8px;
  padding-right: 16px;
  overflow: scroll;
}

label {
  padding: 1rem;
  display: flex;
  flex-grow: 1;
  border: 1px solid rgba(79, 79, 79, 0.5);
  border-radius: 4px;
  gap: 8px;
}
label:hover {
  border: 1px solid rgba(79, 79, 79, 0.5);
  background-color: rgba(194, 247, 207, 0.15);
}
</style>
