<script setup lang="ts">
import TodoItem from './TodoItem.vue'

const items = Array.from({ length: 15 }).map((_, i) => ({
  color: '#' + Math.floor(Math.random() * 1000),
  count: i + 2,
  id: String(i),
  title: 'Example ' + (i + 1),
}))
</script>
<template>
  <div>
    <h2 class="green">Lists</h2>
    <div class="list">
      <TodoItem
        v-for="item in items"
        :key="item.id"
        :color="item.color"
        :count="item.count"
        :title="item.title"
        :id="item.id"
      />
    </div>
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 150px);
  overflow: scroll;
  gap: 0.5rem;
  padding-right: 1rem;
}
</style>
