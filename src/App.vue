<template>
  <div class="min-h-screen flex flex-col" :class="{
    'font-battambang': currentLanguage.code === 'km',
    'font-noto-sans-sc': currentLanguage.code === 'zh'
  }">
    <!-- Sticky Navigation Bar - Hide on Login and Register pages -->
    <MainNavbar v-if="route.path !== '/login' && route.path !== '/register'" />

    <!-- Main Content Area with Router View -->
    <main class="flex-grow bg-white dark:bg-gray-900">
      <router-view v-slot="{ Component, route }">
        <component :is="Component" :key="route.path" />
      </router-view>
    </main>

    <!-- Full-width Footer - Hide on Shop, Product Detail, Login, and Register pages -->
    <MainFooter
      v-if="route.path !== '/shop' && !route.path.startsWith('/product/') && route.path !== '/login' && route.path !== '/register'" />

    <!-- Scroll to Top Button - Available on all pages -->
    <button v-if="showScrollToTop" @click="scrollToTop"
      class="fixed bottom-8 left-8 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 z-40"
      aria-label="Scroll to top">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>

    <!-- AI Assistant - Available on all pages -->
    <AIAssistant />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from './composables/useI18n'
import MainNavbar from './components/MainNavbar.vue'
import MainFooter from './components/MainFooter.vue'
import AIAssistant from './components/AIAssistant.vue'

const route = useRoute()
const { currentLanguage } = useI18n()

// Scroll to top button visibility
const showScrollToTop = ref(false)

const handleScroll = () => {
  // Show button when user scrolls down more than 300px
  showScrollToTop.value = window.scrollY > 300
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // Check initial scroll position
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
