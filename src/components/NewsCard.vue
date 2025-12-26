<template>
  <!-- News Card Component -->
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
    <!-- Image/Video Section -->
    <div class="relative w-full h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
      <!-- Video or Image -->
      <video
        v-if="news.mediaType === 'video' && news.mediaUrl"
        :src="news.mediaUrl"
        class="w-full h-full object-cover"
        muted
        loop
        @mouseenter="$event.target.play()"
        @mouseleave="$event.target.pause()"
      ></video>
      <img
        v-else-if="news.mediaType === 'image' && news.mediaUrl"
        :src="news.mediaUrl"
        :alt="news.title"
        class="w-full h-full object-cover"
      />
      <div v-else class="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-700">
        <svg class="w-16 h-16 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      
      <!-- Tag (top-left corner) -->
      <span :class="tagClass" class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md">
        {{ news.tag }}
      </span>
      
      <!-- Video Play Icon (if video) -->
      <div v-if="news.mediaType === 'video'" class="absolute inset-0 flex items-center justify-center">
        <div class="bg-white/20 backdrop-blur-sm rounded-full p-3">
          <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Content Section -->
    <div class="p-6">
      <!-- Date and Read Time with Calendar Icon -->
      <div class="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
        <svg class="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>{{ news.date }}</span>
        <span class="mx-2">·</span>
        <span>{{ news.readTime }}</span>
      </div>
      
      <!-- Title -->
      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">{{ news.title }}</h3>
      
      <!-- Description -->
      <p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{{ news.description }}</p>
      
      <!-- Read More Button -->
      <button class="text-primary font-semibold hover:text-primary-dark transition-colors flex items-center group">
        {{ t('newsCard.readMore') }}
        <svg class="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const props = defineProps({
  news: {
    type: Object,
    required: true
  }
})

const tagClass = computed(() => {
  const tagColors = {
    'Featured': 'bg-purple-600',
    'News': 'bg-blue-600',
    'Sale': 'bg-red-600',
    'Event': 'bg-green-600'
  }
  return tagColors[props.news.tag] || 'bg-gray-600'
})
</script>
