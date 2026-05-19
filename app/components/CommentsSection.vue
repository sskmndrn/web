<template>
  <div class="comments-section">
    <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
      💬 Комментарии ({{ comments.length }})
    </h2>
    
    <div v-if="user" class="mb-8">
      <textarea
        v-model="newComment"
        @keydown.ctrl.enter="addComment"
        placeholder="Напишите комментарий... (Ctrl+Enter для отправки)"
        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition"
        rows="3"
      ></textarea>
      <div class="flex justify-end mt-3">
        <button
          @click="addComment"
          :disabled="!newComment.trim() || isSending"
          class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          {{ isSending ? 'Отправка...' : 'Отправить' }}
        </button>
      </div>
    </div>
    
    <div v-else class="mb-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl text-center border border-gray-200 dark:border-gray-700">
      <p class="text-gray-600 dark:text-gray-400">Войдите, чтобы оставить комментарий</p>
      <NuxtLink to="/login" class="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block">
        Войти →
      </NuxtLink>
    </div>
    
    <div v-if="loading" class="text-center py-8">
      <div class="inline-block w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
      <p class="text-gray-500 mt-2">Загрузка комментариев...</p>
    </div>
    
    <div v-else-if="comments.length === 0" class="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
      <span class="text-5xl mb-3 block">💬</span>
      <p class="text-gray-500 dark:text-gray-400">Пока нет комментариев. Будьте первым!</p>
    </div>
    
    <div v-else class="space-y-4">
      <div
        v-for="comment in comments"
        :key="comment.id"
        class="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
      >
        <div class="flex justify-between items-start mb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
              {{ (comment.user_name || 'А').charAt(0).toUpperCase() }}
            </div>
            <div>
              <span class="font-semibold text-gray-900 dark:text-white">
                {{ comment.user_name || 'Аноним' }}
              </span>
              <span class="text-xs text-gray-500 dark:text-gray-400 ml-2">
                {{ formatDate(comment.created_at) }}
              </span>
            </div>
          </div>
          
          <div class="flex gap-2">
            <button
              @click="vote(comment.id, 'like')"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
              :class="{ 'bg-green-100 dark:bg-green-900/30 font-semibold': comment.user_vote === 'like' }"
            >
              👍 {{ comment.likes || 0 }}
            </button>
            <button
              @click="vote(comment.id, 'dislike')"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              :class="{ 'bg-red-100 dark:bg-red-900/30 font-semibold': comment.user_vote === 'dislike' }"
            >
              👎 {{ comment.dislikes || 0 }}
            </button>
          </div>
        </div>
        <p class="text-gray-700 dark:text-gray-300 ml-13 leading-relaxed">{{ comment.content }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Comment {
  id: number
  user_id: number
  user_name: string
  content: string
  likes: number
  dislikes: number
  created_at: string
  user_vote: 'like' | 'dislike' | null
}

const user = ref<any>(null)
const comments = ref<Comment[]>([])
const newComment = ref('')
const loading = ref(false)
const isSending = ref(false)

let ws: WebSocket | null = null

const formatDate = (date: string) => {
  if (!date) return 'недавно'
  const d = new Date(date)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return 'только что'
  if (minutes < 60) return `${minutes} мин назад`
  if (hours < 24) return `${hours} ч назад`
  if (days < 7) return `${days} дн назад`
  
  return d.toLocaleDateString('ru-RU')
}

const connectWebSocket = () => {
  if (ws && ws.readyState === WebSocket.OPEN) return
  
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  const wsUrl = `${protocol}//${window.location.host}/ws`
  
  console.log('🔌 Подключение к WebSocket:', wsUrl)
  ws = new WebSocket(wsUrl)
  
  ws.onopen = () => {
    console.log('✅ WebSocket подключен')
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'auth', userId: userData.id }))
      }
    }
  }
  
  ws.onmessage = (event) => {
    console.log('📨 ПРИШЛО СООБЩЕНИЕ ОТ СЕРВЕРА:', event.data)
    try {
      const data = JSON.parse(event.data)
      console.log('📨 Тип сообщения:', data.type)
      
      if (data.type === 'comments_list') {
        comments.value = data.comments || []
        loading.value = false
        console.log(`Загружено ${comments.value.length} комментариев`)
      }
      
      if (data.type === 'comment_added') {
        console.log('🆕 Новый комментарий!', data.comment)
        comments.value.unshift(data.comment)
        isSending.value = false
      }
      
      if (data.type === 'vote_updated') {
        console.log('👍 Обновление голоса!', data)
        const comment = comments.value.find(c => c.id === data.commentId)
        if (comment) {
          comment.likes = data.likes
          comment.dislikes = data.dislikes
          comment.user_vote = data.userVote
          console.log(`Комментарий ${data.commentId}: лайки=${data.likes}, дизлайки=${data.dislikes}`)
        }
      }
      
      if (data.type === 'error') {
        console.error('Ошибка от сервера:', data.error)
        alert(data.error)
        isSending.value = false
      }
      
      if (data.type === 'auth_success') {
        console.log('✅ Auth успешен, загружаем комментарии')
        loadComments()
      }
    } catch (err) {
      console.error('Ошибка обработки сообщения:', err)
    }
  }
  
  ws.onerror = (error) => {
    console.error('❌ WebSocket ошибка:', error)
  }
  
  ws.onclose = () => {
    console.log('🔌 WebSocket отключен, переподключение...')
    setTimeout(connectWebSocket, 3000)
  }
}

const loadComments = () => {
  if (ws && ws.readyState === WebSocket.OPEN) {
    loading.value = true
    console.log('Запрашиваем комментарии...')
    ws.send(JSON.stringify({ type: 'get_comments' }))
  } else {
    console.log('WebSocket не подключен, нельзя загрузить комментарии')
  }
}

const addComment = () => {
  console.log('addComment вызван')
  if (!newComment.value.trim() || !user.value) {
    console.log('Нет текста или пользователя')
    return
  }
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    alert('WebSocket не подключен')
    return
  }
  
  isSending.value = true
  const message = {
    type: 'new_comment',
    content: newComment.value,
    userName: `${user.value.first_name} ${user.value.last_name}`
  }
  console.log('📤 Отправляем комментарий:', message)
  ws.send(JSON.stringify(message))
  newComment.value = ''
}

const vote = (commentId: number, voteType: 'like' | 'dislike') => {
  console.log(`vote вызван: commentId=${commentId}, voteType=${voteType}`)
  if (!user.value) {
    alert('Войдите, чтобы голосовать')
    return
  }
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    alert('WebSocket не подключен')
    return
  }
  const message = { type: 'vote', commentId, voteType }
  console.log('📤 Отправляем голос:', message)
  ws.send(JSON.stringify(message))
}

const getUser = () => {
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    user.value = JSON.parse(savedUser)
    console.log('Пользователь:', user.value.first_name)
  } else {
    console.log('Пользователь не авторизован')
  }
}

onMounted(() => {
  console.log('CommentsSection mounted')
  getUser()
  connectWebSocket()
})

onUnmounted(() => {
  if (ws) {
    ws.close()
  }
})
</script>