<template>
  <!-- Service/Course Card Component -->
  <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
    <h3 class="text-xl font-bold text-gray-900 mb-3">{{ service.name }}</h3>
    <p class="text-gray-600 mb-4">{{ service.description }}</p>
    
    <!-- Key Points -->
    <ul class="space-y-2 mb-6">
      <li v-for="(point, index) in service.keyPoints" :key="index" class="flex items-start text-sm text-gray-700">
        <svg class="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        <span>{{ point }}</span>
      </li>
    </ul>

    <!-- Price/Label -->
    <div class="flex items-center justify-between border-t pt-4">
      <span class="text-primary font-bold text-lg">{{ service.price }}</span>
      <button class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors font-medium">
        Learn More
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  service: {
    type: Object,
    required: true
  }
})
</script>
