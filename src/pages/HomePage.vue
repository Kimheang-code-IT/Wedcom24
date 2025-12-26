<template>
  <div class="bg-white dark:bg-gray-900 min-h-screen">
    <!-- Hero Section -->
    <HeroSection />

    <!-- Categories Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{{ t('home.shopByCategory') }}
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          {{ t('home.shopByCategoryDesc') }}
        </p>
      </div>

      <!-- Categories Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <router-link v-for="category in categoriesData" :key="category.id" to="/shop"
          class="group relative overflow-hidden rounded-sm shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer">
          <!-- Category Image -->
          <div class="aspect-square overflow-hidden bg-gray-200 dark:bg-gray-700">
            <img :src="category.image" :alt="category.name"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          </div>
          <!-- Category Name with White Background (visible by default) -->
          <div class="absolute bottom-0 left-0 right-0 p-3 bg-white dark:bg-gray-800 group-hover:hidden">
            <h3 class="font-semibold text-gray-900 dark:text-white text-center">{{ category.name }}</h3>
          </div>

          <!-- Category Overlay (only on hover) -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          </div>
          <!-- Category Info (only visible on hover) -->
          <div
            class="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
            <h3 class="font-bold text-lg mb-1">{{ category.name }}</h3>
            <p class="text-sm text-gray-200">{{ category.count }} {{ t('shop.products') }}</p>
          </div>
        </router-link>
      </div>
    </section>

    <!-- Popular Products Section -->
    <section class="bg-gray-50 dark:bg-gray-900 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{{ t('home.popularProducts') }}
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {{ t('home.popularProductsDesc') }}
          </p>
        </div>

        <!-- Products Grid - 2 Rows x 3 Columns -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <ProductCard v-for="product in popularProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <!-- News & Events Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{{ t('home.newsEvents') }}</h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          {{ t('home.newsEventsDesc') }}
        </p>
      </div>

      <!-- News Grid - Scrollable Container (2 rows x 3 columns, Hidden Scrollbar) -->
      <div class="overflow-y-auto max-h-[900px] pb-4 scrollbar-hide">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <NewsCard v-for="newsItem in newsItemsData" :key="newsItem.id" :news="newsItem" />
        </div>
      </div>

      <!-- Scroll Indicator (optional) -->
      <div class="flex justify-center mt-4">
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ t('home.scrollMore') }}</p>
      </div>
    </section>

    <!-- Our Value Partners Section - Full Width -->
    <section class="bg-blue-50 dark:bg-gray-800 py-16 w-full">
      <div class="w-full px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 max-w-7xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-bold text-blue-900 dark:text-blue-300 mb-4">{{ t('home.valuePartners') }}
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {{ t('home.valuePartnersDesc') }}
          </p>
        </div>

        <!-- Partners Carousel - Auto-scrolling Animation (Left to Right) - Full Width -->
        <div class="overflow-hidden relative w-full">
          <div class="flex gap-4 animate-scroll">
            <!-- First set of partners -->
            <PartnerCard v-for="partner in partnersData" :key="partner.id" :partner="partner" />
            <!-- Duplicate set for seamless loop -->
            <PartnerCard v-for="partner in partnersData" :key="`duplicate-${partner.id}`" :partner="partner" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import NewsCard from '../components/NewsCard.vue'
import ProductCard from '../components/ProductCard.vue'
import PartnerCard from '../components/PartnerCard.vue'
import { categories } from '../data/categories.js'
import { products } from '../data/products.js'
import { newsItems } from '../data/news.js'
import { partners } from '../data/partners.js'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

// Convert to refs for reactivity
const categoriesData = ref(categories)
const newsItemsData = ref(newsItems)
const partnersData = ref(partners)

// Get popular products (top rated products, sorted by rating) - 2 rows x 3 columns = 6 products
const popularProducts = computed(() => {
  return [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6) // Show top 6 popular products (2 rows x 3 columns)
})
</script>

<style scoped>
/* Auto-scroll animation from left to right */
@keyframes scroll {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-50%);
  }
}

.animate-scroll {
  animation: scroll 30s linear infinite;
  display: flex;
  width: fit-content;
}

.animate-scroll:hover {
  animation-play-state: paused;
}
</style>
