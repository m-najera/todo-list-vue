<script setup lang="ts">
import TodoList from '@/components/TodoList.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <main>
    <div class="wrapper">
      <TodoList />
      <section class="details" v-if="$route.params.id">
        <RouterView />
      </section>
    </div>
  </main>
</template>

<style lang="css" scoped>
.wrapper {
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  align-items: start;
  justify-content: start;
}
section.details {
  flex-grow: 1;
}
</style>
