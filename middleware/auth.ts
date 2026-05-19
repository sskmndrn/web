export default defineNuxtRouteMiddleware((to, from) => {
  if (process.client) {
    const user = localStorage.getItem('user')
    
    // Получаем метаданные страницы
    const requiresAuth = to.meta.auth === true
    
    if (requiresAuth && !user) {
      return navigateTo('/login')
    }
    
    if (to.path === '/login' && user) {
      return navigateTo('/')
    }
  }
})