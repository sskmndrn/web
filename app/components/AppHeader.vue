<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { ref, onMounted, onUnmounted } from 'vue'
import { navigateTo } from '#app'

const items = ref<NavigationMenuItem[][]>([
  [
    {
      icon: 'i-simple-icons-apple',
      to: '/',
    },
    {
      label: 'Iphone',
      icon: 'i-lucide-phone',
      to: '/iphone'
    },
    {
      label: 'MacBook',
      icon: 'i-lucide-laptop',
      to: '/macbook'
    },
    {
      label: 'Apple Watch',
      icon: 'i-lucide-watch',
      to: '/watch',
    }
  ],
])

// Данные пользователя
const user = ref<any>(null)

// Функция для обновления пользователя из localStorage
const updateUserFromStorage = () => {
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    user.value = JSON.parse(savedUser)
  } else {
    user.value = null
  }
}

// Обработчик события входа
const handleUserLogin = (event: CustomEvent) => {
  user.value = event.detail
}

// Обработчик события выхода
const handleUserLogout = () => {
  user.value = null
}

// Проверяем авторизацию при загрузке
onMounted(() => {
  updateUserFromStorage()
  
  // Слушаем событие входа
  window.addEventListener('user-login', handleUserLogin as EventListener)
  
  // Слушаем событие выхода
  window.addEventListener('user-logout', handleUserLogout)
})

// Удаляем слушатели при размонтировании компонента
onUnmounted(() => {
  window.removeEventListener('user-login', handleUserLogin as EventListener)
  window.removeEventListener('user-logout', handleUserLogout)
})

// Функция выхода
const logout = () => {
  localStorage.removeItem('user')
  user.value = null
  // Отправляем событие о выходе для других компонентов
  window.dispatchEvent(new CustomEvent('user-logout'))
  alert('Вы вышли из системы')
  navigateTo('/')
}
</script>

<template>
  <div class="flex items-center px-4 py-3 border-b border-gray-200 dark:border-gray-800">
    <div class="w-10"></div>
    
    <div class="flex-1 flex justify-center">
      <UNavigationMenu color="neutral" :items="items" />
    </div>
    
    <div class="flex items-center gap-2">
      <UColorModeButton />
      
      <UButton icon="i-lucide-message-square" to="/feedback" color="warning" variant="ghost" size="md">
        OC
      </UButton>
      
      <!-- Показываем разные кнопки в зависимости от авторизации -->
      <div v-if="user" class="flex items-center gap-2">
        <span class="text-sm text-gray-600 dark:text-gray-300 hidden sm:inline">
          {{ user.first_name }}
        </span>
        <UButton 
          @click="logout"
          color="error" 
          variant="outline" 
          size="sm"
        >
          Выйти
        </UButton>
      </div>
      
      <div v-else>
        <UButton 
          to="/login"
          color="primary" 
          variant="solid" 
          size="sm"
        >
          Войти
        </UButton>
      </div>
    </div>
  </div>
</template>