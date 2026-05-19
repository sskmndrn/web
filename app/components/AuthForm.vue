<template>
  <div class="w-full max-w-md mx-auto">

    <div class="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl mb-6">
      <button
        @click="mode = 'login'"
        :class="[
          'flex-1 py-2 px-4 rounded-lg font-medium transition-all',
          mode === 'login'
            ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
        ]"
      >
        Вход
      </button>
      <button
        @click="mode = 'register'"
        :class="[
          'flex-1 py-2 px-4 rounded-lg font-medium transition-all',
          mode === 'register'
            ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
        ]"
      >
        Регистрация
      </button>
    </div>

    
    <form v-if="mode === 'login'" @submit.prevent="handleLogin" class="space-y-5">
      
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Email
        </label>
        <input
          v-model="loginForm.email"
          type="email"
          @input="validateLoginField('email')"
          @focus="focusedField = 'email'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'email' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            loginErrors.email && loginForm.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600',
            !loginErrors.email && loginForm.email ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="ivan@example.com"
        />
        <p v-if="loginErrors.email" class="text-xs text-red-500 mt-1">{{ loginErrors.email }}</p>
        <p v-else-if="loginForm.email && !loginErrors.email" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

     
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Пароль
        </label>
        <input
          v-model="loginForm.password"
          type="password"
          @input="validateLoginField('password')"
          @focus="focusedField = 'password'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'password' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            loginErrors.password && loginForm.password ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
            !loginErrors.password && loginForm.password ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="Минимум 6 символов"
        />
        <p v-if="loginErrors.password" class="text-xs text-red-500 mt-1">{{ loginErrors.password }}</p>
        <p v-else-if="loginForm.password && !loginErrors.password" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

      <UButton type="submit" block color="primary" size="lg">
        Войти
      </UButton>
    </form>

    <form v-else @submit.prevent="handleRegister" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Имя
        </label>
        <input
          v-model="registerForm.firstName"
          @input="validateRegisterField('firstName')"
          @focus="focusedField = 'firstName'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'firstName' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            registerErrors.firstName && registerForm.firstName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
            !registerErrors.firstName && registerForm.firstName ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="Иван"
        />
        <p v-if="registerErrors.firstName" class="text-xs text-red-500 mt-1">{{ registerErrors.firstName }}</p>
        <p v-else-if="registerForm.firstName && !registerErrors.firstName" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Фамилия
        </label>
        <input
          v-model="registerForm.lastName"
          @input="validateRegisterField('lastName')"
          @focus="focusedField = 'lastName'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'lastName' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            registerErrors.lastName && registerForm.lastName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
            !registerErrors.lastName && registerForm.lastName ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="Иванов"
        />
        <p v-if="registerErrors.lastName" class="text-xs text-red-500 mt-1">{{ registerErrors.lastName }}</p>
        <p v-else-if="registerForm.lastName && !registerErrors.lastName" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Email
        </label>
        <input
          v-model="registerForm.email"
          @input="validateRegisterField('email')"
          @focus="focusedField = 'email'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'email' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            registerErrors.email && registerForm.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
            !registerErrors.email && registerForm.email ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="ivan@example.com"
        />
        <p v-if="registerErrors.email" class="text-xs text-red-500 mt-1">{{ registerErrors.email }}</p>
        <p v-else-if="registerForm.email && !registerErrors.email" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Телефон
        </label>
        <input
          v-model="registerForm.phone"
          @input="validateRegisterField('phone')"
          @focus="focusedField = 'phone'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'phone' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            registerErrors.phone && registerForm.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
            !registerErrors.phone && registerForm.phone ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="+7 (999) 123-45-67"
        />
        <p v-if="registerErrors.phone" class="text-xs text-red-500 mt-1">{{ registerErrors.phone }}</p>
        <p v-else-if="registerForm.phone && !registerErrors.phone" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Пароль
        </label>
        <input
          v-model="registerForm.password"
          type="password"
          @input="validateRegisterField('password')"
          @focus="focusedField = 'password'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'password' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            registerErrors.password && registerForm.password ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
            !registerErrors.password && registerForm.password ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="Минимум 6 символов"
        />
        <p v-if="registerErrors.password" class="text-xs text-red-500 mt-1">{{ registerErrors.password }}</p>
        <p v-else-if="registerForm.password && !registerErrors.password" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Подтверждение пароля
        </label>
        <input
          v-model="registerForm.confirmPassword"
          type="password"
          @input="validateRegisterField('confirmPassword')"
          @focus="focusedField = 'confirmPassword'"
          @blur="focusedField = null"
          :class="[
            'w-full px-4 py-2 rounded-lg border transition-all outline-none',
            focusedField === 'confirmPassword' ? 'ring-2 ring-primary-500 border-primary-500' : '',
            registerErrors.confirmPassword && registerForm.confirmPassword ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : '',
            !registerErrors.confirmPassword && registerForm.confirmPassword ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : ''
          ]"
          placeholder="Повторите пароль"
        />
        <p v-if="registerErrors.confirmPassword" class="text-xs text-red-500 mt-1">{{ registerErrors.confirmPassword }}</p>
        <p v-else-if="registerForm.confirmPassword && !registerErrors.confirmPassword" class="text-xs text-green-500 mt-1">✓ Поле заполнено верно</p>
      </div>

      <UButton type="submit" block color="primary" size="lg">
        Зарегистрироваться
      </UButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useAuthValidation } from '~/composables/useAuthValidation'
