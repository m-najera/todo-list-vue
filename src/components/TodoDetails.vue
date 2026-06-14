<script setup lang="ts">
import { useTodoListStore } from '@/stores/todoList'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const store = useTodoListStore()
const isEditingList = ref(false)
const isAddingTask = ref(false)
const name = ref(store.activeList?.name || '')
const router = useRouter()

const editingTaskId = ref('')
const newTaskName = ref('')

const startCreateTask = () => {
  clearTaskState()
  isAddingTask.value = true
}

const startUpdateTask = (id: string, name: string) => {
  newTaskName.value = name
  editingTaskId.value = id
}

const clearTaskState = () => {
  newTaskName.value = ''
  editingTaskId.value = ''
}
</script>

<template>
  <header>
    <section class="details">
      <div class="circle" :style="'background-color:' + store.activeList?.color"></div>
      <div class="title">
        <h2 class="green" v-if="!isEditingList">{{ name }}</h2>
        <input v-model="name" v-if="isEditingList" />
        <h3>{{ store.activeList?.tasks.length }} items</h3>
      </div>
    </section>
    <section class="buttons">
      <button v-on:click="isEditingList = true" v-if="!isEditingList">Edit</button>
      <button
        v-on:click="
          async () => {
            await store.deleteList(store.activeList?.id || '')
            router.replace('/')
            isEditingList = false
          }
        "
        v-if="!isEditingList"
      >
        Delete
      </button>
      <button
        v-on:click="
          async () => {
            await store.updateList({ id: store.activeList?.id || '', name })
            isEditingList = false
          }
        "
        v-if="isEditingList"
      >
        Save
      </button>
      <button v-on:click="isEditingList = false" v-if="isEditingList">Cancel</button>
    </section>
  </header>

  <!-- Task list -->
  <div class="content">
    <!-- Add task -->
    <button class="addTask" v-if="!isAddingTask" @click="startCreateTask()">Add Task</button>
    <div class="taskContainer" v-if="isAddingTask">
      <input class="taskName" v-model="newTaskName" />
      <section class="buttons">
        <button
          @click="
            async () => {
              await store.addTask(newTaskName)
              isAddingTask = false
            }
          "
        >
          Save
        </button>
        <button @click="isAddingTask = false">Cancel</button>
      </section>
    </div>
    <label
      v-for="{ completed, name, id } in store.activeList?.tasks"
      :key="id"
      class="taskContainer"
    >
      <section class="details">
        <input
          type="checkbox"
          :checked="completed"
          v-if="editingTaskId !== id"
          @change="
            () => {
              store.updateTask(id, name, !completed)
            }
          "
        />
        <input class="taskName" v-model="newTaskName" v-if="editingTaskId === id" />
        <div v-if="editingTaskId !== id">
          {{ name }}
        </div>
      </section>
      <section class="buttons">
        <button @click="startUpdateTask(id, name)" v-if="editingTaskId === ''">Edit</button>
        <button @click="store.deleteTask(id)" v-if="editingTaskId === ''">Delete</button>
        <button
          @click="
            async () => {
              await store.updateTask(id, newTaskName)
              clearTaskState()
            }
          "
          v-if="editingTaskId === id"
        >
          Save
        </button>
        <button @click="clearTaskState()" v-if="editingTaskId === id">Cancel</button>
      </section>
    </label>
  </div>
</template>

<style scoped>
header {
  padding-left: 10px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.details {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-grow: 1;
  gap: 8px;
}
section.buttons {
  display: flex;
  gap: 8px;
}
.circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
}
.content {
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

.addTask {
  width: 200px;
  height: 40px;
  margin: 8px;
}
.taskName {
  display: flex;
  flex-grow: 1;
}

.taskContainer {
  padding: 1rem;
  max-height: 60px;
  display: flex;
  flex-grow: 1;
  justify-content: space-between;
  border: 1px solid rgba(79, 79, 79, 0.5);
  border-radius: 4px;
  gap: 8px;
}
.taskContainer:hover {
  border: 1px solid rgba(79, 79, 79, 0.5);
  background-color: rgba(194, 247, 207, 0.15);
}

button {
  height: 100%;
  width: 60px;
}
</style>
