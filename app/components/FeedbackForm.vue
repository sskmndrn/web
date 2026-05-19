<template>
  <div class="w-full max-w-lg mx-auto">
    <UCard>
      <template #header>
        <div class="text-center">
          <div class="text-4xl mb-2">📬</div>
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            Обратная связь
          </h2>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Напишите нам, и мы свяжемся с вами
          </p>
        </div>
      </template>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Имя <span class="text-red-500">*</span>
          </label>
          <input
            v-model="form.name"
            type="text"
            @input="validateField('name')"
            @focus="focusedField = 'name'"
            @blur="focusedField = null"
            :class="[
              'w-full px-4 py-2 rounded-lg border transition-all outline-none',
              focusedField === 'name' ? 'ring-2 ring-primary-500 border-primary-500' : '',
              errors.name && form.name ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
              !errors.name && form.name ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
            ]"
            placeholder="Иван Иванов"
          />
          <p v-if="errors.name" class="text-xs text-red-500 mt-1">{{ errors.name }}</p>
          <p v-else-if="form.name && !errors.name" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            v-model="form.email"
            type="email"
            @input="validateField('email')"
            @focus="focusedField = 'email'"
            @blur="focusedField = null"
            :class="[
              'w-full px-4 py-2 rounded-lg border transition-all outline-none',
              focusedField === 'email' ? 'ring-2 ring-primary-500 border-primary-500' : '',
              errors.email && form.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
              !errors.email && form.email ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
            ]"
            placeholder="ivan@example.com"
          />
          <p v-if="errors.email" class="text-xs text-red-500 mt-1">{{ errors.email }}</p>
          <p v-else-if="form.email && !errors.email" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Телефон
          </label>
          <input
            v-model="form.phone"
            type="tel"
            @input="validateField('phone')"
            @focus="focusedField = 'phone'"
            @blur="focusedField = null"
            :class="[
              'w-full px-4 py-2 rounded-lg border transition-all outline-none',
              focusedField === 'phone' ? 'ring-2 ring-primary-500 border-primary-500' : '',
              errors.phone && form.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
              !errors.phone && form.phone ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
            ]"
            placeholder="+7 (999) 123-45-67"
          />
          <p v-if="errors.phone" class="text-xs text-red-500 mt-1">{{ errors.phone }}</p>
          <p v-else-if="form.phone && !errors.phone" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Сообщение <span class="text-red-500">*</span>
          </label>
          <textarea
            v-model="form.message"
            @input="validateField('message')"
            @focus="focusedField = 'message'"
            @blur="focusedField = null"
            :class="[
              'w-full px-4 py-2 rounded-lg border transition-all outline-none resize-none',
              focusedField === 'message' ? 'ring-2 ring-primary-500 border-primary-500' : '',
              errors.message && form.message ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
              !errors.message && form.message ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
            ]"
            rows="4"
            placeholder="Опишите ваш вопрос или пожелание..."
          />
          <p v-if="errors.message" class="text-xs text-red-500 mt-1">{{ errors.message }}</p>
          <p v-else-if="form.message && !errors.message" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
          <p class="text-xs text-gray-400 mt-1">Минимум 10 символов</p>
        </div>

        <UButton
          type="submit"
          block
          color="primary"
          size="lg"
          :loading="isLoading"
          :disabled="!isFormValid || isLoading"
        >
          {{ isLoading ? 'Отправка...' : 'Отправить сообщение' }}
        </UButton>

        <div v-if="submitMessage" :class="[
          'p-3 rounded-lg text-sm text-center',
          submitSuccess ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
        ]">
          {{ submitMessage }}
        </div>
      </form>

      <template #footer>
        <p class="text-xs text-gray-400 dark:text-gray-500 text-center">
          Поля, отмеченные <span class="text-red-500">*</span>, обязательны для заполнения
        </p>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

interface FormData {
  name: string
  email: string
  phone: string
  message: string
}

interface Errors {
  name: string | null
  email: string | null
  phone: string | null
  message: string | null
}

const form = reactive<FormData>({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const errors = reactive<Errors>({
  name: null,
  email: null,
  phone: null,
  message: null
})

const focusedField = ref<string | null>(null)
const isLoading = ref(false)
const submitMessage = ref('')
const submitSuccess = ref(false)

const validateField = (field: keyof FormData) => {
  switch (field) {
    case 'name':
      if (!form.name.trim()) {
        errors.name = 'Имя обязательно для заполнения'
      } else if (form.name.trim().length < 2) {
        errors.name = 'Имя должно содержать минимум 2 символа'
      } else if (!/^[A-Za-zА-Яа-я\s]+$/.test(form.name.trim())) {
        errors.name = 'Имя должно содержать только буквы'
      } else {
        errors.name = null
      }
      break
      
    case 'email':
      if (form.email && !/^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(form.email)) {
        errors.email = 'Введите корректный email'
      } else {
        errors.email = null
      }
      break
      
    case 'phone':
      if (form.phone) {
        const digitsOnly = form.phone.replace(/\D/g, '')
        if (digitsOnly.length < 10 || digitsOnly.length > 11) {
          errors.phone = 'Введите корректный номер телефона (10-11 цифр)'
        } else {
          errors.phone = null
        }
      } else {
        errors.phone = null
      }
      break
      
    case 'message':
      if (!form.message.trim()) {
        errors.message = 'Сообщение обязательно для заполнения'
      } else if (form.message.trim().length < 10) {
        errors.message = 'Сообщение должно содержать минимум 10 символов'
      } else {
        errors.message = null
      }
      break
  }
}

const isFormValid = computed(() => {
  return form.name.trim() && !errors.name && form.message.trim() && !errors.message && (!form.email || !errors.email) && (!form.phone || !errors.phone)
})

const handleSubmit = async () => {

  validateField('name')
  validateField('email')
  validateField('phone')
  validateField('message')
  
  if (!isFormValid.value) {
    submitMessage.value = 'Пожалуйста, исправьте ошибки в форме'
    submitSuccess.value = false
    setTimeout(() => {
      submitMessage.value = ''
    }, 3000)
    return
  }
  
  isLoading.value = true
  submitMessage.value = ''
  
  try {
    const response = await $fetch('/api/feedback', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        email: form.email || null,
        phone: form.phone || null,
        message: form.message.trim()
      }
    })
    
    if (response.success) {
      submitSuccess.value = true
      submitMessage.value = response.message
      
      form.name = ''
      form.email = ''
      form.phone = ''
      form.message = ''
      
      errors.name = null
      errors.email = null
      errors.phone = null
      errors.message = null
    } else {
      submitSuccess.value = false
      submitMessage.value = response.message
    }
  } catch (error) {
    submitSuccess.value = false
    submitMessage.value = 'Ошибка соединения. Пожалуйста, попробуйте позже.'
  } finally {
    isLoading.value = false
    setTimeout(() => {
      submitMessage.value = ''
    }, 5000)
  }
}
</script>