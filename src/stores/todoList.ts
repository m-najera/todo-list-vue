import type { List, UpdateListParams } from '@/types/List.type'
import axios from 'axios'
import { defineStore, type _GettersTree } from 'pinia'

interface Store {
  lists: List[]
  activeListId: string
  isAdding: boolean
}

interface Actions {
  getLists: () => Promise<void>
  createList: (name: string, color: string) => Promise<boolean>
  updateList: (params: UpdateListParams) => Promise<boolean>
  deleteList: (id: string) => Promise<boolean>
  addTask: (name: string) => Promise<boolean>
  updateTask: (id: string, name: string, completed?: boolean) => Promise<boolean>
  deleteTask: (id: string) => Promise<boolean>
  setActiveList: (listId: string) => Promise<void>
  setIsAdding: (state: boolean) => void
}

interface Getters extends _GettersTree<Store> {
  activeList: (state: Store) => List | undefined
}

const BASE_URL = import.meta.env.VITE_BASE_URL
const API_KEY = import.meta.env.VITE_API_KEY

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: API_KEY,
  },
})

export const useTodoListStore = defineStore<string, Store, Getters, Actions>('todoList', {
  state: () => ({
    lists: [],
    activeListId: '',
    isAdding: false,
  }),
  actions: {
    async getLists() {
      const response = await api.get(`lists`)
      const lists = response.data
      this.lists = lists
    },
    async createList(name: string, color: string) {
      await api.post(`lists`, { name, color })
      await this.getLists()
      this.isAdding = false
      return true
    },
    async updateList({ id, name, color }: UpdateListParams) {
      await api.put(`lists/${id}`, {
        name,
        color,
      })
      await this.getLists()
      return true
    },
    async deleteList(id: string) {
      await api.delete(`lists/${id}`)
      await this.getLists()
      return true
    },
    async addTask(name: string) {
      await api.post('tasks', {
        listId: this.activeList?.id,
        name,
      })
      await this.getLists()
      return true
    },
    async updateTask(id: string, name: string, completed?: boolean) {
      await api.put(`tasks/${id}`, { name, completed })
      await this.getLists()
      return true
    },
    async deleteTask(id: string) {
      await api.delete(`tasks/${id}`)
      await this.getLists()
      return true
    },
    async setActiveList(id: string) {
      this.activeListId = id
    },
    setIsAdding(state) {
      this.isAdding = state
    },
  },
  getters: {
    activeList(state: Store) {
      const currentList = state.lists.find((l) => l.id === state.activeListId)
      return currentList
    },
  },
})
