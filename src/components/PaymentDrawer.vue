<template>
  <!-- Overlay -->
  <Teleport to="body">
    <Transition name="drawer-overlay">
      <div v-if="show" class="fixed inset-0 bg-black/50 z-[60]" @click="$emit('close')"></div>
    </Transition>

    <!-- Drawer -->
    <Transition name="drawer">
      <div v-if="show"
        class="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-xl z-[60] flex flex-col">
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ t('payment.title') }}</h2>
          <button @click="$emit('close')"
            class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-sm transition-colors">
            <svg class="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Tabs -->
        <div class="flex border-b border-gray-200 dark:border-gray-700">
          <button @click="activeTab = 'qr'" :class="activeTab === 'qr'
            ? 'border-b-2 border-primary text-primary font-semibold'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'"
            class="flex-1 px-4 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
            {{ t('payment.qrCode') }}
          </button>
          <button @click="activeTab = 'card'" :class="activeTab === 'card'
            ? 'border-b-2 border-primary text-primary font-semibold'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'"
            class="flex-1 px-4 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            {{ t('payment.visaCard') }}
          </button>
        </div>

        <!-- Content -->
        <div class="flex-1 overflow-y-auto p-4">
          <!-- Delivery Address Section (Common for both tabs) -->
          <div class="mb-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {{ t('payment.deliveryAddress') }}
            </h3>
            <div class="space-y-4">
              <div>

                <textarea v-model="deliveryAddress.address" rows="3"
                  class="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary"
                  :placeholder="t('payment.addressPlaceholder')"></textarea>
              </div>
            </div>
          </div>

          <!-- QR Code Tab Content -->
          <div v-if="activeTab === 'qr'" class="space-y-4">
            <div class="bg-gray-50 dark:bg-gray-700 rounded-sm p-6 text-center">
              <h4
                class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center justify-center gap-2">

                {{ t('payment.scanQRCode') }}
              </h4>
              <!-- QR Code Image -->
              <div
                class="bg-white dark:bg-gray-800 p-4 rounded-sm inline-block mb-4 cursor-pointer hover:opacity-90 transition-opacity"
                @click="showQRCodeModal = true">
                <img :src="qrCodeImage" :alt="t('payment.qrCode')" class="w-64 h-64 object-contain rounded-sm" />
              </div>
              <p class="text-xs text-gray-600 dark:text-gray-400">{{ t('payment.qrCodeInstruction') }}</p>
            </div>
          </div>

          <!-- Visa Card Tab Content -->
          <div v-if="activeTab === 'card'" class="space-y-4">
            <!-- Payment Method Logos -->
            <div class="mb-6">
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">{{ t('payment.acceptedCards') }}</p>
              <div class="bg-white dark:bg-gray-700 rounded-sm p-4 border border-gray-200 dark:border-gray-600">
                <img :src="paymentLogosImage" :alt="t('payment.acceptedCards')" class="w-full h-auto object-contain" />
              </div>
            </div>
            <div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                {{ t('payment.cardDetails') }}
              </h4>
              <div class="space-y-4">
                <div>
                  <label class="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {{ t('payment.cardNumber') }}
                  </label>
                  <div class="relative">
                    <input v-model="cardDetails.cardNumber" type="text" maxlength="19"
                      class="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary"
                      :placeholder="t('payment.cardNumberPlaceholder')" @input="formatCardNumber" />
                    <svg
                      class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {{ t('payment.expiryDate') }}
                    </label>
                    <div class="relative">
                      <input v-model="cardDetails.expiryDate" type="text" maxlength="5"
                        class="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary"
                        :placeholder="t('payment.expiryDatePlaceholder')" @input="formatExpiryDate" />
                      <svg
                        class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <label class="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {{ t('payment.cvv') }}
                    </label>
                    <div class="relative">
                      <input v-model="cardDetails.cvv" type="text" maxlength="4"
                        class="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary"
                        :placeholder="t('payment.cvvPlaceholder')" />
                      <svg
                        class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label class="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {{ t('payment.cardholderName') }}
                  </label>
                  <div class="relative">
                    <input v-model="cardDetails.cardholderName" type="text"
                      class="w-full px-3 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary"
                      :placeholder="t('payment.cardholderNamePlaceholder')" />
                    <svg
                      class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer with Submit Button -->
        <div class="border-t border-gray-200 dark:border-gray-700 p-4">
          <button @click="handleSubmit"
            class="w-full px-4 py-3 bg-primary text-white rounded-sm hover:bg-primary-dark transition-colors font-medium flex items-center justify-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            {{ t('payment.submit') }}
          </button>
        </div>
      </div>
    </Transition>

    <!-- QR Code Modal -->
    <Teleport to="body">
      <Transition name="modal-overlay">
        <div v-if="showQRCodeModal" class="fixed inset-0 z-[70] flex items-center justify-center p-4"
          @click.self="showQRCodeModal = false">
          <!-- Overlay -->
          <div class="absolute inset-0 bg-black/70" @click="showQRCodeModal = false"></div>
          <!-- Modal Content -->
          <div class="relative bg-white dark:bg-gray-800 rounded-sm p-6 max-w-2xl w-full shadow-2xl">
            <!-- Close Button -->
            <button @click="showQRCodeModal = false"
              class="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-sm transition-colors">
              <svg class="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <!-- QR Code Image -->
            <div class="text-center">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">{{ t('payment.scanQRCode') }}</h3>
              <div class="bg-white dark:bg-gray-700 p-6 rounded-sm inline-block">
                <img :src="qrCodeImage" :alt="t('payment.qrCode')"
                  class="w-full max-w-md h-auto object-contain rounded-sm" />
              </div>
              <p class="text-sm text-gray-600 dark:text-gray-400 mt-4">{{ t('payment.qrCodeInstruction') }}</p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </Teleport>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import { useCart } from '../composables/useCart.js'
