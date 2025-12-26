<template>
  <div class="w-full bg-white dark:bg-gray-900 min-h-screen">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">{{ t('contact.title') }}</h1>
        <p class="text-base text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
          {{ t('contact.subtitle') }}
        </p>
      </div>

      <!-- Contact Panel -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <!-- Left Column: Contact Methods -->
        <div class="space-y-4">
          <!-- Email -->
          <div class="p-4 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 rounded-sm">
            <div class="flex items-start">
              <div class="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-sm mr-3 flex-shrink-0">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-sm text-gray-900 dark:text-white mb-1">{{ t('contact.email') }}</h3>
                <p class="text-blue-600 dark:text-blue-400 text-sm font-medium">{{ contactInfo.email }}</p>
              </div>
            </div>
          </div>

          <!-- Phone -->
          <div class="p-4 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 rounded-sm">
            <div class="flex items-start">
              <div class="bg-green-100 dark:bg-green-900/30 p-3 rounded-sm mr-3 flex-shrink-0">
                <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-sm text-gray-900 dark:text-white mb-1">{{ t('contact.phone') }}</h3>
                <p class="text-green-600 dark:text-green-400 text-sm font-medium">{{ contactInfo.phone }}</p>
              </div>
            </div>
          </div>

          <!-- Address -->
          <div class="p-4 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 rounded-sm">
            <div class="flex items-start">
              <div class="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-sm mr-3 flex-shrink-0">
                <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 class="font-bold text-sm text-gray-900 dark:text-white mb-1">{{ t('contact.address') }}</h3>
                <p class="text-gray-700 dark:text-gray-300 text-sm">{{ contactInfo.street }}</p>
                <p class="text-gray-700 dark:text-gray-300 text-sm">{{ contactInfo.city }}, {{ contactInfo.country }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Map -->
        <div class="p-4 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 rounded-sm">
          <div class="rounded-sm overflow-hidden h-[300px] border border-gray-200 dark:border-gray-700">
            <iframe :src="mapUrl" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"
              referrerpolicy="no-referrer-when-downgrade" class="w-full h-full"></iframe>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { contactInfo } from '../data/contact.js'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

// Generate Google Maps embed URL
const mapUrl = computed(() => {
  const address = `${contactInfo.street}, ${contactInfo.city}, ${contactInfo.country}`
  const encodedAddress = encodeURIComponent(address)
  // Using Google Maps embed without API key (simpler approach)
  return `https://www.google.com/maps?q=${encodedAddress}&output=embed&z=15`
})

const form = ref({
  name: '',
  email: '',
  message: ''
})

const handleSubmit = () => {
  console.log('Form submitted:', form.value)
  // In a real application, this would send the data to a backend API
  alert(t('contact.messageSuccess'))

  // Reset form
  form.value = {
    name: '',
    email: '',
    message: ''
  }
}
</script>
