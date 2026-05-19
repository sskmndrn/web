<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center bg-linear-to-br from-primary-50 via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="container mx-auto px-4 py-20">
      <div class="max-w-2xl mx-auto text-center">
        
        <div class="relative mb-8">
          <div class="absolute inset-0 bg-linear-to-r from-primary-400 to-blue-400 rounded-full blur-3xl opacity-20"></div>
          <div class="relative">
            <h1 class="text-8xl md:text-9xl font-bold text-gray-900 dark:text-white mb-4">
              404
            </h1>
            <div class="text-6xl mb-4">
              🔍
            </div>
          </div>
        </div>
        
        <UBadge color="primary" variant="soft" class="mb-6">
          Страница не найдена
        </UBadge>
        
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Упс! Такой страницы нет
        </h2>
        
        <p class="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Возможно, вы перешли по неверной ссылке или страница была удалена.
        </p>

        <UButton to="/" size="xl" color="primary" icon="i-lucide-arrow-left" class="shadow-lg hover:shadow-xl transition-all">
          Вернуться на главную
        </UButton>

        <div class="mt-12 text-sm text-gray-400 dark:text-gray-600">
          <p>Но вы всегда можете вернуться домой 🏠</p>
        </div>
        
      </div>
    </div>
  </div>
</template>