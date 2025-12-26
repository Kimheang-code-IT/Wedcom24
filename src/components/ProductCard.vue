<template>
  <!-- Product Card Component -->
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
    <!-- Image placeholder with discount badge -->
    <div 
      @click="openImageDialog"
      class="relative bg-gray-200 dark:bg-gray-700 h-60 flex flex-col items-center justify-center cursor-pointer hover:opacity-90 transition-opacity group"
    >
      <!-- No Image Icon -->
      <svg class="w-16 h-16 text-gray-400 dark:text-gray-500 mb-2 group-hover:text-gray-500 dark:group-hover:text-gray-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
      <span class="text-xs text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">{{ t('productCard.noImage') }}</span>
      
      <!-- Zoom Icon Overlay (appears on hover) -->
      <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
        </svg>
      </div>
      
      <!-- Discount Badge (top-left corner) -->
      <span v-if="product.discount" class="absolute top-3 left-3 bg-red-500 text-white px-3 py-1.5 rounded-md text-xs font-bold z-10">
        -{{ product.discount }}% OFF
      </span>
    </div>

    <!-- Product Details -->
    <div class="p-3">
      <!-- Product Title -->
      <h3 class="font-bold text-base text-gray-900 dark:text-white mb-2 truncate" :title="product.title">{{ product.title }}</h3>
      
      <!-- Rating -->
      <div class="flex items-center mb-2">
        <div class="flex text-yellow-400 dark:text-yellow-500 mr-2">
          <svg v-for="i in 5" :key="i" class="w-4 h-4" :class="i <= Math.floor(product.rating) ? 'fill-current' : (i === Math.ceil(product.rating) && product.rating % 1 !== 0 ? 'fill-current opacity-50' : 'text-gray-300 dark:text-gray-600')" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
          </svg>
        </div>
        <span class="text-xs text-gray-600 dark:text-gray-300">{{ product.rating }} ({{ product.reviews }} {{ t('productCard.reviews') }})</span>
      </div>

      <!-- Category and Stock Status on same line -->
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center text-xs text-gray-500 dark:text-gray-400">
          <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span>{{ product.category }}</span>
        </div>
        <div class="flex items-center">
          <div class="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
          <span class="text-xs text-green-600 dark:text-green-400 font-medium">{{ product.stock }}</span>
        </div>
      </div>

      <!-- Price Section -->
      <div class="mb-3">
        <div class="flex items-baseline justify-between">
          <div class="flex flex-col">
            <span v-if="product.oldPrice" class="text-sm text-gray-400 dark:text-gray-500 line-through">${{ product.oldPrice }}</span>
            <!-- Save Amount -->
            <span v-if="product.oldPrice" class="text-sm text-green-600 dark:text-green-400 font-medium">
              {{ t('productCard.save') }} ${{ (product.oldPrice - product.price).toFixed(2) }}
            </span>
          </div>
          <span class="text-primary font-bold text-lg ml-auto">${{ product.price }}</span>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex gap-2">
        <!-- Add to Cart Button -->
        <button
          @click="handleAddToCart"
          :disabled="product.stock === t('productCard.outOfStock')"
          :class="[
            'flex-1 bg-green-600 text-white py-2.5 rounded-sm hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2',
            product.stock === t('productCard.outOfStock') ? 'opacity-50 cursor-not-allowed' : ''
          ]"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span>{{ t('productCard.addToCart') }}</span>
        </button>
        
        <!-- View Details Button -->
        <router-link
          :to="`/product/${product.id}`"
          class="flex-1 bg-primary text-white py-2.5 rounded-sm hover:bg-primary-dark transition-colors font-semibold flex items-center justify-center gap-2"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          <span>{{ t('productCard.view') }}</span>
        </router-link>
      </div>
    </div>

    <!-- Image Viewer Dialog -->
    <ImageViewerDialog
      :show="showImageDialog"
      :image-url="product.image || null"
      :product-title="product.title"
      :product-price="product.price"
      @close="showImageDialog = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '../composables/useCart.js'
import { useAuth } from '../composables/useAuth.js'
import { useI18n } from '../composables/useI18n.js'
import ImageViewerDialog from './ImageViewerDialog.vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const { addToCart } = useCart()
const { isAuthenticated } = useAuth()
const { t } = useI18n()

const showImageDialog = ref(false)

const stockStatusClass = computed(() => {
  if (props.product.stock === 'In Stock') {
    return 'bg-green-100 text-green-800'
  } else if (props.product.stock === 'Low Stock') {
    return 'bg-orange-100 text-orange-800'
  }
  return 'bg-red-100 text-red-800'
})

const openImageDialog = () => {
  showImageDialog.value = true
}

const handleAddToCart = () => {
  if (props.product.stock === t('productCard.outOfStock')) {
    return
  }
  
  // Check if user is authenticated
  if (!isAuthenticated.value) {
    // Redirect to login page with return URL
    router.push({
      path: '/login',
      query: { redirect: router.currentRoute.value.fullPath }
    })
    return
  }
  
  addToCart(props.product)
  
  // Show success message
  const message = document.createElement('div')
  message.className = 'fixed top-20 right-4 bg-green-600 text-white px-6 py-3 rounded-sm shadow-lg z-50 flex items-center gap-2 animate-fade-in'
  message.innerHTML = `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
    </svg>
    <span>${props.product.title} ${t('productCard.addedToCart')}</span>
  `
  document.body.appendChild(message)
  
  setTimeout(() => {
    message.style.opacity = '0'
    message.style.transition = 'opacity 0.3s'
    setTimeout(() => {
      document.body.removeChild(message)
    }, 300)
  }, 2000)
}
</script>
