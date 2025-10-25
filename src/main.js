import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Landing from './views/Landing.vue'
import Login from './views/Login.vue'
import Signup from './views/Signup.vue'
import Dashboard from './views/Dashboard.vue'
import Tickets from './views/Tickets.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/auth/login', component: Login },
  { path: '/auth/signup', component: Signup },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/tickets', component: Tickets, meta: { requiresAuth: true } }
]
const router = createRouter({ history: createWebHistory(), routes })
router.beforeEach((to,from,next)=>{
  if(to.meta.requiresAuth && !localStorage.getItem('ticketapp_session')){
    alert('Your session has expired — please log in again.')
    return next('/auth/login')
  }
  next()
})

createApp(App).use(router).mount('#app')