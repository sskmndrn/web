<template>
  <div>
    <section class="relative bg-linear-to-br from-primary-50 via-blue-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-900 py-20 overflow-hidden">
      <div class="absolute top-0 right-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl opacity-10"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-10"></div>
      
      <div class="container mx-auto px-4 relative z-10">
        <div class="text-center max-w-4xl mx-auto mb-16">
          <UBadge color="primary" variant="soft" class="mb-6">
            MacBook Серия
          </UBadge>
          <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            MacBook 
            <span class="bg-linear-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">Pro</span>
          </h1>
          <p class="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Мощь. Производительность. Инновации. 
            Чипы M3, M3 Pro и M3 Max для невероятной производительности.
          </p>
          <div class="flex flex-wrap gap-4 justify-center">
            <UButton size="xl" color="primary" class="shadow-lg hover:shadow-xl transition-all">
              Выбрать модель
            </UButton>
            <UButton size="xl" variant="outline">
              Сравнить
            </UButton>
          </div>
        </div>
        
        <!-- Фото в центре -->
        <div class="relative max-w-3xl mx-auto">
          <div class="absolute -inset-4 bg-linear-to-r from-primary-400 to-blue-400 rounded-3xl blur-2xl opacity-30"></div>
          <div class="relative bg-linear-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-3xl p-8 shadow-2xl">
            <img 
              src="/images/macbook-page/mac-m3-pro.jpeg" 
              alt="MacBook Pro"
              class="rounded-2xl w-full object-cover shadow-lg"
            />
          </div>
        </div>
        
        <!-- Характеристики под фото -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-12">
          <div class="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm">
            <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">M3 Max</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Чип</p>
          </div>
          <div class="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm">
            <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">22 ч</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Батарея</p>
          </div>
          <div class="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm">
            <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">128 ГБ</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">ОЗУ</p>
          </div>
          <div class="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm">
            <p class="text-2xl font-bold text-primary-600 dark:text-primary-400">8 ТБ</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">SSD</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-14">
          <UBadge color="primary" variant="soft" class="mb-4">
            Все модели
          </UBadge>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Выбери свой <span class="text-primary-600">MacBook</span>
          </h2>
          <p class="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Мощь и производительность в каждом MacBook
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="mac in macbooks" :key="mac.title" class="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            
            <div class="relative overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 p-6">
              <img 
                :src="mac.image" 
                :alt="mac.title"
                class="w-full h-48 object-contain group-hover:scale-110 transition-transform duration-500"
              />
              <UBadge v-if="mac.badge" :color="mac.badgeColor" variant="solid" class="absolute top-4 right-4">
                {{ mac.badge }}
              </UBadge>
            </div>
            
            <div class="p-6">
              <h3 class="font-bold text-xl text-gray-900 dark:text-white mb-2">
                {{ mac.title }}
              </h3>
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {{ mac.description }}
              </p>
              
              <div class="flex items-center justify-between mb-4">
                <div>
                  <span class="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {{ mac.price }}
                  </span>
                  <p v-if="mac.oldPrice" class="text-xs text-gray-400 line-through">
                    {{ mac.oldPrice }}
                  </p>
                </div>
                <div class="flex gap-1">
                  <div class="w-2 h-2 rounded-full bg-green-500"></div>
                  <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                  <div class="w-2 h-2 rounded-full bg-gray-500"></div>
                </div>
              </div>
              
              <UButton block color="primary" variant="soft" icon="i-lucide-shopping-cart">
                В корзину
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-linear-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-14">
          <UBadge color="primary" variant="soft" class="mb-4">
            Характеристики
          </UBadge>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Сравнение <span class="text-primary-600">моделей</span>
          </h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="mac in comparison" :key="mac.model" class="bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div class="bg-linear-to-r from-primary-500 to-blue-500 p-4">
              <h3 class="text-xl font-bold text-white text-center">{{ mac.model }}</h3>
            </div>
            <div class="p-5 space-y-3">
              <div class="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                <span class="text-gray-500 dark:text-gray-400 text-sm">Экран</span>
                <span class="font-medium text-gray-900 dark:text-white">{{ mac.display }}</span>
              </div>
              <div class="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                <span class="text-gray-500 dark:text-gray-400 text-sm">Процессор</span>
                <span class="font-medium text-gray-900 dark:text-white">{{ mac.chip }}</span>
              </div>
              <div class="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                <span class="text-gray-500 dark:text-gray-400 text-sm">Память</span>
                <span class="font-medium text-gray-900 dark:text-white">{{ mac.ram }}</span>
              </div>
              <div class="flex justify-between items-center pt-2">
                <span class="text-gray-500 dark:text-gray-400 text-sm">Цена</span>
                <span class="text-xl font-bold text-primary-600 dark:text-primary-400">{{ mac.price }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-14">
          <UBadge color="primary" variant="soft" class="mb-4">
            Особенности
          </UBadge>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Почему <span class="text-primary-600">MacBook?</span>
          </h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="feature in features" :key="feature.title" class="group text-center p-8 rounded-2xl bg-linear-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 shadow-md hover:shadow-xl transition-all duration-300">
            <div class="w-20 h-20 mx-auto mb-5 bg-linear-to-br from-primary-100 to-blue-100 dark:from-primary-900/30 dark:to-blue-900/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 text-4xl">
                {{ feature.emoji }}
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              {{ feature.title }}
            </h3>
            <p class="text-gray-500 dark:text-gray-400">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-linear-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div class="container mx-auto px-4 max-w-3xl">
        <div class="text-center mb-14">
          <UBadge color="primary" variant="soft" class="mb-4">
            FAQ
          </UBadge>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Часто задаваемые <span class="text-primary-600">вопросы</span>
          </h2>
        </div>
        
        <div class="space-y-4">
          <div v-for="(faq, index) in faqs" :key="index" class="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <button 
              @click="toggleFaq(index)"
              class="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <span>{{ faq.question }}</span>
              <i-lucide-chevron-down class="w-5 h-5 transition-transform duration-300" :class="{ 'rotate-180': openFaq === index }" />
            </button>
            <div v-show="openFaq === index" class="px-6 pb-5">
              <p class="text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-4">
                {{ faq.answer }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="py-20 bg-white dark:bg-gray-900">
  <div class="container mx-auto px-4 max-w-4xl">
    <!-- Разделитель -->
    <div class="relative mb-12">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-200 dark:border-gray-700"></div>
      </div>
      <div class="relative flex justify-center">
        <span class="bg-white dark:bg-gray-900 px-6 text-gray-500 dark:text-gray-400 text-sm">
          💬 Обсуждение MacBook
        </span>
      </div>
    </div>

    <!-- Комментарии -->
    <CommentsSection />
  </div>
</section>
  </div>
</template>

<script setup>
const openFaq = ref(null)

const toggleFaq = (index) => {
  openFaq.value = openFaq.value === index ? null : index
}

const macbooks = [
  {
    title: 'MacBook Pro 16"',
    description: 'M3 Max, 48GB RAM, 1TB SSD',
    price: '349 990 ₽',
    oldPrice: '399 990 ₽',
    image: '/images/macbook-page/mac-pro-16.jpg',
    badge: 'NEW',
    badgeColor: 'red'
  },
  {
    title: 'MacBook Pro 14"',
    description: 'M3 Pro, 18GB RAM, 512GB SSD',
    price: '199 990 ₽',
    oldPrice: '229 990 ₽',
    image: '/images/macbook-page/mac-pro-14.jpeg',
    badge: '-15%',
    badgeColor: 'green'
  },
  {
    title: 'MacBook Air 15"',
    description: 'M3, 16GB RAM, 512GB SSD',
    price: '149 990 ₽',
    oldPrice: null,
    image: '/images/macbook-page/mac-air-15.jpg',
    badge: null,
    badgeColor: null
  },
  {
    title: 'MacBook Air 13"',
    description: 'M3, 16GB RAM, 256GB SSD',
    price: '119 990 ₽',
    oldPrice: '139 990 ₽',
    image: '/images/macbook-page/mac-air-13.jpeg',
    badge: 'HOT',
    badgeColor: 'orange'
  },
  {
    title: 'MacBook Pro 16" 2023',
    description: 'M2 Max, 32GB RAM, 1TB SSD',
    price: '299 990 ₽',
    oldPrice: '349 990 ₽',
    image: '/images/macbook-page/macbook-pro-2023-16.webp',
    badge: '-15%',
    badgeColor: 'green'
  },
  {
    title: 'MacBook Pro 13"',
    description: 'M2, 8GB RAM, 256GB SSD',
    price: '99 990 ₽',
    oldPrice: null,
    image: '/images/macbook-page/mac-pro-13.jpg',
    badge: null,
    badgeColor: null
  }
]

const comparison = [
  {
    model: 'Pro 16"',
    display: '16.2" XDR',
    chip: 'M3 Max',
    ram: '48GB - 128GB',
    price: '349 990 ₽'
  },
  {
    model: 'Pro 14"',
    display: '14.2" XDR',
    chip: 'M3 Pro',
    ram: '18GB - 36GB',
    price: '199 990 ₽'
  },
  {
    model: 'Air 15"',
    display: '15.3" Retina',
    chip: 'M3',
    ram: '16GB - 24GB',
    price: '149 990 ₽'
  },
  {
    model: 'Air 13"',
    display: '13.6" Retina',
    chip: 'M3',
    ram: '16GB - 24GB',
    price: '119 990 ₽'
  }
]

const features = [
  {
    title: 'Чипы M3',
    description: 'Невероятная производительность и энергоэффективность',
    emoji: '🔋⚡'
  },
  {
    title: 'Дисплей Liquid Retina',
    description: 'Яркие цвета и невероятная детализация',
    emoji: '🖥️✨'
  },
  {
    title: 'Батарея на весь день',
    description: 'До 22 часов работы без подзарядки',
    emoji: '🔋💪'
  }
]

const faqs = [
  {
    question: 'В чем разница между MacBook Air и MacBook Pro?',
    answer: 'MacBook Pro имеет более мощный чип, лучшую систему охлаждения, больший выбор портов и дисплей ProMotion с частотой 120 Гц.'
  },
  {
    question: 'Сколько оперативной памяти нужно для работы?',
    answer: 'Для базовых задач достаточно 8-16 ГБ, для профессиональной работы (монтаж видео, разработка) рекомендуется 16-32 ГБ.'
  },
  {
    question: 'Есть ли гарантия на MacBook?',
    answer: 'Да, на все MacBook предоставляется официальная гарантия 1 год.'
  },
  {
    question: 'Можно ли установить Windows на MacBook?',
    answer: 'На MacBook с чипами Apple Silicon Windows можно запустить через Parallels Desktop или другие виртуальные машины.'
  }
]

definePageMeta({
  auth: false
})

</script>