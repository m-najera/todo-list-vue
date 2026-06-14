import type { Task } from './Task.type'

export interface List {
  id: string
  name: string
  color: string
  tasks: Task[]
  createdAt: string
  updatedAt: string
}

export interface UpdateListParams {
  id: string
  name?: string
  color?: string
}
