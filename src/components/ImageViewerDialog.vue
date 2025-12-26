<template>
  <Teleport to="body">
    <Transition name="image-dialog">
      <div
        v-if="show"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm"
        @click.self="close"
      >
        <!-- Close Button -->
        <button
          @click="close"
          class="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 rounded-full p-2 hover:bg-black/70"
          aria-label="Close"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Image Container -->
        <div class="relative max-w-7xl w-full mx-4 max-h-[90vh] flex items-center justify-center">
          <!-- Image -->
          <div class="w-full h-full flex items-center justify-center">
            <img
              v-if="imageUrl"
              :src="imageUrl"
              :alt="productTitle || 'Product Image'"
              class="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
              @error="handleImageError"
            />
            <!-- Placeholder if no image -->
            <div v-else class="bg-gray-800 rounded-sm p-16 flex flex-col items-center justify-center max-w-md">
              <svg class="w-32 h-32 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="text-gray-400 text-lg font-medium">{{ t('productDetail.noImageAvailable') }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  imageUrl: {
    type: String,
    default: null
  },
  productTitle: {
    type: String,
    default: null
  },
  productPrice: {
    type: [Number, String],
    default: null
  }
})

const emit = defineEmits(['close'])

const imageError = ref(false)

const close = () => {
  emit('close')
  imageError.value = false
}

const handleImageError = () => {
  imageError.value = true
}

// Handle Escape key
const handleEscape = (e) => {
  if (e.key === 'Escape' && props.show) {
    close()
  }
}

// Watch for show changes to manage body scroll and event listeners
watch(() => props.show, (newValue) => {
  if (newValue) {
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleEscape)
    document.body.style.overflow = ''
  }
})

// Cleanup on unmount
onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.image-dialog-enter-active,
.image-dialog-leave-active {
  transition: opacity 0.3s ease;
}

.image-dialog-enter-active .max-w-7xl,
.image-dialog-leave-active .max-w-7xl {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.image-dialog-enter-from,
.image-dialog-leave-to {
  opacity: 0;
}

.image-dialog-enter-from .max-w-7xl,
.image-dialog-leave-to .max-w-7xl {
  transform: scale(0.9);
  opacity: 0;
}

.image-dialog-enter-to .max-w-7xl,
.image-dialog-leave-from .max-w-7xl {
  transform: scale(1);
  opacity: 1;
}
</style>

