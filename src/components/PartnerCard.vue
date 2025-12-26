<template>
  <!-- Partner Card Component -->
  <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 flex items-center justify-center min-w-[280px] hover:border-primary hover:shadow-md transition-all duration-300">
    <!-- Placeholder Icon -->
    <div class="flex items-center gap-4 w-full justify-center">
      <svg class="w-12 h-12 text-gray-400 dark:text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
      <!-- Partner Name -->
      <span class="text-base font-medium text-gray-700 dark:text-gray-300 text-center whitespace-nowrap">{{ partner.name }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  partner: {
    type: Object,
    required: true
  }
})
</script>
