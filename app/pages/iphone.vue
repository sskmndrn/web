<template>
  <div>
    <section class="relative bg-linear-to-r from-primary-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 py-16">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>
            <UBadge color="primary" variant="soft" class="mb-4">
              iPhone 15 Серия
            </UBadge>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              iPhone 
              <span class="text-primary-600">15 Pro</span>
            </h1>
            <p class="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Титан. Прочный. Легкий. Прорывной. 
              Чип A17 Pro, новая система камер и титановый дизайн.
            </p>
            <div class="flex flex-wrap gap-4">
              <UButton size="xl" color="primary">Выбрать модель</UButton>
              <UButton size="xl" variant="outline">Сравнить</UButton>
            </div>
            
            <div class="grid grid-cols-3 gap-4 mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">A17 Pro</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">Чип</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">48 МП</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">Камера</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">29 ч</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">Батарея</p>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <div class="absolute inset-0 bg-linear-to-r from-primary-400 to-blue-400 rounded-3xl blur-3xl opacity-20"></div>
            <img 
              src="/images/iphone-page/iphone15pro.webp" 
              alt="iPhone 15 Pro"
              class="relative rounded-2xl shadow-2xl w-full object-cover"
            />
          </div>
          
        </div>
      </div>
    </section>

    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <UBadge color="primary" variant="soft">Все модели</UBadge>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2">
            Выбери свой iPhone
          </h2>
          <p class="text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Мощь, стиль и инновации в каждой модели
          </p>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <UCard v-for="phone in iPhones" :key="phone.title" class="group">
            <div class="relative overflow-hidden rounded-lg mb-4 bg-gray-100 dark:bg-gray-700 aspect-square flex items-center justify-center">
              <img 
                :src="phone.image" 
                :alt="phone.title"
                class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 p-4"
              />
              <UBadge v-if="phone.badge" :color="phone.badgeColor" variant="solid" class="absolute top-2 right-2">
                {{ phone.badge }}
              </UBadge>
            </div>
            <h3 class="font-semibold text-gray-900 dark:text-white text-xl mb-1">
              {{ phone.title }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {{ phone.description }}
            </p>
            <div class="flex items-center justify-between mt-3">
              <div>
                <span class="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {{ phone.price }}
                </span>
                <p v-if="phone.oldPrice" class="text-xs text-gray-400 line-through">
                  {{ phone.oldPrice }}
                </p>
              </div>
              <UButton size="md" color="primary" variant="soft" icon="i-lucide-shopping-cart">
                Купить
              </UButton>
            </div>
          </UCard>
        </div>
      </div>
    </section>

    <!-- Сравнение характеристик -->
    <section class="py-16 bg-gray-50 dark:bg-gray-800">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <UBadge color="primary" variant="soft">Характеристики</UBadge>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2">
            Сравнение моделей
          </h2>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white">Модель</th>
                <th class="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white">Дисплей</th>
                <th class="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white">Процессор</th>
                <th class="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white">Камера</th>
                <th class="text-left py-4 px-4 font-semibold text-gray-900 dark:text-white">Цена</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="phone in comparison" :key="phone.model" class="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">{{ phone.model }}</td>
                <td class="py-3 px-4 text-gray-600 dark:text-gray-400">{{ phone.display }}</td>
                <td class="py-3 px-4 text-gray-600 dark:text-gray-400">{{ phone.chip }}</td>
                <td class="py-3 px-4 text-gray-600 dark:text-gray-400">{{ phone.camera }}</td>
                <td class="py-3 px-4 text-primary-600 dark:text-primary-400 font-semibold">{{ phone.price }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    
    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4 max-w-3xl">
        <div class="text-center mb-12">
          <UBadge color="primary" variant="soft">FAQ</UBadge>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2">
            Часто задаваемые вопросы
          </h2>
        </div>
        
        <div class="space-y-4">
          <UCard v-for="(faq, index) in faqs" :key="index" class="hover:shadow-md transition-shadow">
            <details>
              <summary class="font-semibold text-gray-900 dark:text-white cursor-pointer list-none flex items-center justify-between">
                <span>{{ faq.question }}</span>
                <i-lucide-chevron-down class="w-5 h-5 text-gray-500" />
              </summary>
              <p class="mt-3 text-gray-600 dark:text-gray-400 pl-2">
                {{ faq.answer }}
              </p>
            </details>
          </UCard>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const iPhones = [
  {
    title: 'iPhone 15 Pro Max',
    description: '6.7" Super Retina XDR, A17 Pro, 256GB',
    price: '129 990 ₽',
    oldPrice: '149 990 ₽',
    image: '/images/iphone-page/Apple_iPhone_15_Pro_Max.webp',
    badge: 'NEW',
    badgeColor: 'red'
  },
  {
    title: 'iPhone 15 Pro',
    description: '6.1" Super Retina XDR, A17 Pro, 256GB',
    price: '109 990 ₽',
    oldPrice: '124 990 ₽',
    image: '/images/iphone-page/ip15.jpg',
    badge: 'NEW',
    badgeColor: 'red'
  },
  {
    title: 'iPhone 15',
    description: '6.1" Super Retina XDR, A16 Bionic, 128GB',
    price: '79 990 ₽',
    oldPrice: null,
    image: '/images/iphone-page/iphone15.jpg',
    badge: null,
    badgeColor: null
  },
  {
    title: 'iPhone 14 Pro',
    description: '6.1" Super Retina XDR, A16 Bionic, 256GB',
    price: '89 990 ₽',
    oldPrice: '109 990 ₽',
    image: '/images/iphone-page/ip14pro.jpg',
    badge: '-20%',
    badgeColor: 'green'
  },
  {
    title: 'iPhone 14',
    description: '6.1" Super Retina XDR, A15 Bionic, 128GB',
    price: '64 990 ₽',
    oldPrice: null,
    image: '/images/iphone-page/iphone14.jpeg',
    badge: null,
    badgeColor: null
  },
  {
    title: 'iPhone 13',
    description: '6.1" Super Retina XDR, A15 Bionic, 128GB',
    price: '54 990 ₽',
    oldPrice: '69 990 ₽',
    image: '/images/iphone-page/ip13.webp',
    badge: 'HOT',
    badgeColor: 'orange'
  }
]

const comparison = [
  {
    model: 'iPhone 15 Pro Max',
    display: '6.7" OLED 120Гц',
    chip: 'A17 Pro',
    camera: '48МП + 12МП + 12МП',
    price: '129 990 ₽'
  },
  {
    model: 'iPhone 15 Pro',
    display: '6.1" OLED 120Гц',
    chip: 'A17 Pro',
    camera: '48МП + 12МП + 12МП',
    price: '109 990 ₽'
  },
  {
    model: 'iPhone 15',
    display: '6.1" OLED 60Гц',
    chip: 'A16 Bionic',
    camera: '48МП + 12МП',
    price: '79 990 ₽'
  },
  {
    model: 'iPhone 14 Pro',
    display: '6.1" OLED 120Гц',
    chip: 'A16 Bionic',
    camera: '48МП + 12МП',
    price: '89 990 ₽'
  }
]

const faqs = [
  {
    question: 'Какая камера лучше всего подходит для видео?',
    answer: 'iPhone 15 Pro и Pro Max имеют лучшую систему камер с поддержкой ProRes и пространственным видео.'
  },
  {
    question: 'В чем разница между iPhone 15 и 15 Pro?',
    answer: 'Pro версия имеет чип A17 Pro, 120Hz дисплей, третью камеру и титановый корпус.'
  },
  {
    question: 'Есть ли гарантия на iPhone?',
    answer: 'Да, на все iPhone предоставляется официальная гарантия 1 год.'
  },
  {
    question: 'Можно ли оформить рассрочку?',
    answer: 'Да, у нас доступна рассрочка на 3, 6 или 12 месяцев без процентов.'
  }
]

definePageMeta({
  auth: false 
})

</script>

<style scoped>
details summary {
  list-style: none;
}

details summary::-webkit-details-marker {
  display: none;
}

details[open] summary i-lucide-chevron-down {
  transform: rotate(180deg);
}

summary i-lucide-chevron-down {
  transition: transform 0.2s ease;
}
</style>