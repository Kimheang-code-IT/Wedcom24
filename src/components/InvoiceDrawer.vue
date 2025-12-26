<template>
  <Teleport to="body">
    <!-- Overlay -->
    <Transition name="drawer-overlay">
      <div v-if="show" class="fixed inset-0 bg-black/50 z-[70]" @click="$emit('close')"></div>
    </Transition>

    <!-- Drawer -->
    <Transition name="drawer">
      <div v-if="show" class="fixed right-0 top-0 h-full w-full max-w-4xl bg-white dark:bg-gray-800 shadow-xl z-[70] flex flex-col overflow-hidden">
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ t('invoice.title') }}</h2>
          <button @click="$emit('close')"
            class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-sm transition-colors">
            <svg class="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Invoice Content (Scrollable) -->
        <div class="flex-1 overflow-y-auto p-8">
          <div class="max-w-[700px] mx-auto">
            <!-- Header Section -->
            <div class="flex justify-between items-center mb-8">
              <!-- Left: Company Info -->
              <div>
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-sm flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none"
                      viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <h1 class="text-3xl font-bold text-gray-800 dark:text-white">{{ t('invoice.companyName') }}</h1>
                    <p class="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-1">
                      {{ t('invoice.companyTagline') }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Right: Invoice Title -->
              <div>
                <h2 class="text-3xl font-bold text-gray-800 dark:text-white">{{ t('invoice.invoice') }}</h2>
              </div>
            </div>

            <hr class="border-gray-200 dark:border-gray-700 my-4">

            <!-- Invoice Info and Customer Info -->
            <div class="grid grid-cols-2 gap-8 items-end mb-8">
              <!-- Invoice Info -->
              <div>
                <h3 class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                  {{ t('invoice.invoiceInfo') }}
                </h3>
                <div class="space-y-2">
                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    <span class="font-medium">{{ t('invoice.invoiceNo') }}:</span> {{ invoiceNumber }}
                  </p>
                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    <span class="font-medium">{{ t('invoice.date') }}:</span> {{ invoiceDate }}
                  </p>
                  <p v-if="order?.trackingNumber" class="text-sm text-gray-700 dark:text-gray-300">
                    <span class="font-medium">{{ t('invoice.trackingNumber') }}:</span> {{ order.trackingNumber }}
                  </p>
                </div>
              </div>

              <!-- Customer Info -->
              <div>
                <h3 class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                  {{ t('invoice.customerInfo') }}
                </h3>
                <div class="space-y-2">
                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    <span class="font-medium">{{ t('invoice.name') }}:</span> {{ customerInfo.name || t('invoice.guest') }}
                  </p>
                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    <span class="font-medium">{{ t('invoice.email') }}:</span> {{ customerInfo.email || t('invoice.notProvided') }}
                  </p>
                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    <span class="font-medium">{{ t('invoice.phone') }}:</span> {{ customerInfo.phone || t('invoice.notProvided') }}
                  </p>
                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    <span class="font-medium">{{ t('invoice.address') }}:</span> {{ customerInfo.address || t('invoice.notProvided') }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Itemized List -->
            <div class="mb-8">
              <div class="bg-blue-600 dark:bg-blue-700 text-white px-4 py-3 rounded-t-sm">
                <div class="grid grid-cols-12 gap-4 text-sm font-semibold">
                  <div class="col-span-1">{{ t('invoice.no') }}</div>
                  <div class="col-span-5">{{ t('invoice.description') }}</div>
                  <div class="col-span-2 text-center">{{ t('invoice.price') }}</div>
                  <div class="col-span-2 text-center">{{ t('invoice.qty') }}</div>
                  <div class="col-span-2 text-right">{{ t('invoice.total') }}</div>
                </div>
              </div>
              <div class="border border-gray-200 dark:border-gray-700 border-t-0 rounded-b-sm">
                <div v-for="(item, index) in orderItems" :key="item.id || index"
                  class="px-4 py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <div class="grid grid-cols-12 gap-4 text-sm">
                    <div class="col-span-1 text-gray-700 dark:text-gray-300">{{ String(index + 1).padStart(2, '0') }}</div>
                    <div class="col-span-5 text-gray-900 dark:text-white font-medium">{{ item.title || item.name }}</div>
                    <div class="col-span-2 text-center text-gray-700 dark:text-gray-300">${{ item.price.toFixed(2) }}</div>
                    <div class="col-span-2 text-center text-gray-700 dark:text-gray-300">{{ item.quantity }}</div>
                    <div class="col-span-2 text-right text-gray-900 dark:text-white font-medium">
                      ${{ (item.price * item.quantity).toFixed(2) }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Terms & Conditions and Payment Summary -->
            <div class="grid grid-cols-2 gap-8 mb-8">
              <!-- Terms & Conditions -->
              <div>
                <h3 class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                  {{ t('invoice.termsAndConditions') }}
                </h3>
                <p class="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {{ t('invoice.thankYouMessage') }}
                </p>
              </div>

              <!-- Payment Summary -->
              <div>
                <div class="space-y-3">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-600 dark:text-gray-400">{{ t('invoice.subtotal') }}</span>
                    <span class="text-gray-900 dark:text-white">${{ subtotal.toFixed(2) }}</span>
                  </div>
                  <div v-if="discount > 0" class="flex justify-between text-sm">
                    <span class="text-gray-600 dark:text-gray-400">{{ t('invoice.discount') }}</span>
                    <span class="text-gray-900 dark:text-white">${{ discount.toFixed(2) }}</span>
                  </div>
                  <div v-if="tax" class="flex justify-between text-sm">
                    <span class="text-gray-600 dark:text-gray-400">{{ t('invoice.tax') }} ({{ tax.rate }}%)</span>
                    <span class="text-gray-900 dark:text-white">${{ tax.amount.toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between text-lg font-bold pt-2 border-t border-gray-300 dark:border-gray-700">
                    <span class="text-gray-900 dark:text-white">{{ t('invoice.grandTotal') }}</span>
                    <span class="text-gray-900 dark:text-white">${{ grandTotal.toFixed(2) }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Footer Section -->
            <div class="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div class="grid grid-cols-3 gap-4">
                <div class="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p class="text-xs text-gray-700 dark:text-gray-300">{{ companyAddress }}</p>
                </div>
                <div class="flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <p class="text-xs text-gray-700 dark:text-gray-300">{{ companyPhone }}</p>
                </div>
                <div class="flex items-center justify-end gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <p class="text-xs text-gray-700 dark:text-gray-300">{{ companyEmail }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="border-t border-gray-200 dark:border-gray-700 p-4 flex-shrink-0 flex gap-3">
          <button @click="printInvoice"
            class="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-sm hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            {{ t('invoice.print') }}
          </button>
          <button @click="$emit('close')"
            class="flex-1 px-4 py-2.5 bg-gray-600 text-white rounded-sm hover:bg-gray-700 transition-colors font-medium flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            {{ t('invoice.close') }}
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  order: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])

const { t } = useI18n()

// Company information
const companyAddress = 'Phnom Penh, Cambodia'
const companyPhone = '+855 23 123 4567'
const companyEmail = 'info@webcam24.com'

// Generate invoice number and date
const generateInvoiceNumber = () => {
  if (props.order?.id) {
    return props.order.id
  }
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  return `ORD-${year}${month}${day}${hours}${minutes}${seconds}`
}

const formatDate = (date) => {
  const d = new Date(date)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const year = d.getFullYear()
  return `${month}/${day}/${year}`
}

const invoiceNumber = computed(() => {
  return generateInvoiceNumber()
})

const invoiceDate = computed(() => {
  if (props.order?.createdAt) {
    return formatDate(props.order.createdAt)
  }
  return formatDate(new Date())
})

const orderItems = computed(() => {
  if (props.order?.items) {
    return props.order.items
  }
  return []
})

const customerInfo = computed(() => {
  if (props.order?.customerInfo) {
    return props.order.customerInfo
  }
  return {
    name: '',
    email: '',
    phone: '',
    address: ''
  }
})

const subtotal = computed(() => {
  if (props.order?.total) {
    return props.order.total
  }
  return orderItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const discount = computed(() => {
  return 0 // Can be added if discount is stored in order
})

const tax = computed(() => {
  return null // Can be added if tax is stored in order
})

const grandTotal = computed(() => {
  const amountAfterDiscount = Math.max(0, subtotal.value - discount.value)
  const taxAmount = tax.value ? tax.value.amount : 0
  return amountAfterDiscount + taxAmount
})

const printInvoice = () => {
  window.print()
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

@media print {
  .fixed {
    position: static;
  }

  button {
    display: none;
  }
}
</style>

