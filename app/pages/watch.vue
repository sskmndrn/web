<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center bg-linear-to-br from-primary-50 via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="container mx-auto px-4 py-20">
      <div class="max-w-3xl mx-auto text-center">
        
        <div class="relative mb-8">
          <div class="absolute inset-0 bg-linear-to-r from-primary-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div class="relative w-32 h-32 mx-auto bg-linear-to-br from-primary-100 to-blue-100 dark:from-primary-900/30 dark:to-blue-900/30 rounded-full flex items-center justify-center text-6xl animate-bounce">
            🚧
          </div>
        </div>
        
        <UBadge color="primary" variant="soft" class="mb-6">
          В разработке
        </UBadge>
        
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
          Эта страница 
          <span class="bg-linear-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">создается</span>
        </h1>
        
        <p class="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Мы работаем над этим разделом, чтобы предложить вам лучший опыт. 
          Скоро здесь появится что-то потрясающее!
        </p>
        
        <div class="max-w-md mx-auto mb-12">
          <div class="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
            <span>Прогресс разработки</span>
            <span>{{ progress }}%</span>
          </div>
          <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              class="h-full bg-linear-to-r from-primary-500 to-blue-500 rounded-full transition-all duration-1000"
              :style="{ width: `${progress}%` }"
            ></div>
          </div>
        </div>
        
        <div class="flex flex-wrap gap-4 justify-center mb-16">
          <UButton to="/" size="xl" color="primary" icon="i-lucide-arrow-left">
            На главную
          </UButton>
          <UButton size="xl" variant="outline" icon="i-lucide-bell" @click="notify">
            Сообщить о выходе
          </UButton>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div v-for="feature in features" :key="feature.title" class="text-center p-4">
            <div class="w-12 h-12 mx-auto mb-3 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center text-2xl">
              {{ feature.emoji }}
            </div>
            <h3 class="font-semibold text-gray-900 dark:text-white mb-1">
              {{ feature.title }}
            </h3>
            <p class="text-xs text-gray-500 dark:text-gray-400">
              {{ feature.description }}
            </p>
          </div>
        </div>
        
        <div class="mt-12 p-4 bg-white/50 dark:bg-gray-800/50 rounded-2xl inline-block mx-auto">
          <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span class="text-base">📅</span>
            <span>Планируемый релиз: <span class="font-semibold text-primary-600 dark:text-primary-400">Декабрь 2027</span></span>
          </div>
        </div>
        
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const progress = ref(0)

onMounted(() => {
  setTimeout(() => {
    progress.value = 65
  }, 100)
})

const notify = () => {
  alert('Спасибо! Мы сообщим вам о выходе страницы.')
}

const features = [
  {
    title: 'Каталог товаров',
    description: 'Удобный поиск и фильтрация',
    emoji: '📦'
  },
  {
    title: 'Отзывы клиентов',
    description: 'Реальные отзывы покупателей',
    emoji: '⭐'
  },
  {
    title: 'Быстрая доставка',
    description: 'Информация о доставке',
    emoji: '🚚'
  }
]

definePageMeta({
  auth: false
})

</script>

<style scoped>
.animate-bounce {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}
</style>