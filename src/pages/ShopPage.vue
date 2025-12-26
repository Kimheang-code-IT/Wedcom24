<template>
  <div class="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col">
    <!-- Header Bar with ALL CATEGORIES, Product Info, and Search/View Toggle - Sticky Top -->
    <div
      class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between sticky top-16 z-30">
      <!-- Left: ALL CATEGORIES -->
      <div class="flex-shrink-0 mr-[75px]">
        <h2 class="text-lg font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wide">{{
          t('shop.allCategories') }}</h2>
      </div>

      <!-- Center: Product Title and Count -->
      <div class="flex-1 flex items-center gap-4">
        <div class="border-l border-gray-200 dark:border-gray-700 pl-6">
          <h1 class="text-xl font-bold text-gray-900 dark:text-white mb-1">{{ t('shop.allProducts') }}</h1>
          <p class="text-gray-600 dark:text-gray-300 text-[13px]">{{ filteredAndSortedProducts.length }} {{ t('shop.of')
          }} {{
              filteredAndSortedProducts.length }} {{ t('shop.products') }}</p>
        </div>
      </div>

      <!-- Right: Search and View Toggle -->
      <div class="flex items-center gap-4 flex-shrink-0">
        <!-- Search Bar -->
        <div class="relative w-64">
          <input type="text" v-model="searchQuery" :placeholder="t('shop.searchProducts')"
            class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-sm focus:ring-primary focus:border-primary text-sm" />
          <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <!-- View Toggle Buttons -->
        <div
          class="flex items-center gap-1 border border-gray-300 dark:border-gray-600 rounded-sm p-1 bg-gray-50 dark:bg-gray-700">
          <button @click="viewMode = 'grid'"
            :class="viewMode === 'grid' ? 'bg-primary text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'"
            class="p-2 rounded transition-colors" aria-label="Grid view">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button @click="viewMode = 'list'"
            :class="viewMode === 'list' ? 'bg-primary text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'"
            class="p-2 rounded transition-colors" aria-label="List view">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content Area with Sidebar and Scrollable Products -->
    <div class="flex-1 flex overflow-hidden">
      <!-- Sidebar Filters - Sticky Left -->
      <aside
        class="hidden lg:block w-64 bg-white dark:bg-gray-800 shadow-md overflow-y-auto scrollbar-hide fixed left-0 top-[8.5rem] h-[calc(100vh-8.5rem)] z-20">
        <div class="p-6">
          <!-- Categories Section -->
          <div class="mb-8">
            <h3 class="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 uppercase tracking-wide">{{
              t('shop.categories') }}</h3>
            <ul class="space-y-2">
              <li v-for="category in categoriesData" :key="category">
                <label class="flex items-center cursor-pointer py-2 px-3 rounded transition-colors"
                  :class="selectedCategories.includes(category) ? 'bg-blue-50 dark:bg-blue-900/30 text-primary font-medium' : 'hover:bg-gray-50 dark:hover:bg-gray-700'">
                  <input type="checkbox" :value="category" v-model="selectedCategories"
                    class="mr-3 rounded text-primary focus:ring-primary" />
                  <span class="text-sm dark:text-gray-300">{{ category }}</span>
                </label>
              </li>
            </ul>
          </div>

          <!-- Price Range Section -->
          <div class="mb-8">
            <h3 class="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 uppercase tracking-wide">{{
              t('shop.priceRange') }}</h3>
            <div class="space-y-3">
              <div>
                <label class="block text-xs text-gray-600 dark:text-gray-400 mb-1 uppercase">{{ t('shop.minPrice')
                }}</label>
                <input type="number" v-model.number="minPrice" placeholder="0"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-sm focus:ring-primary focus:border-primary text-sm" />
              </div>
              <div>
                <label class="block text-xs text-gray-600 dark:text-gray-400 mb-1 uppercase">{{ t('shop.maxPrice')
                }}</label>
                <input type="number" v-model.number="maxPrice" placeholder="1000"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-sm focus:ring-primary focus:border-primary text-sm" />
              </div>
            </div>
          </div>

          <!-- Sort Options Section -->
          <div>
            <h3 class="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 uppercase tracking-wide">{{
              t('shop.sortBy') }}</h3>
            <div class="space-y-2">
              <label v-for="option in sortOptionsData" :key="option.value"
                class="flex items-center cursor-pointer py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <input type="radio" :value="option.value" v-model="sortBy" class="mr-3 text-primary focus:ring-primary"
                  name="sort" />
                <span class="text-sm dark:text-gray-300">{{ getSortLabel(option.value) }}</span>
              </label>
            </div>
          </div>
        </div>
      </aside>

      <!-- Product Grid - Scrollable Area (with left margin for sidebar) -->
      <div class="flex-1 overflow-y-auto scrollbar-hide lg:ml-64">
        <div class="px-4 sm:px-6 lg:px-8 py-6">
          <!-- Products Grid -->
          <div v-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <ProductCard v-for="product in filteredAndSortedProducts" :key="product.id" :product="product" />
          </div>

          <!-- Products List View -->
          <div v-else class="space-y-4">
            <div v-for="product in filteredAndSortedProducts" :key="product.id"
              class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-4 hover:shadow-xl transition-shadow flex gap-4">
              <div @click="openImageDialog(product)"
                class="w-32 h-32 bg-gray-200 rounded-sm flex-shrink-0 flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity group relative">
                <svg class="w-12 h-12 text-gray-400 group-hover:text-gray-500 transition-colors" fill="none"
                  stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <!-- Zoom Icon Overlay -->
                <div
                  class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-sm">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                </div>
              </div>
              <div class="flex-1">
                <h3 class="font-semibold text-lg text-gray-900 dark:text-white mb-2">{{ product.title }}</h3>
                <div class="flex items-center gap-4 mb-2">
                  <span class="text-primary font-bold text-xl">${{ product.price }}</span>
                  <span v-if="product.oldPrice" class="text-gray-400 dark:text-gray-500 line-through">${{
                    product.oldPrice }}</span>
                  <span v-if="product.discount"
                    class="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">-{{ product.discount }}%
                    OFF</span>
                </div>
                <div class="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                  <span>{{ product.category }}</span>
                  <span class="text-green-600 dark:text-green-400">{{ t('shop.inStock') }}</span>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <button @click="handleAddToCart(product)" :disabled="product.stock === 'Out of Stock'" :class="[
                  'bg-green-600 text-white px-6 py-2 rounded-sm hover:bg-green-700 transition-colors font-medium flex items-center gap-2',
                  product.stock === 'Out of Stock' ? 'opacity-50 cursor-not-allowed' : ''
                ]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {{ t('shop.addToCart') }}
                </button>
                <router-link :to="`/product/${product.id}`"
                  class="bg-primary text-white px-6 py-2 rounded-sm hover:bg-primary-dark transition-colors font-medium">
                  {{ t('shop.viewDetails') }}
                </router-link>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="filteredAndSortedProducts.length === 0"
            class="text-center py-12 bg-white dark:bg-gray-800 rounded-sm">
            <p class="text-gray-500 dark:text-gray-400 text-lg">{{ t('shop.noProducts') }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Image Viewer Dialog -->
    <ImageViewerDialog :show="showImageDialog" :image-url="selectedProductImage" :product-title="selectedProductTitle"
      :product-price="selectedProductPrice" @close="showImageDialog = false" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import ImageViewerDialog from '../components/ImageViewerDialog.vue'
import { products, categories, sortOptions } from '../data/products.js'
import { useI18n } from '../composables/useI18n.js'
import { useCart } from '../composables/useCart.js'
import { useAuth } from '../composables/useAuth.js'

const router = useRouter()
const { t } = useI18n()
const { addToCart } = useCart()
const { isAuthenticated } = useAuth()

// Image dialog state
const showImageDialog = ref(false)
const selectedProductImage = ref(null)
const selectedProductTitle = ref(null)
const selectedProductPrice = ref(null)

// Get sort label with translation
const getSortLabel = (value) => {
  const labels = {
    'default': t('shop.default'),
    'price-asc': t('shop.priceLowHigh'),
    'price-desc': t('shop.priceHighLow'),
    'newest': t('shop.newestFirst'),
    'oldest': t('shop.oldestFirst'),
    'name-asc': t('shop.nameAZ')
  }
  return labels[value] || value
}

// View Mode (grid or list)
const viewMode = ref('grid')

// Search Query
const searchQuery = ref('')

// Filter and Sort State
const selectedCategories = ref(['All Products'])
const minPrice = ref(null)
const maxPrice = ref(null)
const sortBy = ref('default')

// Convert to refs for reactivity
const productsData = ref(products)
const categoriesData = ref(categories)
const sortOptionsData = ref(sortOptions)

// Filtered and Sorted Products
const filteredAndSortedProducts = computed(() => {
  let filtered = [...productsData.value]

  // Filter by search query
  if (searchQuery.value.trim() !== '') {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(product =>
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    )
  }

  // Filter by category
  if (!selectedCategories.value.includes('All Products') && selectedCategories.value.length > 0) {
    filtered = filtered.filter(product =>
      selectedCategories.value.includes(product.category)
    )
  }

  // Filter by price range
  if (minPrice.value !== null && minPrice.value !== '') {
    filtered = filtered.filter(product => product.price >= minPrice.value)
  }
  if (maxPrice.value !== null && maxPrice.value !== '') {
    filtered = filtered.filter(product => product.price <= maxPrice.value)
  }

  // Sort products
  const sorted = [...filtered]
  switch (sortBy.value) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      sorted.sort((a, b) => b.id - a.id)
      break
    case 'oldest':
      sorted.sort((a, b) => a.id - b.id)
      break
    case 'name-asc':
      sorted.sort((a, b) => a.title.localeCompare(b.title))
      break
    default:
      // Default order (as defined in array)
      break
  }

  return sorted
})

// Handle add to cart for list view
const handleAddToCart = (product) => {
  if (product.stock === 'Out of Stock') {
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

  addToCart(product)

  // Show success message
  const message = document.createElement('div')
  message.className = 'fixed top-20 right-4 bg-green-600 text-white px-6 py-3 rounded-sm shadow-lg z-50 flex items-center gap-2 animate-fade-in'
  message.innerHTML = `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
    </svg>
    <span>${product.title} added to cart!</span>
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

// Handle image dialog for list view
const openImageDialog = (product) => {
  selectedProductImage.value = product.image || null
  selectedProductTitle.value = product.title
  selectedProductPrice.value = product.price
  showImageDialog.value = true
}
</script>