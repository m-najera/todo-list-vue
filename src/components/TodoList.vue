<script setup lang="ts">
import { useTodoListStore } from '@/stores/todoList'
import TodoItem from './TodoItem.vue'
import { storeToRefs } from 'pinia'
import AddTodoItem from './AddTodoItem.vue'

const store = useTodoListStore()
const { lists, isAdding } = storeToRefs(store)
</script>
<template>
  <section>
    <h2 class="green">Lists</h2>
    <div class="list">
      <div v-if="isAdding">
        <AddTodoItem />
      </div>
      <TodoItem
        v-for="item in lists"
        :key="item.id"
        :color="item.color"
        :tasks="item.tasks"
        :title="item.name"
        :id="item.id"
      />
    </div>
  </section>
  <button class="float" @click="store.setIsAdding(true)">+</button>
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
.float {
  position: absolute;
  bottom: 30px;
  left: 40px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 20px;
  text-align: center;
}
</style>
