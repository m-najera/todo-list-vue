export interface Task {
  id: string
  listId: string
  name: string
  completed: boolean
  createdAt: string
  updatedAt: string
  deleted?: boolean
}

export interface TaskChangeObject {
  id?: string
  name?: string
  completed?: boolean
  deleted?: boolean
}
