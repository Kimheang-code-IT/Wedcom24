<template>
  <Teleport to="body">
    <Transition name="search-dialog">
      <div v-if="show" class="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4"
        @click.self="close">
        <!-- Backdrop -->
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm" @click="close"></div>

        <!-- Search Dialog -->
        <div class="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-sm shadow-2xl">
          <!-- Search Input -->
          <div class="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-gray-700">
            <svg class="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input ref="searchInput" v-model="query" type="text" :placeholder="t('search.placeholder')"
              class="flex-1 text-lg outline-none placeholder-gray-400 dark:placeholder-gray-500 bg-transparent text-gray-900 dark:text-white"
              @keydown.esc="close" @keydown.down.prevent="navigateResults(1)" @keydown.up.prevent="navigateResults(-1)"
              @keydown.enter.prevent="selectResult" @input="performSearch" />
            <kbd
              class="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded">
              <span>Esc</span>
            </kbd>
          </div>

          <!-- Results -->
          <div v-if="query.length > 0" class="max-h-[60vh] overflow-y-auto">
            <!-- No Results -->
            <div v-if="filteredResults.length === 0"
              class="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
              <svg class="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-sm">{{ t('search.noResults') }}</p>
            </div>

            <!-- Results List -->
            <div v-else class="py-2">
              <div v-for="(result, index) in filteredResults" :key="`${result.type}-${result.id || index}`"
                @click="selectResult(result)"
                :class="[
                  'px-4 py-3 cursor-pointer transition-colors',
                  selectedIndex === index ? 'bg-primary/10 dark:bg-primary/20 border-l-2 border-primary' : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                ]">
                <div class="flex items-start gap-3">
                  <!-- Icon -->
                  <div :class="[
                    'flex-shrink-0 w-8 h-8 rounded flex items-center justify-center',
                    getIconClass(result.type)
                  ]">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="getIconPath(result.type)" />
                    </svg>
                  </div>
                  <!-- Content -->
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 mb-1">
                      <span class="font-semibold text-gray-900 dark:text-white">{{ result.title }}</span>
                      <span class="text-xs text-gray-500 dark:text-gray-400 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-sm">{{ result.type }}</span>
                    </div>
                    <p v-if="result.description" class="text-sm text-gray-600 dark:text-gray-300 line-clamp-1">{{ result.description }}</p>
                    <p v-if="result.path" class="text-xs text-gray-400 dark:text-gray-500 mt-1">{{ result.path }}</p>
                  </div>
                  <!-- Arrow -->
                  <svg class="w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State / Suggestions -->
          <div v-else class="px-6 py-12">
            <div class="text-center mb-6">
              <svg class="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">{{ t('search.startTyping') }}</p>
            </div>
            <!-- Quick Links -->
            <div class="grid grid-cols-2 gap-3">
              <button v-for="quickLink in quickLinks" :key="quickLink.path" @click="navigateTo(quickLink.path)"
                class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-sm border border-gray-200 dark:border-gray-600 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="quickLink.icon" />
                </svg>
                <span>{{ quickLink.title }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n.js'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const router = useRouter()
const { t } = useI18n()

const query = ref('')
const searchInput = ref(null)
const selectedIndex = ref(-1)

// Search data - pages, routes, and content
const searchData = ref([
  { id: 1, type: 'page', title: 'Home', description: 'Main homepage', path: '/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 2, type: 'page', title: 'Shop', description: 'Browse all products', path: '/shop', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
  { id: 3, type: 'page', title: 'About Me', description: 'Learn about Webcam24', path: '/services', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  { id: 4, type: 'page', title: 'Contact', description: 'Get in touch with us', path: '/contact', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { id: 5, type: 'action', title: 'Login', description: 'Sign in to your account', path: '/login', icon: 'M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1' },
  { id: 6, type: 'action', title: 'Register', description: 'Create a new account', path: '/register', icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' },
  { id: 7, type: 'action', title: 'My Orders', description: 'View your orders', path: '/order', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z' },
  { id: 8, type: 'action', title: 'Order History', description: 'View order history', path: '/order-history', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }
])

// Quick links for empty state
const quickLinks = computed(() => [
  { title: t('nav.home'), path: '/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { title: t('nav.shop'), path: '/shop', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
  { title: t('nav.aboutMe'), path: '/services', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  { title: t('nav.contact'), path: '/contact', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' }
])

// Filtered results
const filteredResults = computed(() => {
  if (!query.value.trim()) return []
  const searchTerm = query.value.toLowerCase().trim()
  return searchData.value.filter(item => {
    return item.title.toLowerCase().includes(searchTerm) ||
      item.description?.toLowerCase().includes(searchTerm) ||
      item.path?.toLowerCase().includes(searchTerm)
  })
})

// Methods
const performSearch = () => {
  selectedIndex.value = -1
}

const navigateResults = (direction) => {
  if (filteredResults.value.length === 0) return
  selectedIndex.value = Math.max(-1, Math.min(filteredResults.value.length - 1, selectedIndex.value + direction))
}

const selectResult = (result = null) => {
  const targetResult = result || (selectedIndex.value >= 0 ? filteredResults.value[selectedIndex.value] : null)
  if (targetResult) {
    close()
    router.push(targetResult.path)
  }
}

const navigateTo = (path) => {
  close()
  router.push(path)
}

const close = () => {
  emit('close')
  query.value = ''
  selectedIndex.value = -1
}

const getIconClass = (type) => {
  const classes = {
    page: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    action: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    product: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
  }
  return classes[type] || 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
}

const getIconPath = (type) => {
  const paths = {
    page: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    action: 'M13 10V3L4 14h7v7l9-11h-7z',
    product: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
  }
  return paths[type] || 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
}

// Focus input when dialog opens
watch(() => props.show, (newVal) => {
  if (newVal) {
    nextTick(() => {
      searchInput.value?.focus()
    })
  }
})

// Keyboard shortcut handler - handled by parent component
</script>

<style scoped>
.search-dialog-enter-active,
.search-dialog-leave-active {
  transition: opacity 0.2s ease;
}

.search-dialog-enter-active .bg-white,
.search-dialog-leave-active .bg-white,
.search-dialog-enter-active .dark\:bg-gray-800,
.search-dialog-leave-active .dark\:bg-gray-800 {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.search-dialog-enter-from,
.search-dialog-leave-to {
  opacity: 0;
}

.search-dialog-enter-from .bg-white,
.search-dialog-leave-to .bg-white,
.search-dialog-enter-from .dark\:bg-gray-800,
.search-dialog-leave-to .dark\:bg-gray-800 {
  transform: translateY(-10px);
  opacity: 0;
}
</style>

