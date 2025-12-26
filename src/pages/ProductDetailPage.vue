<template>
  <div class="bg-white dark:bg-gray-900 min-h-screen">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <!-- Breadcrumbs -->
      <div class="mb-8">
        <nav class="text-sm text-gray-600 dark:text-gray-400">
          <router-link to="/" class="hover:text-primary transition-colors">{{ t('productDetail.home') }}</router-link>
          <span class="mx-2">/</span>
          <router-link to="/shop" class="hover:text-primary transition-colors">{{ t('productDetail.shop') }}</router-link>
          <span class="mx-2">/</span>
          <span class="text-gray-900 dark:text-gray-300">{{ product?.category }}</span>
          <span class="mx-2">/</span>
          <span class="text-gray-900 dark:text-white font-medium">{{ product?.title }}</span>
        </nav>
      </div>

      <!-- Product Details Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <!-- Left Column: Product Image (40%) -->
        <div class="lg:col-span-2">
          <div class="bg-white dark:bg-gray-800 rounded-sm border border-gray-200 dark:border-gray-700 p-8 sticky top-20">
            <div class="aspect-square bg-gray-100 dark:bg-gray-700 rounded-sm flex flex-col items-center justify-center border border-gray-200 dark:border-gray-600">
              <!-- No Image Placeholder -->
              <svg class="w-40 h-40 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="text-gray-500 dark:text-gray-400 text-base font-medium">{{ t('productDetail.noImageAvailable') }}</p>
            </div>
          </div>
        </div>

        <!-- Right Column: Product Details (60%) -->
        <div class="lg:col-span-3">
          <!-- Product Title & Actions -->
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">{{ product?.title }}</h1>
            <div class="flex items-center gap-2 flex-shrink-0">
              <!-- Back to Shop Button -->
              <router-link
                to="/shop"
                class="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-sm transition-colors text-xs font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span class="hidden sm:inline">{{ t('productDetail.backToShop') }}</span>
              </router-link>
              <!-- Share Button -->
              <button
                class="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-sm transition-colors"
                aria-label="Share"
              >
                <svg class="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <!-- Wishlist Button -->
              <button
                class="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-sm transition-colors"
                aria-label="Add to wishlist"
              >
                <svg class="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Rating & Stock -->
          <div class="flex items-center gap-4 mb-8">
            <div class="flex items-center gap-2">
              <div class="flex text-gray-300">
                <svg v-for="i in 5" :key="i" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                </svg>
              </div>
              <span class="text-sm text-gray-600 dark:text-gray-300">{{ product?.rating || 0.0 }} ({{ product?.reviews || 0 }} {{ t('productDetail.reviews') }})</span>
            </div>
            <span class="bg-green-500 text-white px-3 py-1.5 rounded-md text-sm font-semibold">{{ product?.stock || t('productDetail.inStock') }}</span>
          </div>

          <!-- Price -->
          <div class="bg-blue-50 dark:bg-blue-900/20 rounded-sm p-8 mb-8 border border-blue-100 dark:border-blue-800">
            <div class="text-center">
              <span class="text-5xl font-bold text-gray-900 dark:text-white">${{ product?.price || 0 }}</span>
            </div>
          </div>

          <!-- Choose Options Section -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">{{ t('productDetail.chooseOptions') }}</h2>
            
            <!-- Color Selection -->
            <div class="mb-8">
              <label class="block text-base font-semibold text-gray-900 dark:text-white mb-4">{{ t('productDetail.color') }}</label>
              <div class="flex items-center gap-4">
                <button
                  v-for="color in colors"
                  :key="color.value"
                  @click="selectedColor = color.value"
                  :class="[
                    'w-14 h-14 rounded-sm border-3 transition-all transform',
                    selectedColor === color.value ? 'border-gray-900 shadow-xl scale-105 ring-2 ring-gray-400' : 'border-gray-300 hover:border-gray-500 hover:scale-105'
                  ]"
                  :style="{ backgroundColor: color.hex, borderWidth: selectedColor === color.value ? '3px' : '2px' }"
                  :aria-label="color.label"
                  :title="color.label"
                ></button>
              </div>
            </div>

            <!-- Size Selection -->
            <div class="mb-8">
              <label class="block text-base font-semibold text-gray-900 dark:text-white mb-4">{{ t('productDetail.size') }}</label>
              <div class="flex items-center gap-3">
                <button
                  v-for="size in sizes"
                  :key="size"
                  @click="selectedSize = size"
                  :class="[
                    'px-8 py-3 border-2 rounded-sm font-semibold text-base transition-all min-w-[100px]',
                    selectedSize === size 
                      ? 'border-primary bg-primary text-white shadow-md' 
                      : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                  ]"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <!-- Error Message -->
            <div v-if="!selectedColor || !selectedSize" class="bg-red-50 border-2 border-red-200 rounded-sm p-4 flex items-start gap-3 mb-6">
              <svg class="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-sm font-medium text-red-700">{{ t('productDetail.selectRequired') }}</p>
            </div>
          </div>

          <!-- Add to Cart Button -->
          <button
            @click="addToCart"
            :disabled="!selectedColor || !selectedSize"
            :class="[
              'w-full py-4 rounded-sm font-semibold text-lg transition-all mb-12',
              selectedColor && selectedSize
                ? 'bg-primary text-white hover:bg-primary-dark shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            ]"
          >
            {{ t('productDetail.addToCart') }}
          </button>

          <!-- Product Description Section -->
          <div class="border-t border-gray-200 dark:border-gray-700 pt-8">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">{{ t('productDetail.productDescription') }}</h2>
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
              {{ product?.description || 'Track your fitness goals with our advanced smart watch featuring heart rate monitoring, step counting, sleep tracking, and GPS capabilities. Built with premium materials and a sleek design that fits your active lifestyle. Water-resistant and durable for all your daily activities.' }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products.js'
import { useI18n } from '../composables/useI18n.js'
import { useAuth } from '../composables/useAuth.js'
import { useCart } from '../composables/useCart.js'

const { t } = useI18n()
const { isAuthenticated } = useAuth()
const { addToCart: addToCartStore } = useCart()

const route = useRoute()
const router = useRouter()

// Product data
const product = ref(null)

// Options state
const selectedColor = ref(null)
const selectedSize = ref(null)

// Color options
const colors = [
  { label: 'Black', value: 'black', hex: '#000000' },
  { label: 'Gray', value: 'gray', hex: '#9CA3AF' },
  { label: 'White', value: 'white', hex: '#FFFFFF' }
]

// Size options (dynamic based on product category)
const sizes = ref(['42mm', '46mm'])

// Load product data
onMounted(() => {
  const productId = parseInt(route.params.id)
  product.value = products.find(p => p.id === productId)
  
  if (!product.value) {
    router.push('/shop')
  }
})

// Add to cart function
const addToCart = () => {
  if (!selectedColor.value || !selectedSize.value) {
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
  
  // Add to cart
  addToCartStore(product.value, {
    color: selectedColor.value,
    size: selectedSize.value,
    quantity: 1
  })
  
  // Show success message
  alert(`${product.value.title} ${t('productDetail.addedToCart')}`)
}
</script>
