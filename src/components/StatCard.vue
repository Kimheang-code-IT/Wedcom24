<template>
  <!-- Large horizontal card for Shop Quality Products or Learn New Skills -->
  <div class="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
    <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ title }}</h3>
    <p class="text-gray-600 mb-4">{{ description }}</p>
    <div class="flex items-center justify-between">
      <span class="text-primary font-semibold text-lg">{{ highlight }}</span>
      <button class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors">
        {{ buttonText }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  highlight: {
    type: String,
    required: true
  },
  buttonText: {
    type: String,
    required: true
  }
})
</script>
