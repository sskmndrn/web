<template>
  <footer class="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto">
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        <div class="space-y-3">
          <NuxtLink to="/" class="text-xl font-bold ">
            У Михалыча!
          </NuxtLink>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Лучший магазин техники Apple с доставкой по всей России.
          </p>
          <div class="flex gap-3 pt-2">
            <NuxtLink to="#" class="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">
              <i-simple-icons-telegram class="w-5 h-5" />
            </NuxtLink>
            <NuxtLink to="#" class="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">
              <i-simple-icons-youtube class="w-5 h-5" />
            </NuxtLink>
            <NuxtLink to="#" class="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">
              <i-simple-icons-x class="w-5 h-5" />
            </NuxtLink>
            <NuxtLink to="#" class="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">
              <i-simple-icons-github class="w-5 h-5" />
            </NuxtLink>
          </div>
        </div>

        <div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Продукты</h3>
          <ul class="space-y-2">
            <li v-for="item in products" :key="item.to">
              <NuxtLink 
                :to="item.to" 
                class="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Компания</h3>
          <ul class="space-y-2">
            <li v-for="item in company" :key="item.to">
              <NuxtLink 
                :to="item.to" 
                class="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Контакты</h3>
          <ul class="space-y-2">
            <li class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <i-lucide-phone class="w-4 h-4 shrink-0" />
              <span>+7 (999) 999-99-99</span>
            </li>
            <li class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <i-lucide-mail class="w-4 h-4" />
              <span>michalich@mishaha.ru</span>
            </li>
            <li class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <i-lucide-map-pin class="w-4 h-4 shrink-0 mt-0.5" />
              <span>Москва, ул. Пушкина, д. Колотушкина</span>
            </li>
          </ul>
        </div>
      </div>

    </div>
    <hr>
    <div class="container mx-auto px-4 py-2" style="margin-bottom: 30px;">
        <div class="pt-6  border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-3">
          <p class="text-xs text-gray-500 dark:text-gray-400">
            © {{ new Date().getFullYear() }} У Михалыча! Все права защищены.
          </p>
          <div class="flex gap-4 text-xs text-gray-500 dark:text-gray-400">
            <NuxtLink to="/privacy" class="hover:text-primary-600 transition-colors">Политика конфиденциальности</NuxtLink>
            <NuxtLink to="/terms" class="hover:text-primary-600 transition-colors">Условия использования</NuxtLink>
          </div>
        </div>
    </div>
  </footer>
</template>

<script setup>
const products = [
  { label: 'iPhone', to: '/iphone' },
  { label: 'MacBook', to: '/macbook' },
  { label: 'Apple Watch', to: '/watch' },
  { label: 'Аксессуары', to: '/accessories' }
]

const company = [
  { label: 'О нас', to: '/about' },
  { label: 'Блог', to: '/blog' },
  { label: 'Вакансии', to: '/careers' },
  { label: 'Контакты', to: '/contact' },
  { label: 'Обратная связь', to: '/feedback' }
]
</script>