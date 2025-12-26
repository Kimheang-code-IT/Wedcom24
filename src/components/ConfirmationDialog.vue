<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="$emit('cancel')">
        <!-- Overlay -->
        <div class="absolute inset-0 bg-black/50" @click="$emit('cancel')"></div>
        
        <!-- Dialog -->
        <div class="relative bg-white dark:bg-gray-800 rounded-sm shadow-xl max-w-md w-full p-6 z-10">
          <!-- Icon -->
          <div class="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full"
            :class="{
              'bg-red-100 dark:bg-red-900/30': type === 'danger' || type === 'delete',
              'bg-yellow-100 dark:bg-yellow-900/30': type === 'warning',
              'bg-blue-100 dark:bg-blue-900/30': type === 'info' || type === 'confirm',
              'bg-green-100 dark:bg-green-900/30': type === 'success'
            }">
            <svg v-if="type === 'danger' || type === 'delete'" class="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <svg v-else-if="type === 'warning'" class="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <svg v-else-if="type === 'info' || type === 'confirm'" class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <svg v-else class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <!-- Title -->
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white text-center mb-2">
            {{ title }}
          </h3>

          <!-- Message -->
          <p class="text-sm text-gray-600 dark:text-gray-300 text-center mb-6">
            {{ message }}
          </p>

          <!-- Actions -->
          <div class="flex gap-3">
            <button @click="$emit('cancel')"
              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium">
              {{ cancelText }}
            </button>
            <button @click="$emit('confirm')"
              class="flex-1 px-4 py-2 rounded-sm font-medium transition-colors"
              :class="{
                'bg-red-600 hover:bg-red-700 text-white': type === 'danger' || type === 'delete',
                'bg-yellow-600 hover:bg-yellow-700 text-white': type === 'warning',
                'bg-blue-600 hover:bg-blue-700 text-white': type === 'info' || type === 'confirm',
                'bg-green-600 hover:bg-green-700 text-white': type === 'success',
                'bg-primary hover:bg-primary-dark text-white': !type
              }">
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'confirm',
    validator: (value) => ['confirm', 'delete', 'warning', 'danger', 'info', 'success'].includes(value)
  },
  confirmText: {
    type: String,
    default: 'Confirm'
  },
  cancelText: {
    type: String,
    default: 'Cancel'
  }
})

defineEmits(['confirm', 'cancel'])
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active > div:last-child {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-enter-from {
  opacity: 0;
}

.modal-enter-from > div:last-child {
  transform: scale(0.9);
  opacity: 0;
}

.modal-enter-to {
  opacity: 1;
}

.modal-enter-to > div:last-child {
  transform: scale(1);
  opacity: 1;
}

.modal-leave-from {
  opacity: 1;
}

.modal-leave-from > div:last-child {
  transform: scale(1);
  opacity: 1;
}

.modal-leave-to {
  opacity: 0;
}

.modal-leave-to > div:last-child {
  transform: scale(0.9);
  opacity: 0;
}
</style>

