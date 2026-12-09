import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// 使用 hash 模式：打包后放到任意子目录都能正常打开，方便以后部署
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/badminton', name: 'badminton', component: () => import('../views/BadmintonView.vue') },
    { path: '/idv', name: 'idv', component: () => import('../views/IdvView.vue') },
    { path: '/files', name: 'files', component: () => import('../views/FilesView.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
