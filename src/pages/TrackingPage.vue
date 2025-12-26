<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">{{ t('tracking.title') }}</h1>
        <p class="text-gray-600 dark:text-gray-300">{{ t('tracking.subtitle') }}</p>
      </div>

      <!-- Tracking Input Form -->
      <div class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 mb-8">
        <form @submit.prevent="searchTracking" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {{ t('tracking.trackingCode') }}
            </label>
            <div class="flex gap-3">
              <div class="flex-1 relative">
                <input
                  v-model="trackingCode"
                  type="text"
                  :placeholder="t('tracking.trackingCodePlaceholder')"
                  class="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 rounded-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary"
                  required
                />
                <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <button
                type="submit"
                :disabled="isSearching"
                class="px-6 py-3 bg-primary text-white rounded-sm hover:bg-primary-dark transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                <svg v-if="!isSearching" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <svg v-else class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {{ isSearching ? t('tracking.searching') : t('tracking.search') }}
              </button>
            </div>
          </div>
        </form>
      </div>

      <!-- Error Message -->
      <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-sm p-4 mb-6">
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
        </div>
      </div>

      <!-- Order Information -->
      <div v-if="order" class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6">
        <!-- Order Header -->
        <div class="flex items-start justify-between mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ t('tracking.orderInformation') }}</h2>
            <div class="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <p><strong class="text-gray-900 dark:text-white">{{ t('tracking.orderId') }}:</strong> {{ order.id }}</p>
              <p><strong class="text-gray-900 dark:text-white">{{ t('tracking.trackingNumber') }}:</strong> 
                <span class="font-mono text-primary">{{ order.trackingNumber }}</span>
              </p>
              <p><strong class="text-gray-900 dark:text-white">{{ t('tracking.orderDate') }}:</strong> {{ formatDate(order.createdAt) }}</p>
            </div>
          </div>
          <span :class="getStatusClass(order.status)" class="px-4 py-2 text-sm font-semibold rounded-sm">
            {{ getStatusText(order.status) }}
          </span>
        </div>

        <!-- Order Status Timeline -->
        <div class="mb-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">{{ t('tracking.statusTimeline') }}</h3>
          <div class="space-y-4">
            <div v-for="(status, index) in statusTimeline" :key="index"
              :class="[
                'flex items-start gap-4',
                status.completed ? 'opacity-100' : 'opacity-50'
              ]">
              <div :class="[
                'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center',
                status.completed ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
              ]">
                <svg v-if="status.completed" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span v-else class="text-sm font-bold">{{ index + 1 }}</span>
              </div>
              <div class="flex-1 pt-1">
                <p :class="[
                  'font-medium',
                  status.completed ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
                ]">
                  {{ status.label }}
                </p>
                <p v-if="status.date" class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ status.date }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Items -->
        <div class="mb-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">{{ t('tracking.orderItems') }}</h3>
          <div class="space-y-3">
            <div v-for="(item, index) in order.items" :key="index"
              class="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-sm">
              <div class="w-20 h-20 bg-gray-200 dark:bg-gray-600 rounded-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img v-if="item.image" :src="item.image" :alt="item.title"
                  class="w-full h-full object-cover" />
                <svg v-else class="w-10 h-10 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-semibold text-gray-900 dark:text-white mb-1">{{ item.title }}</p>
                <div class="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                  <span v-if="item.color">{{ t('tracking.color') }}: {{ item.color }}</span>
                  <span v-if="item.size">{{ t('tracking.size') }}: {{ item.size }}</span>
                  <span>{{ t('tracking.quantity') }}: {{ item.quantity }}</span>
                </div>
              </div>
              <p class="font-bold text-gray-900 dark:text-white">${{ (item.price * item.quantity).toFixed(2) }}</p>
            </div>
          </div>
        </div>

        <!-- Customer Information -->
        <div class="mb-6">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">{{ t('tracking.customerInformation') }}</h3>
          <div class="bg-gray-50 dark:bg-gray-700 rounded-sm p-4 space-y-2">
            <p class="text-sm text-gray-700 dark:text-gray-300">
              <strong class="text-gray-900 dark:text-white">{{ t('tracking.name') }}:</strong> {{ order.customerInfo.name || t('tracking.guest') }}
            </p>
            <p v-if="order.customerInfo.email" class="text-sm text-gray-700 dark:text-gray-300">
              <strong class="text-gray-900 dark:text-white">{{ t('tracking.email') }}:</strong> {{ order.customerInfo.email }}
            </p>
            <p v-if="order.customerInfo.address" class="text-sm text-gray-700 dark:text-gray-300">
              <strong class="text-gray-900 dark:text-white">{{ t('tracking.address') }}:</strong> {{ order.customerInfo.address }}
            </p>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="pt-6 border-t border-gray-200 dark:border-gray-700">
          <div class="flex items-center justify-between">
            <span class="text-lg font-semibold text-gray-900 dark:text-white">{{ t('tracking.total') }}</span>
            <span class="text-2xl font-bold text-primary">${{ order.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- Empty State (Initial) -->
      <div v-if="!order && !error && !hasSearched"
        class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-12 text-center">
        <svg class="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">{{ t('tracking.enterTrackingCode') }}</h3>
        <p class="text-gray-600 dark:text-gray-300">{{ t('tracking.enterTrackingCodeMessage') }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useOrders } from '../composables/useOrders.js'
import { useI18n } from '../composables/useI18n.js'

const { getOrderByTrackingNumber } = useOrders()
const { t } = useI18n()

const trackingCode = ref('')
const order = ref(null)
const error = ref('')
const isSearching = ref(false)
const hasSearched = ref(false)

// Search tracking
const searchTracking = async () => {
  if (!trackingCode.value.trim()) {
    error.value = t('tracking.trackingCodeRequired')
    return
  }

  isSearching.value = true
  error.value = ''
  order.value = null
  hasSearched.value = true

  // Simulate API call delay
  setTimeout(() => {
    const foundOrder = getOrderByTrackingNumber(trackingCode.value.trim())
    
    if (foundOrder) {
      order.value = foundOrder
      error.value = ''
    } else {
      order.value = null
      error.value = t('tracking.notFound')
    }
    
    isSearching.value = false
  }, 500)
}

// Get status class
const getStatusClass = (status) => {
  const classes = {
    'pending': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
    'processing': 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
    'shipped': 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
    'delivered': 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
    'cancelled': 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
  }
  return classes[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
}

// Get status text
const getStatusText = (status) => {
  const texts = {
    'pending': t('tracking.statusPending'),
    'processing': t('tracking.statusProcessing'),
    'shipped': t('tracking.statusShipped'),
    'delivered': t('tracking.statusDelivered'),
    'cancelled': t('tracking.statusCancelled')
  }
  return texts[status] || status
}

// Status timeline
const statusTimeline = computed(() => {
  if (!order.value) return []
  
  const statuses = [
    { key: 'pending', label: t('tracking.statusPending') },
    { key: 'processing', label: t('tracking.statusProcessing') },
    { key: 'shipped', label: t('tracking.statusShipped') },
    { key: 'delivered', label: t('tracking.statusDelivered') }
  ]
  
  const currentStatusIndex = statuses.findIndex(s => s.key === order.value.status)
  
  return statuses.map((status, index) => ({
    ...status,
    completed: index <= currentStatusIndex,
    date: index <= currentStatusIndex && order.value.createdAt 
      ? formatDate(order.value.createdAt) 
      : null
  }))
})

// Format date
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