import { navigateTo } from '#app'

const { validateName, validateEmail, validatePhone, validatePassword, validateConfirmPassword, validateRegisterForm, validateLoginForm } = useAuthValidation()

const mode = ref<'login' | 'register'>('login')
const focusedField = ref<string | null>(null)

const loginForm = reactive({
  email: '',
  password: ''
})

const loginErrors = reactive({
  email: null as string | null,
  password: null as string | null
})

const registerForm = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

const registerErrors = reactive({
  firstName: null as string | null,
  lastName: null as string | null,
  email: null as string | null,
  phone: null as string | null,
  password: null as string | null,
  confirmPassword: null as string | null
})

const validateLoginField = (field: 'email' | 'password') => {
  if (field === 'email') {
    const result = validateEmail(loginForm.email)
    loginErrors.email = result.errorMessage
  } else if (field === 'password') {
    const result = validatePassword(loginForm.password)
    loginErrors.password = result.errorMessage
  }
}

const validateRegisterField = (field: keyof typeof registerErrors) => {
  switch (field) {
    case 'firstName':
      const firstNameResult = validateName(registerForm.firstName, 'Имя')
      registerErrors.firstName = firstNameResult.errorMessage
      break
    case 'lastName':
      const lastNameResult = validateName(registerForm.lastName, 'Фамилия')
      registerErrors.lastName = lastNameResult.errorMessage
      break
    case 'email':
      const emailResult = validateEmail(registerForm.email)
      registerErrors.email = emailResult.errorMessage
      break
    case 'phone':
      const phoneResult = validatePhone(registerForm.phone)
      registerErrors.phone = phoneResult.errorMessage
      break
    case 'password':
      const passwordResult = validatePassword(registerForm.password)
      registerErrors.password = passwordResult.errorMessage
      if (registerForm.confirmPassword) {
        const confirmResult = validateConfirmPassword(registerForm.password, registerForm.confirmPassword)
        registerErrors.confirmPassword = confirmResult.errorMessage
      }
      break
    case 'confirmPassword':
      const confirmResult = validateConfirmPassword(registerForm.password, registerForm.confirmPassword)
      registerErrors.confirmPassword = confirmResult.errorMessage
      break
  }
}

const handleLogin = async () => {
  validateLoginField('email')
  validateLoginField('password')
  
  const result = validateLoginForm(loginForm)
  
  if (!result.isValid) {
    alert('Пожалуйста, исправьте ошибки в форме')
    return
  }

  try {
    const response = await $fetch('/api/login', {
      method: 'POST',
      body: {
        email: loginForm.email,
        password: loginForm.password
      }
    }) as any  // ← добавьте as any

    console.log('Вход выполнен:', response)
    
    // Сохраняем данные пользователя
    localStorage.setItem('user', JSON.stringify(response.user))
    // Вызываем событие, чтобы обновить другие компоненты
    window.dispatchEvent(new CustomEvent('user-login', { 
    detail: response.user 
    }))
    alert(`Добро пожаловать, ${response.user.first_name}!`)
    await navigateTo('/')
    // Очищаем форму
    loginForm.email = ''
    loginForm.password = ''
    
  } catch (error: any) {
    console.error('Ошибка входа:', error)
    alert(error.data?.statusMessage || 'Ошибка при входе. Попробуйте позже.')
  }
}


const handleRegister = async () => {
  validateRegisterField('firstName')
  validateRegisterField('lastName')
  validateRegisterField('email')
  validateRegisterField('phone')
  validateRegisterField('password')
  validateRegisterField('confirmPassword')
  
  const result = validateRegisterForm(registerForm)
  if (!result.isValid) {  // ← изменено условие на if (!result.isValid)
    alert('Пожалуйста, исправьте ошибки в форме')
    return  // ← добавьте return
  }

  // ↓↓↓ ВСЁ ЭТО НОВЫЙ КОД (отправка на сервер) ↓↓↓
  try {
    // Отправляем данные на сервер
    const response = await $fetch('/api/register', {
      method: 'POST',
      body: {
        firstName: registerForm.firstName,
        lastName: registerForm.lastName,
        email: registerForm.email,
        phone: registerForm.phone,
        password: registerForm.password
      }
    })

    console.log('Регистрация успешна:', response)
    alert('Регистрация успешна! Теперь вы можете войти.')
    
    // Очищаем форму и переключаемся на вход
    mode.value = 'login'
    Object.assign(registerForm, {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    })
    
  } catch (error: any) {
    console.error('Ошибка регистрации:', error)
    alert(error.data?.statusMessage || 'Ошибка при регистрации. Попробуйте позже.')
  }
}
</script>