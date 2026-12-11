import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      props: true,
      component: HomeView,
    },
    {
      path: '/aboutUs',
      name: 'aboutUs',
      props: true,
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/blog',
      name: 'blog',
      props: true,
      component: () => import('../views/BlogView.vue'),
    },
    {
      path: '/blog/:category',
      name: 'blogCategory',
      props: true,
      component: () => import('../views/BlogCategoryView.vue'),
    },
    {
      path: '/blog/:category/:details',
      name: 'blogCategoryPath',
      props: true,
      component: () => import('../views/BlogCategoryDetailsView.vue'),
    },
    {
      path: '/profile',
      name: 'profile',
      props: true,
      component: () => import('../views/ProfileView.vue'),
    },
    {
      path: '/profile/:slug',
      name: 'profileChange',
      props: true,
      component: () => import('../views/ProfileChange.vue'),
    },
  ],
})

export default router
