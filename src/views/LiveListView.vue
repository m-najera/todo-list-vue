<script setup lang="ts">
import { useLiveTodoListStore } from '@/stores/liveTodoList'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const store = useLiveTodoListStore()
const { isConnected, userCount } = storeToRefs(store)
store.bindEvents()

const isAdding = ref(false)
const editingTaskId = ref('')
const newTaskName = ref('')

const startCreateTask = () => {
  clearTaskState()
  isAdding.value = true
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
  <main>
    <section>
      <h2>
        You are
        <b :style="{ color: isConnected ? 'green' : 'red' }">{{
          isConnected ? 'Connected' : 'Disconnected'
        }}</b>
      </h2>
      <h3 v-if="isConnected">{{ userCount }} users connected</h3>
      <div class="wrapper">
        <button
          v-on:click="
            () => {
              store.connect()
            }
          "
        >
          Connect
        </button>
        <button v-on:click="() => store.disconnect()">Disconnect</button>
      </div>
    </section>
    <section>
      <label
        v-for="{ completed, name, id } in store.tasks.filter((t) => !t.deleted)"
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
                store.emit({ id, name, completed: !completed })
              }
            "
          />
          <input class="taskName" v-model="newTaskName" v-if="editingTaskId === id" />
          <div v-if="editingTaskId !== id">
            {{ name }}
          </div>
        </section>
        <section class="buttons">
          <button @click="startUpdateTask(id!, name!)" v-if="editingTaskId === ''">Edit</button>
          <button @click="store.emit({ id, deleted: true })" v-if="editingTaskId === ''">
            Delete
          </button>
          <button
            @click="
              async () => {
                await store.emit({ id, name: newTaskName })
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
    </section>
    <button class="addTask" v-if="!isAdding" @click="startCreateTask()">Add Task</button>
    <div class="taskContainer" v-if="isAdding">
      <input class="taskName" v-model="newTaskName" />
      <section class="buttons">
        <button
          @click="
            async () => {
              await store.emit({
                name: newTaskName,
              })
              isAdding = false
            }
          "
        >
          Save
        </button>
        <button @click="isAdding = false">Cancel</button>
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
  max-width: 200px;
}
</style>
