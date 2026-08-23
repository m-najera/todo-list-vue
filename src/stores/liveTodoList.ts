import { socket } from '@/socket'
import type { Task, TaskChangeObject } from '@/types/Task.type'
import { defineStore } from 'pinia'

export const useLiveTodoListStore = defineStore('liveTodoList', {
  state: () => ({
    initialized: false,
    isConnected: false,
    userCount: 0,
    tasks: [] as Partial<Task>[],
    activeListId: '',
  }),

  actions: {
    bindEvents() {
      if (this.initialized) return
      this.initialized = true
      socket.on('connect', () => {
        this.isConnected = true
      })

      socket.on('disconnect', () => {
        this.isConnected = false
      })

      socket.on('change', (event: TaskChangeObject) => {
        const task = this.tasks.find((t) => t.id === event.id)
        if (!task) {
          this.tasks = [...this.tasks, event]
          return
        }
        task.completed = event.completed
        task.name = event.name
        task.deleted = event.deleted
      })
      socket.on('user-change', (userCount: number) => {
        this.userCount = userCount
      })
    },
    disconnect() {
      socket.disconnect()
    },
    connect() {
      socket.connect()
      this.isConnected = socket.connected
    },
    async emit(event: TaskChangeObject) {
      if (!this.isConnected) return
      socket.emit('change', event)
    },
    async setActiveList(id: string) {
      this.activeListId = id
    },
  },
})
