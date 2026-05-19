<template>
  <div v-if="user" class="flex items-center gap-3">
    <span class="text-sm text-gray-700">
      Привет, {{ user.first_name }} {{ user.last_name }}
    </span>
    <button
      @click="logout"
      class="text-sm text-red-600 hover:text-red-700"
    >
      Выйти
    </button>
  </div>
  <div v-else class="flex gap-2">
    <button
      @click="$emit('open-login')"
      class="text-sm text-primary-600 hover:text-primary-700"
    >
      Войти
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const user = ref<any>(null)

onMounted(() => {
  // Проверяем, есть ли сохраненный пользователь
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    user.value = JSON.parse(savedUser)
  }
  
  // Слушаем событие входа
  window.addEventListener('user-login', ((event: CustomEvent) => {
    user.value = event.detail
  }) as EventListener)
})

const logout = () => {
  localStorage.removeItem('user')
  user.value = null
  alert('Вы вышли из системы')
  
  // Можно перезагрузить страницу или обновить состояние
  window.location.reload()
}
</script>