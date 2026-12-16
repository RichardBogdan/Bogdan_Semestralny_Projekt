import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { 
      path: '/', 
      name: 'home', 
      component: HomeView 
    },
    { 
      path: '/about', 
      name: 'about', 
      component: () => import('@/views/AboutView.vue') 
    },
    { 
      path: '/blog', 
      name: 'blog', 
      component: () => import('@/views/BlogView.vue') 
    },
    { 
      path: '/blog/new', 
      name: 'newArticle', 
      component: () => import('@/views/NewArticleView.vue') 
    },
    {
      path: '/blog/:category',
      name: 'blogCategory',
      component: () => import('@/views/BlogCategoryView.vue'),
      props: true,
    },
    {
      path: '/blog/:category/:slug',
      name: 'blogArticle',
      component: () => import('@/views/BlogCategoryDetailsView.vue'),
      props: true,
    },
    { 
      path: '/profile', 
      name: 'profile', 
      component: () => import('@/views/ProfileView.vue') 
    },
    { 
      path: '/profile/edit', 
      name: 'profileEdit', 
      component: () => import('@/views/ProfileChangeView.vue') 
    },
    { 
      path: '/:pathMatch(.*)*', 
      name: 'notFound', 
      component: () => import('@/views/NotFoundView.vue') },
  ],
})

export default router