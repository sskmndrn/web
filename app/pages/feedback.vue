<template>
  <div class="min-h-[calc(100vh-200px)] py-16 bg-linear-to-br from-primary-50 via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="container mx-auto px-4">
      <FeedbackForm />
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  auth: true  // или false, или не указывать
})
</script>