import { useOrders } from '../composables/useOrders.js'
import { useAuth } from '../composables/useAuth.js'
import qrCodeImage from '../assets/QRcode.png'
import paymentLogosImage from '../assets/image.png'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'success'])

const { t } = useI18n()
const { cartItems, cartTotal, clearCart } = useCart()
const { createOrder } = useOrders()
const { getCurrentUser } = useAuth()

const activeTab = ref('qr')
const showQRCodeModal = ref(false)

// Helper function to get full user info from localStorage
const getUsers = () => {
  try {
    const saved = localStorage.getItem('website_users')
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.error('Error loading users:', error)
    return []
  }
}

const deliveryAddress = reactive({
  address: ''
})

const cardDetails = reactive({
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  cardholderName: ''
})

const formatCardNumber = (event) => {
  let value = event.target.value.replace(/\s/g, '')
  let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value
  if (formattedValue.length <= 19) {
    cardDetails.cardNumber = formattedValue
  }
}

const formatExpiryDate = (event) => {
  let value = event.target.value.replace(/\D/g, '')
  if (value.length >= 2) {
    value = value.substring(0, 2) + '/' + value.substring(2, 4)
  }
  cardDetails.expiryDate = value
}

const handleSubmit = () => {
  // Validate delivery address
  if (!deliveryAddress.address) {
    alert(t('payment.addressRequired'))
    return
  }

  // Validate payment method
  if (activeTab.value === 'card') {
    if (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardholderName) {
      alert(t('payment.cardDetailsRequired'))
      return
    }
  }

  // Get current user info
  const currentUser = getCurrentUser()
  const users = getUsers()
  const fullUserInfo = currentUser ? users.find(u => u.id === currentUser.id) : null

  // Create order with customer info from account
  const customerInfo = {
    name: fullUserInfo?.name || currentUser?.name || '',
    email: fullUserInfo?.email || currentUser?.email || '',
    phone: fullUserInfo?.phone || '',
    address: deliveryAddress.address,
    paymentMethod: activeTab.value === 'qr' ? 'qr_code' : 'visa_card',
    paymentDetails: activeTab.value === 'card' ? { ...cardDetails } : null
  }

  const order = createOrder(cartItems.value, customerInfo)
  clearCart()
  emit('success', order)
  emit('close')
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

/* Modal Overlay Transition */
.modal-overlay-enter-active,
.modal-overlay-leave-active {
  transition: opacity 0.3s ease;
}

.modal-overlay-enter-active>div:last-child,
.modal-overlay-leave-active>div:last-child {
  transition: transform 0.3s ease;
}

.modal-overlay-enter-from {
  opacity: 0;
}

.modal-overlay-enter-from>div:last-child {
  transform: scale(0.9);
}

.modal-overlay-enter-to {
  opacity: 1;
}

.modal-overlay-enter-to>div:last-child {
  transform: scale(1);
}

.modal-overlay-leave-from {
  opacity: 1;
}

.modal-overlay-leave-from>div:last-child {
  transform: scale(1);
}

.modal-overlay-leave-to {
  opacity: 0;
}

.modal-overlay-leave-to>div:last-child {
  transform: scale(0.9);
}
</style>
