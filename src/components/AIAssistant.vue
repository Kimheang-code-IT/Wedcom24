<template>
  <div class="fixed bottom-6 right-6 z-50">
    <!-- Chat Window -->
    <Transition name="chat-window">
      <div v-if="isOpen"
        class="w-[420px] h-[620px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col mb-4 overflow-hidden">
        <!-- Header -->
        <div
          class="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-br from-primary via-primary-dark to-primary rounded-t-xl shadow-md">
          <div class="flex items-center gap-4">
            <div
              class="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center shadow-lg border-2 border-blue-100">
              <svg class="w-5 h-5 chatbot-icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <!-- Speech Bubble with Tail -->
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"
                  fill="#3B82F6" />
                <path d="M12 18 L8 22 L10 18 Z" fill="#3B82F6" />
                <!-- Smiley Face -->
                <circle cx="9" cy="9" r="1.5" fill="white" />
                <circle cx="15" cy="9" r="1.5" fill="white" />
                <path d="M9 13 Q12 15 15 13" stroke="white" stroke-width="1.5" stroke-linecap="round" fill="none" />
              </svg>
            </div>
            <div>
              <h3 class="text-white font-bold text-lg">{{ t('aiAssistant.title') }}</h3>
              <p class="text-white/90 text-sm font-medium">{{ t('aiAssistant.subtitle') }}</p>
            </div>
          </div>
          <button @click="toggleChat"
            class="text-white hover:text-white/80 transition-colors p-2 hover:bg-white/10 rounded-lg">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Messages -->
        <div ref="messagesContainer"
          class="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
          <!-- Welcome Message -->
          <div v-if="messages.length === 0" class="text-center py-6">
            <div
              class="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-2 border-blue-100 dark:border-blue-800">
              <svg class="w-10 h-10 chatbot-icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <!-- Speech Bubble with Tail -->
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"
                  fill="#3B82F6" />
                <path d="M12 18 L8 22 L10 18 Z" fill="#3B82F6" />
                <!-- Smiley Face -->
                <circle cx="9" cy="9" r="1.5" fill="white" />
                <circle cx="15" cy="9" r="1.5" fill="white" />
                <path d="M9 13 Q12 15 15 13" stroke="white" stroke-width="1.5" stroke-linecap="round" fill="none" />
              </svg>
            </div>
            <h4 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ t('aiAssistant.welcome') }}</h4>
            <p class="text-sm text-gray-600 dark:text-gray-300 mb-5 leading-relaxed max-w-sm mx-auto">{{
              t('aiAssistant.welcomeMessage') }}
            </p>
            <!-- Quick Questions -->
            <div class="space-y-3">
              <button v-for="question in quickQuestions" :key="question" @click="sendMessage(question)"
                class="w-full text-left px-5 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-primary hover:text-white rounded-xl border-2 border-gray-200 dark:border-gray-600 hover:border-primary transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-[1.02]">
                {{ question }}
              </button>
            </div>
          </div>

          <!-- Chat Messages -->
          <div v-for="(message, index) in messages" :key="index" class="flex items-end gap-2"
            :class="message.type === 'user' ? 'justify-end' : 'justify-start'">
            <!-- Bot Avatar -->
            <div v-if="message.type === 'assistant'"
              class="w-7 h-7 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 shadow-md border border-blue-100 dark:border-blue-800">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <!-- Speech Bubble with Tail -->
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"
                  fill="#3B82F6" />
                <path d="M12 18 L8 22 L10 18 Z" fill="#3B82F6" />
                <!-- Smiley Face -->
                <circle cx="9" cy="9" r="1" fill="white" />
                <circle cx="15" cy="9" r="1" fill="white" />
                <path d="M9 12 Q12 13.5 15 12" stroke="white" stroke-width="1" stroke-linecap="round" fill="none" />
              </svg>
            </div>
            <div :class="[
              'max-w-[75%] rounded-2xl px-4 py-3 shadow-sm',
              message.type === 'user'
                ? 'bg-gradient-to-br from-primary to-primary-dark text-white rounded-br-sm'
                : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 rounded-bl-sm'
            ]">
              <p class="text-sm leading-relaxed whitespace-pre-wrap">{{ message.text }}</p>
              <span :class="[
                'text-xs mt-2 block',
                message.type === 'user' ? 'text-white/70' : 'text-gray-400 dark:text-gray-400'
              ]">{{ formatTime(message.timestamp) }}</span>
            </div>
            <!-- User Avatar -->
            <div v-if="message.type === 'user'"
              class="w-7 h-7 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>

          <!-- Typing Indicator -->
          <div v-if="isTyping" class="flex items-end gap-2 justify-start">
            <div
              class="w-7 h-7 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 shadow-md border border-blue-100 dark:border-blue-800">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <!-- Speech Bubble with Tail -->
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"
                  fill="#3B82F6" />
                <path d="M12 18 L8 22 L10 18 Z" fill="#3B82F6" />
                <!-- Smiley Face -->
                <circle cx="9" cy="9" r="1" fill="white" />
                <circle cx="15" cy="9" r="1" fill="white" />
                <path d="M9 12 Q12 13.5 15 12" stroke="white" stroke-width="1" stroke-linecap="round" fill="none" />
              </svg>
            </div>
            <div
              class="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl rounded-bl-sm px-5 py-3 shadow-sm">
              <div class="flex gap-1.5">
                <div class="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style="animation-delay: 0s"></div>
                <div class="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                <div class="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Input Area -->
        <div class="p-5 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <form @submit.prevent="handleSendMessage" class="flex items-center gap-3">
            <input v-model="inputMessage" type="text" :placeholder="t('aiAssistant.placeholder')"
              class="flex-1 px-5 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-400 transition-all"
              :disabled="isTyping" />
            <button type="submit" :disabled="!inputMessage.trim() || isTyping"
              class="bg-gradient-to-br from-primary to-primary-dark text-white p-3 rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </Transition>

    <!-- Floating Button -->
    <button @click="toggleChat"
      class="flex items-center justify-center hover:scale-110 transition-all duration-300 robot-button">
      <svg v-if="!isOpen" class="w-12 h-12 chatbot-icon" fill="none" viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg">
        <!-- Speech Bubble with Tail -->
        <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"
          fill="#3B82F6" />
        <path d="M12 18 L8 22 L10 18 Z" fill="#3B82F6" />
        <!-- Smiley Face -->
        <circle cx="9" cy="9" r="1.5" fill="white" />
        <circle cx="15" cy="9" r="1.5" fill="white" />
        <path d="M9 13 Q12 15 15 13" stroke="white" stroke-width="1.5" stroke-linecap="round" fill="none" />
      </svg>
      <svg v-else class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const isOpen = ref(false)
