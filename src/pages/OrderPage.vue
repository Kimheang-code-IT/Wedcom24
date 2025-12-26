<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">{{ t('order.manageOrders') }}</h1>
        <p class="text-gray-600 dark:text-gray-300">{{ t('order.manageOrdersSubtitle') }}</p>
      </div>

      <!-- Active Orders List -->
      <div v-if="activeOrders.length > 0" class="space-y-4">
        <div v-for="order in activeOrders" :key="order.id"
          class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition-shadow">
          <!-- Order Header -->
          <div class="flex items-start justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">{{ t('order.order') }} {{ order.id }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">{{ formatDate(order.createdAt) }}</p>
            </div>
            <span :class="getStatusClass(order.status)" class="px-3 py-1 text-sm font-medium rounded-sm">
              {{ getStatusText(order.status) }}
            </span>
          </div>

          <!-- Order Items -->
          <div class="mb-4">
            <h4 class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">{{ t('order.items') }}</h4>
            <div class="space-y-2">
              <div v-for="(item, index) in order.items" :key="index"
                class="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-sm">
                <div class="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img v-if="item.image" :src="item.image" :alt="item.title" class="w-full h-full object-cover" />
                  <svg v-else class="w-8 h-8 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-gray-900 dark:text-white">{{ item.title }}</p>
                  <div class="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <span v-if="item.color">{{ t('order.color') }}: {{ item.color }}</span>
                    <span v-if="item.size">{{ t('order.size') }}: {{ item.size }}</span>
                    <span>{{ t('order.quantity') }}: {{ item.quantity }}</span>
                  </div>
                </div>
                <p class="font-semibold text-gray-900 dark:text-white">${{ (item.price * item.quantity).toFixed(2) }}</p>
              </div>
            </div>
          </div>

          <!-- Order Footer -->
          <div class="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div class="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
              <div v-if="order.trackingNumber" class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{{ t('order.tracking') }}: <strong>{{ order.trackingNumber }}</strong></span>
              </div>
              <span>{{ order.items.length }} {{ t('order.itemsCount') }}</span>
            </div>
            <div class="flex items-center gap-3">
              <button @click="viewInvoice(order)"
                class="px-4 py-2 bg-primary text-white rounded-sm hover:bg-primary-dark transition-colors font-medium flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {{ t('order.viewInvoice') }}
              </button>
              <button @click="confirmCancelOrder(order)"
                class="px-4 py-2 bg-red-600 text-white rounded-sm hover:bg-red-700 transition-colors font-medium flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                {{ t('order.cancelOrder') }}
              </button>
              <div class="text-right">
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ t('order.total') }}</p>
                <p class="text-xl font-bold text-primary">${{ order.total.toFixed(2) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-12 text-center">
        <svg class="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">{{ t('order.noActiveOrders') }}</h3>
        <p class="text-gray-600 dark:text-gray-300 mb-6">{{ t('order.noActiveOrdersMessage') }}</p>
        <router-link to="/shop"
          class="inline-block bg-primary text-white px-6 py-3 rounded-sm hover:bg-primary-dark transition-colors font-semibold">
          {{ t('order.startShopping') }}
        </router-link>
      </div>
    </div>

    <!-- Invoice Drawer -->
    <InvoiceDrawer :show="showInvoiceDrawer" :order="selectedOrder" @close="closeInvoiceDrawer" />

    <!-- Cancel Confirmation Dialog -->
    <ConfirmationDialog
      :show="showCancelDialog"
      :title="t('order.cancelOrderTitle')"
      :message="t('order.cancelOrderMessage')"
      type="warning"
      :confirmText="t('order.confirmCancel')"
      :cancelText="t('order.cancel')"
      @confirm="handleCancelOrder"
      @cancel="showCancelDialog = false"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useOrders } from '../composables/useOrders.js'
import { useAuth } from '../composables/useAuth.js'
import { useI18n } from '../composables/useI18n.js'
import InvoiceDrawer from '../components/InvoiceDrawer.vue'
import ConfirmationDialog from '../components/ConfirmationDialog.vue'

const router = useRouter()
const { orders, getActiveOrders, cancelOrder } = useOrders()
const { isAuthenticated } = useAuth()
const { t } = useI18n()

const showInvoiceDrawer = ref(false)
const selectedOrder = ref(null)
const showCancelDialog = ref(false)
const orderToCancel = ref(null)
const activeOrders = ref([])

// Redirect if not authenticated
if (!isAuthenticated.value) {
  router.push('/login')
}

// Load active orders on mount
onMounted(() => {
  loadActiveOrders()
})

const loadActiveOrders = () => {
  activeOrders.value = getActiveOrders()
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
    'pending': t('nav.statusPending'),
    'processing': t('nav.statusProcessing'),
    'shipped': t('nav.statusShipped'),
    'delivered': t('nav.statusDelivered'),
    'cancelled': t('nav.statusCancelled')
  }
  return texts[status] || status
}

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

const viewInvoice = (order) => {
  selectedOrder.value = order
  showInvoiceDrawer.value = true
}

const closeInvoiceDrawer = () => {
  showInvoiceDrawer.value = false
  selectedOrder.value = null
}

const confirmCancelOrder = (order) => {
  orderToCancel.value = order
  showCancelDialog.value = true
}

const handleCancelOrder = () => {
  if (orderToCancel.value) {
    const success = cancelOrder(orderToCancel.value.id)
    if (success) {
      loadActiveOrders()
      alert(t('order.cancelOrderSuccess'))
    } else {
      alert(t('order.cancelOrderError'))
    }
    showCancelDialog.value = false
    orderToCancel.value = null
  }
}
</script>
