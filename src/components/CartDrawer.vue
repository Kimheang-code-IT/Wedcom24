<template>
  <!-- Overlay -->
  <Teleport to="body">
    <Transition name="drawer-overlay">
      <div v-if="show" class="fixed inset-0 bg-black/50 z-50" @click="$emit('close')"></div>
    </Transition>

    <!-- Drawer -->
    <Transition name="drawer">
      <div v-if="show"
        class="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-xl z-50 flex flex-col">
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ t('nav.cart') }}</h2>
          <button @click="$emit('close')"
            class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-sm transition-colors">
            <svg class="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Cart Items -->
        <div class="flex-1 overflow-y-auto p-4">
          <div v-if="cartItems.length === 0" class="flex flex-col items-center justify-center h-full text-center">
            <svg class="w-24 h-24 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor"
              viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p class="text-gray-500 dark:text-gray-400 text-lg font-medium mb-2">{{ t('order.emptyCart') }}</p>
            <p class="text-gray-400 dark:text-gray-500 text-sm">{{ t('order.emptyCartMessage') }}</p>
          </div>

          <div v-else class="space-y-4">
            <div v-for="(item, index) in cartItems" :key="`${item.id}-${index}`"
              class="flex gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <!-- Product Image -->
              <div
                class="w-20 h-20 bg-gray-200 dark:bg-gray-600 rounded-sm flex items-center justify-center flex-shrink-0">
                <svg v-if="!item.image" class="w-10 h-10 text-gray-400 dark:text-gray-500" fill="none"
                  stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <img v-else :src="item.image" :alt="item.title" class="w-full h-full object-cover rounded-sm" />
              </div>

              <!-- Product Info -->
              <div class="flex-1 min-w-0">
                <h3 class="font-semibold text-gray-900 dark:text-white mb-1 truncate">{{ item.title }}</h3>
                <div class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-2">
                  <span v-if="item.color">{{ t('order.color') }}: {{ item.color }}</span>
                  <span v-if="item.size">{{ t('order.size') }}: {{ item.size }}</span>
                </div>
                <p class="text-primary font-semibold">${{ (item.price * item.quantity).toFixed(2) }}</p>
              </div>

              <!-- Quantity Controls & Remove -->
              <div class="flex flex-col items-end gap-2">
                <button @click="removeFromCart(index)"
                  class="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-sm transition-colors">
                  <svg class="w-4 h-4 text-red-600 dark:text-red-400" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
                <div class="flex items-center gap-2">
                  <button @click="updateQuantity(index, item.quantity - 1)"
                    class="w-8 h-8 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                    </svg>
                  </button>
                  <span class="w-12 text-center font-semibold text-gray-900 dark:text-white">{{ item.quantity }}</span>
                  <button @click="updateQuantity(index, item.quantity + 1)"
                    class="w-8 h-8 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer with Total and Checkout -->
        <div v-if="cartItems.length > 0" class="border-t border-gray-200 dark:border-gray-700 p-4 space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-lg font-semibold text-gray-900 dark:text-white">{{ t('order.total') }}:</span>
            <span class="text-xl font-bold text-primary">${{ cartTotal.toFixed(2) }}</span>
          </div>
          <button @click="$emit('checkout')"
            class="block w-full text-center px-4 py-3 bg-primary text-white rounded-sm hover:bg-primary-dark transition-colors font-medium">
            {{ t('order.checkout') }}
          </button>
          <button @click="goToShop(); $emit('close')"
            class="block w-full text-center px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium">
            {{ t('order.continueShopping') }}
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '../composables/useCart.js'
import { useI18n } from '../composables/useI18n.js'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'checkout'])

const router = useRouter()
const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart()
const { t } = useI18n()

const goToShop = () => {
  router.push('/shop')
}
</script>

<style scoped>
/* Drawer Overlay Transition */
.drawer-overlay-enter-active,
.drawer-overlay-leave-active {
  transition: opacity 0.3s ease;
}

.drawer-overlay-enter-from,
.drawer-overlay-leave-to {
  opacity: 0;
}

/* Drawer Slide Transition */
.drawer-enter-active,
.drawer-leave-active {
  transition: transform 0.3s ease;
}

.drawer-enter-from {
  transform: translateX(100%);
}

.drawer-enter-to {
  transform: translateX(0);
}

.drawer-leave-from {
  transform: translateX(0);
}

.drawer-leave-to {
  transform: translateX(100%);
}
</style>
