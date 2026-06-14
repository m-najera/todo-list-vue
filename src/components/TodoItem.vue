<script setup lang="ts">
import type { Task } from '@/types/Task.type'

defineProps<{
  id: string
  title: string
  tasks: Task[]
  color: string
}>()
</script>

<template>
  <RouterLink class="item" :to="'/' + id">
    <div class="circle" :style="'background-color:' + color"></div>
    <div class="details">
      <h3>
        {{ title }}
      </h3>
      <h4>{{ tasks?.length }} tasks</h4>
    </div>
  </RouterLink>
</template>

<style scoped>
.item {
  width: 250px;
  display: flex;
  background-color: #333;
  border-radius: 8px;
  padding: 8px;
  justify-content: center;
  align-items: center;
}
.item:hover {
  background-color: #4d5a50;
}
.item.router-link-exact-active {
  background-color: #6a5;
}
.circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
}
.details {
  flex: 1;
  margin-left: 1rem;
}

h3 {
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 0.4rem;
  color: var(--color-heading);
}

h4 {
  color: var(--color-heading);
}
</style>
