<script setup lang="ts">
import { useTodoListStore } from '@/stores/todoList'
import { ref } from 'vue'

const store = useTodoListStore()

const name = ref('New Item')
const color = ref('#ffffff')
</script>

<template>
  <div class="item">
    <section class="details">
      <div class="circle" :style="'background-color:' + color"></div>
      <input v-model="name" />
    </section>
    <section class="buttons">
      <button @click="store.createList(name, color)">Save</button>
      <button @click="store.setIsAdding(false)">Cancel</button>
    </section>
  </div>
</template>

<style scoped>
.item {
  width: 250px;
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
  display: flex;
  gap: 8px;
}
.buttons {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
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
