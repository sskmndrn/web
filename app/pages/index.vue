<template>
  <div>
    <section class="relative bg-linear-to-r from-primary-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 py-20">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>
            <UBadge color="primary" variant="soft" class="mb-4">
              Осенняя распродажа -30%
            </UBadge>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Лучшая техника 
              <span class="text-primary-600">Apple</span> 
              по лучшим ценам
            </h1>
            <p class="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Официальная гарантия, быстрая доставка и лучший сервис. 
              Более 10 000 довольных клиентов по всей России.
            </p>
            <div class="flex flex-wrap gap-4">
              <UButton size="xl" color="primary">В каталог</UButton>
              <UButton size="xl" variant="outline">Узнать больше</UButton>
            </div>

            <div class="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">10k+</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">Клиентов</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">50+</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">Городов</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">99%</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">Довольных</p>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <div class="absolute inset-0 bg-linear-to-r from-primary-400 to-blue-400 rounded-3xl blur-3xl opacity-20"></div>
            <img 
              src="/images/apple_gajets.webp" 
              alt="Apple Products"
              class="relative rounded-2xl shadow-2xl w-full object-cover"
            />
          </div>
          
        </div>
      </div>
    </section>

    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <UBadge color="primary" variant="soft">Категории</UBadge>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2">
            Выбери свою технику
          </h2>
          <p class="text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Оригинальная продукция Apple с гарантией от официального дилера
          </p>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <UCard v-for="category in categories" :key="category.title" class="text-center group cursor-pointer hover:shadow-lg transition-shadow">
            <div class="w-24 h-24 mx-auto mb-4 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform text-5xl">
                {{ category.avatar }}
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {{ category.title }}
            </h3>
            <p class="text-gray-500 dark:text-gray-400 text-sm">
              {{ category.description }}
            </p>
          </UCard>
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50 dark:bg-gray-800">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center mb-8">
          <div>
            <UBadge color="primary" variant="soft">Хиты продаж</UBadge>
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              Популярные товары
            </h2>
          </div>
          <UButton variant="ghost" trailing-icon="i-lucide-arrow-right">
            Все товары
          </UButton>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <UCard v-for="product in products" :key="product.title" class="group">
            <div class="relative overflow-hidden rounded-lg mb-4 bg-gray-100 dark:bg-gray-700 aspect-square flex items-center justify-center">
              <img 
                :src="product.image" 
                :alt="product.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <UBadge v-if="product.badge" :color="product.badgeColor" variant="solid" class="absolute top-2 right-2">
                {{ product.badge }}
              </UBadge>
            </div>
            <h3 class="font-semibold text-gray-900 dark:text-white text-lg mb-1">
              {{ product.title }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {{ product.description }}
            </p>
            <div class="flex items-center justify-between mt-3">
              <span class="text-xl font-bold text-primary-600 dark:text-primary-400">
                {{ product.price }}
              </span>
              <UButton size="sm" color="primary" variant="soft" icon="i-lucide-shopping-cart">
                Купить
              </UButton>
            </div>
          </UCard>
        </div>
      </div>
    </section>

    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div>
            <UBadge color="primary" variant="soft">Почему мы?</UBadge>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-6">
              Наши преимущества
            </h2>
            <div class="space-y-4">
              <div v-for="advantage in advantages" :key="advantage.title" class="flex gap-3">
                <div class="w-6 h-6 text-primary-500 shrink-0 mt-1">
                  <i-lucide-check-circle class="w-5 h-5" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 dark:text-white">{{ advantage.title }}</h3>
                  <p class="text-gray-500 dark:text-gray-400 text-sm">{{ advantage.description }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <img 
              src="/images/Apple-Store.jpg" 
              alt="Store"
              class="rounded-xl shadow-md w-full h-48 object-cover"
            />
            <img 
              src="/images/apple_delivery.jpg" 
              alt="Delivery"
              class="rounded-xl shadow-md w-full h-48 object-cover mt-8"
            />
            <img 
              src="/images/apple-support.jpeg" 
              alt="Support"
              class="rounded-xl shadow-md w-full h-48 object-cover"
            />
            <img 
              src="/images/apple-produts.jpg" 
              alt="Quality"
              class="rounded-xl shadow-md w-full h-48 object-cover mt-8"
            />
          </div>
          
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50 dark:bg-gray-800">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <UBadge color="primary" variant="soft">Отзывы</UBadge>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2">
            Что говорят клиенты
          </h2>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <UCard v-for="review in reviews" :key="review.name">
            <div class="flex items-center gap-3 mb-3">
              <img 
                :src="review.avatar" 
                :alt="review.name"
                class="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-white">{{ review.name }}</h4>
                <div class="flex gap-0.5">
                  <i-lucide-star v-for="i in 5" :key="i" class="w-4 h-4" :class="i <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'" />
                </div>
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">
              "{{ review.text }}"
            </p>
          </UCard>
        </div>
      </div>
    </section>

    <section class="py-16 bg-primary-600 dark:bg-primary-700">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          Готовы сделать покупку?
        </h2>
        <p class="text-primary-100 mb-8 max-w-2xl mx-auto">
          Оставьте заявку и получите персональную скидку 10% на первый заказ
        </p>
        <UButton size="xl" color="white" class="text-primary-600">
          Заказать звонок
        </UButton>
      </div>
    </section>

  </div>
</template>

<script setup>
const categories = [
  {
    title: 'iPhone',
    description: 'Смартфоны нового поколения',
    icon: 'i-lucide-smartphone',
    avatar: '📱', 
    isEmoji: true
  },
  {
    title: 'MacBook',
    description: 'Мощные ноутбуки для работы',
    icon: 'i-lucide-laptop',
    avatar: '💻', 
    isEmoji: true
  },
  {
    title: 'Apple Watch',
    description: 'Умные часы для спорта',
    icon: 'i-lucide-watch',
    avatar: '⌚️', 
    isEmoji: true
  },
  {
    title: 'Аксессуары',
    description: 'Наушники, чехлы и другое',
    icon: 'i-lucide-headphones',
    avatar: '🎧', 
    isEmoji: true
  }
]

const products = [
  {
    title: 'iPhone 15 Pro',
    description: 'Титановый корпус, A17 Pro',
    price: '99 990 ₽',
    image: '/images/IPhone_15_pro.jpg',
    badge: 'NEW',
    badgeColor: 'red'
  },
  {
    title: 'MacBook Pro 14"',
    description: 'M3 Pro, 18GB RAM',
    price: '199 990 ₽',
    image: '/images/macbook-pro-14-1.webp',
    badge: '-20%',
    badgeColor: 'neutral'
  },
  {
    title: 'Apple Watch S9',
    description: 'Всегда активный дисплей',
    price: '39 990 ₽',
    image: '/images/apple-watch.webp',
    badge: null,
    badgeColor: null
  },
  {
    title: 'AirPods Pro 2',
    description: 'Шумоподавление, USB-C',
    price: '24 990 ₽',
    image: '/images/airpods2pro.webp',
    badge: 'HOT',
    badgeColor: 'neutral'
  }
]

const advantages = [
  {
    title: 'Официальная гарантия',
    description: '1 год гарантии от производителя на все товары'
  },
  {
    title: 'Бесплатная доставка',
    description: 'При заказе от 50 000 ₽ доставка бесплатно'
  },
  {
    title: 'Поддержка 24/7',
    description: 'Наши менеджеры всегда готовы помочь вам'
  }
]

const reviews = [
  {
    name: 'Анна Иванова',
    rating: 5,
    text: 'Отличный магазин! Заказала iPhone, привезли на следующий день. Все в идеальном состоянии.',
    avatar: 'https://placehold.co/60x60/2563EB/FFFFFF/png?text=А'
  },
  {
    name: 'Дмитрий Петров',
    rating: 5,
    text: 'Большой выбор MacBook, помогли с выбором конфигурации. Цены приятно удивили.',
    avatar: 'https://placehold.co/60x60/3B82F6/FFFFFF/png?text=Д'
  },
  {
    name: 'Елена Смирнова',
    rating: 4,
    text: 'Купила Apple Watch в подарок. Быстрая доставка, хорошая упаковка. Спасибо!',
    avatar: 'https://placehold.co/60x60/60A5FA/FFFFFF/png?text=Е'
  }
]

definePageMeta({
  auth: false 
})
</script>