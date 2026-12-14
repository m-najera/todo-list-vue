import { createRouter, createWebHistory } from 'vue-router'
import TodoView from '../views/TodoView.vue'
import TodoDetailsView from '@/views/TodoDetailsView.vue'
import { useTodoListStore } from '@/stores/todoList'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'todo',
      component: TodoView,
      children: [
        {
          path: ':id',
          name: 'todoDetails',
          props: { id: ':id' },
          component: TodoDetailsView,
        },
      ],
    },
    {
      path: '/live-list',
      name: 'live list',
      component: () => import('../views/LiveListView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

router.afterEach((to, _from) => {
  const store = useTodoListStore()
  store.setActiveList(to.params.id as string)
})

export default router