const inputMessage = ref('')
const messages = ref([])
const isTyping = ref(false)
const messagesContainer = ref(null)

// Quick questions based on translations
const quickQuestions = computed(() => [
  t('aiAssistant.quickQuestion1'),
  t('aiAssistant.quickQuestion2'),
  t('aiAssistant.quickQuestion3'),
  t('aiAssistant.quickQuestion4')
])

const toggleChat = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    nextTick(() => {
      scrollToBottom()
    })
  }
}

const sendMessage = (text) => {
  if (!text.trim()) return
  inputMessage.value = text
  handleSendMessage()
}

const handleSendMessage = () => {
  if (!inputMessage.value.trim() || isTyping.value) return

  const userMessage = {
    type: 'user',
    text: inputMessage.value,
    timestamp: new Date()
  }
  messages.value.push(userMessage)
  const question = inputMessage.value
  inputMessage.value = ''

  // Simulate AI response
  isTyping.value = true
  nextTick(() => {
    scrollToBottom()
  })

  setTimeout(() => {
    const response = generateResponse(question)
    messages.value.push({
      type: 'assistant',
      text: response,
      timestamp: new Date()
    })
    isTyping.value = false
    nextTick(() => {
      scrollToBottom()
    })
  }, 1000 + Math.random() * 1000)
}

const generateResponse = (question) => {
  const lowerQuestion = question.toLowerCase()

  // Product related
  if (lowerQuestion.includes('product') || lowerQuestion.includes('item') || lowerQuestion.includes('buy')) {
    return t('aiAssistant.response.products')
  }

  // Order related
  if (lowerQuestion.includes('order') || lowerQuestion.includes('purchase') || lowerQuestion.includes('track')) {
    return t('aiAssistant.response.orders')
  }

  // Shipping related
  if (lowerQuestion.includes('shipping') || lowerQuestion.includes('delivery') || lowerQuestion.includes('ship')) {
    return t('aiAssistant.response.shipping')
  }

  // Payment related
  if (lowerQuestion.includes('payment') || lowerQuestion.includes('pay') || lowerQuestion.includes('price')) {
    return t('aiAssistant.response.payment')
  }

  // Return/Refund related
  if (lowerQuestion.includes('return') || lowerQuestion.includes('refund') || lowerQuestion.includes('exchange')) {
    return t('aiAssistant.response.returns')
  }

  // Default response
  return t('aiAssistant.response.default')
}

const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Watch for new messages to auto-scroll
watch(() => messages.value.length, () => {
  nextTick(() => {
    scrollToBottom()
  })
})
</script>

<style scoped>
.chat-window-enter-active,
.chat-window-leave-active {
  transition: all 0.3s ease;
}

.chat-window-enter-from,
.chat-window-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

@keyframes bounce {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}

/* 3D Animation for Chatbot Icon */
.chatbot-icon {
  animation: chatbot-float 3s ease-in-out infinite;
  transform-style: preserve-3d;
  perspective: 1000px;
}

.robot-button:hover .chatbot-icon {
  animation: chatbot-bounce 0.6s ease-in-out infinite;
}

@keyframes chatbot-float {

  0%,
  100% {
    transform: translateY(0px) rotateY(0deg) rotateX(0deg) scale(1);
  }

  25% {
    transform: translateY(-5px) rotateY(5deg) rotateX(2deg) scale(1.05);
  }

  50% {
    transform: translateY(-8px) rotateY(0deg) rotateX(0deg) scale(1.1);
  }

  75% {
    transform: translateY(-5px) rotateY(-5deg) rotateX(-2deg) scale(1.05);
  }
}

@keyframes chatbot-bounce {

  0%,
  100% {
    transform: translateY(0px) rotateY(0deg) scale(1);
  }

  50% {
    transform: translateY(-8px) rotateY(10deg) scale(1.15);
  }
}

/* Eye blink animation */
.chatbot-icon circle[fill="white"] {
  animation: blink 4s ease-in-out infinite;
}

@keyframes blink {

  0%,
  90%,
  100% {
    opacity: 1;
    transform: scaleY(1);
  }

  92%,
  98% {
    opacity: 0.3;
    transform: scaleY(0.1);
  }
}
</style>
