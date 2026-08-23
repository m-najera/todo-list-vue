<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useTodoListStore } from './stores/todoList'

const store = useTodoListStore()
store.getLists()
</script>

<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink to="/">Todo Lists</RouterLink>
        <RouterLink to="/live-list">Live List</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
}

nav {
  font-size: 16px;
  text-align: center;
  margin-bottom: 1rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  padding: 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}
</style>
