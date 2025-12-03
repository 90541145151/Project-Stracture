import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Review from '../pages/Review.vue'
import Categories from '../pages/Categories.vue'
import Category from '../pages/Category.vue'
import About from '../pages/About.vue'
import Contact from '../pages/Contact.vue'
import NotFound from '../pages/NotFound.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/review/:slug', component: Review },
  { path: '/categories', component: Categories },
  { path: '/category/:slug', component: Category },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/:pathMatch(.*)*', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
