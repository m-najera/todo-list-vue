<script setup lang="ts">
import TodoDetails from '@/components/TodoDetails.vue'
import { useTodoListStore } from '@/stores/todoList'
import { storeToRefs } from 'pinia'
const store = useTodoListStore()

const { activeList } = storeToRefs(store)
</script>

<template>
  <TodoDetails :key="activeList?.id" />
</template>

<style scoped></style>
