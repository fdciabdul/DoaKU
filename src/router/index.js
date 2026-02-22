import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomePage.vue'),
    meta: { tabIndex: 0 }
  },
  {
    path: '/ruqyah',
    name: 'Ruqyah',
    component: () => import('@/views/RuqyahPage.vue'),
    meta: { tabIndex: 1 }
  },
  {
    path: '/quran',
    name: 'Quran',
    component: () => import('@/views/QuranPage.vue'),
    meta: { tabIndex: 2 }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/SettingsPage.vue'),
    meta: { tabIndex: 3 }
  },
  {
    path: '/procedure',
    name: 'Procedure',
    component: () => import('@/views/ProcedurePage.vue')
  },
  {
    path: '/bookmarks',
    name: 'Bookmarks',
    component: () => import('@/views/BookmarksPage.vue')
  },
  {
    path: '/auth',
    name: 'Auth',
    component: () => import('@/views/AuthPage.vue')
  },
  {
    path: '/notes',
    name: 'Notes',
    component: () => import('@/views/NotesPage.vue')
  },
  {
    path: '/doa',
    name: 'Doa',
    component: () => import('@/views/DoaPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

export default router
