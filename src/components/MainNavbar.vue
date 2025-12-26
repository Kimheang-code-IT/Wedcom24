<template>
  <nav class="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
    <div class="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <router-link to="/" class="flex items-center space-x-3 hover:opacity-80 transition-opacity group">
            <div
              class="bg-gradient-to-br from-primary to-primary-dark p-1  rounded-full shadow-md group-hover:shadow-lg transition-shadow">
              <svg class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="6" width="12" height="8" rx="2" fill="currentColor" opacity="0.9" />
                <circle cx="12" cy="10" r="3.5" fill="none" stroke="white" stroke-width="1.5" />
                <circle cx="12" cy="10" r="2" fill="white" opacity="0.3" />
                <circle cx="12" cy="10" r="1" fill="white" />
                <path d="M9 14 L12 17 L15 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                  stroke-linejoin="round" fill="none" />
                <rect x="10.5" y="17" width="3" height="2" rx="0.5" fill="currentColor" />
                <circle cx="16.5" cy="8.5" r="1.5" fill="#10b981" />
              </svg>
            </div>
            <span class="text-2xl font-bold text-primary hidden sm:block">
              <span class="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">Webcam24</span>
            </span>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-10">
          <router-link to="/"
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium px-3 py-2"
            active-class="text-primary dark:text-primary">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>{{ t('nav.home') }}</span>
          </router-link>
          <router-link to="/shop"
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium px-3 py-2"
            active-class="text-primary dark:text-primary">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>{{ t('nav.shop') }}</span>
          </router-link>
          <router-link to="/services"
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium px-3 py-2"
            active-class="text-primary dark:text-primary">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>{{ t('nav.aboutMe') }}</span>
          </router-link>
          <router-link to="/contact"
            class="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium px-3 py-2"
            active-class="text-primary dark:text-primary">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{{ t('nav.contact') }}</span>
          </router-link>
        </div>

        <!-- Right Side Actions -->
        <div class="flex items-center space-x-4">
          <!-- Search Button -->
          <button @click="openSearchDialog"
            class="flex items-center gap-2 px-2 py-[4px] text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span class="hidden sm:inline text-[12px]">Ctrl+S</span>
          </button>
          <!-- Dark Mode Toggle Switch -->
          <button @click="toggleDarkMode"
            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors "
            :class="isDarkMode ? 'bg-gray-700' : 'bg-gray-200'"
            :title="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'">
            <!-- Toggle Handle -->
            <span class="inline-block h-5 w-5 transform rounded-full shadow-lg transition-all duration-200" :class="isDarkMode
              ? 'translate-x-6 bg-gray-700 border border-gray-600'
              : 'translate-x-0.5 bg-white border border-gray-200'">
              <!-- Sun Icon (Light Mode) -->
              <svg v-if="!isDarkMode" class="h-4 w-4 text-gray-600 absolute top-0.5 left-0.5" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <!-- Moon Icon (Dark Mode) -->
              <svg v-else class="h-4 w-4 text-gray-200 absolute top-0.5 left-0.5" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </span>
          </button>
          <!-- Telegram Icon -->
          <a href="https://t.me/webcam24" target="_blank" rel="noopener noreferrer"
            class="text-[#0088cc] hover:text-[#006699] transition-colors p-2" title="Telegram">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
          </a>
          <!-- Cart Icon -->
          <button @click="openCartDrawer"
            class="relative text-gray-600 dark:text-gray-300 hover:text-primary transition-colors p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span v-if="cartCount > 0"
              class="absolute top-0 right-0 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {{ cartCount }}
            </span>
          </button>
          <!-- Language Switcher -->
          <div class="relative">
            <button @click="toggleLanguageDropdown"
              class="flex items-center gap-2 px-3 py-2 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Change Language">
              <svg class="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                {{ currentLanguage?.code === 'en' ? 'English' : currentLanguage?.code === 'km' ? 'ខ្មែរ' : '中文' }}
              </span>
              <svg class="w-4 h-4 text-gray-600 dark:text-gray-300 transition-transform"
                :class="{ 'rotate-180': showLanguageDropdown }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Language Dropdown -->
            <div v-if="showLanguageDropdown"
              class="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
              <button @click="selectLanguage('en')"
                class="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                :class="{ 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400': currentLanguage?.code === 'en' }">
                <span>English</span>
                <svg v-if="currentLanguage?.code === 'en'" class="h-4 w-4 ml-auto" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </button>
              <button @click="selectLanguage('km')"
                class="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                :class="{ 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400': currentLanguage?.code === 'km' }">
                <span>ខ្មែរ</span>
                <svg v-if="currentLanguage?.code === 'km'" class="h-4 w-4 ml-auto" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </button>
              <button @click="selectLanguage('zh')"
                class="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                :class="{ 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400': currentLanguage?.code === 'zh' }">
                <span>中文</span>
                <svg v-if="currentLanguage?.code === 'zh'" class="h-4 w-4 ml-auto" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </button>
            </div>
          </div>



          <!-- Profile Dropdown -->
          <div class="relative">
            <button @click="toggleProfileDropdown"
              class="flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-sm px-2 py-1 transition-colors">
              <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                {{ customerInitials }}
              </div>

            </button>

            <!-- Profile Dropdown Menu -->
            <div v-if="showProfileDropdown"
              class="absolute right-0 mt-2 w-52 bg-white dark:bg-gray-800 rounded-sm shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
              <!-- Customer Info -->
              <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ customerName }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">{{ customerEmail || 'guest@example.com' }}</p>
              </div>

              <!-- Actions -->
              <div class="px-2 py-2">
                <div v-if="!isAuthenticated" class="px-4 py-2 space-y-2">
                  <router-link to="/login"
                    class="block w-full text-center px-4 py-2 text-sm bg-primary text-white rounded-sm hover:bg-primary-dark transition-colors font-medium">
                    {{ t('auth.login') }}
                  </router-link>
                  <router-link to="/register"
                    class="block w-full text-center px-4 py-2 text-sm text-primary hover:text-primary-dark transition-colors font-medium">
                    {{ t('auth.register') }}
                  </router-link>
                </div>
                <template v-else>
                  <button @click="viewOrders"
                    class="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {{ t('nav.orders') }}
                  </button>
                  <button @click="viewOrderHistory"
                    class="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {{ t('nav.orderHistory') }}
                  </button>
                  <button @click="viewTracking"
                    class="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {{ t('nav.tracking') }}
                  </button>
                  <div class="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                  <button @click="handleLogout"
                    class="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    {{ t('auth.logout') }}
                  </button>
                </template>
              </div>
            </div>
          </div>

          <!-- Mobile Menu Button -->
          <button @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden pb-4 space-y-3 border-t border-gray-200 dark:border-gray-700">
        <router-link to="/"
          class="flex items-center space-x-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-sm transition-colors"
          active-class="text-primary dark:text-primary" @click="mobileMenuOpen = false">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>{{ t('nav.home') }}</span>
        </router-link>
        <router-link to="/shop"
          class="flex items-center space-x-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-sm transition-colors"
          active-class="text-primary dark:text-primary" @click="mobileMenuOpen = false">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span>{{ t('nav.shop') }}</span>
        </router-link>
        <router-link to="/services"
          class="flex items-center space-x-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-sm transition-colors"
          active-class="text-primary dark:text-primary" @click="mobileMenuOpen = false">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>{{ t('nav.aboutMe') }}</span>
        </router-link>
        <router-link to="/contact"
          class="flex items-center space-x-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-sm transition-colors"
          active-class="text-primary dark:text-primary" @click="mobileMenuOpen = false">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>{{ t('nav.contact') }}</span>
        </router-link>
        <button @click="openSearchDialog; mobileMenuOpen = false"
          class="flex items-center space-x-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-sm w-full text-left transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span>{{ t('nav.search') }}</span>
        </button>
      </div>
    </div>

    <!-- Search Dialog -->
    <SearchDialog :show="showSearchDialog" @close="closeSearchDialog" />

    <!-- Cart Drawer -->
    <CartDrawer :show="showCartDrawer" @close="closeCartDrawer" @checkout="openPaymentDrawer" />

    <!-- Payment Drawer -->
    <PaymentDrawer :show="showPaymentDrawer" @close="closePaymentDrawer" @success="handlePaymentSuccess" />
    <InvoiceDrawer :show="showInvoiceDrawer" :order="selectedOrder" @close="closeInvoiceDrawer" />
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n.js'
import { useCart } from '../composables/useCart.js'
import { useAuth } from '../composables/useAuth.js'
import { useDarkMode } from '../composables/useDarkMode.js'
import SearchDialog from './SearchDialog.vue'
import CartDrawer from './CartDrawer.vue'
import PaymentDrawer from './PaymentDrawer.vue'
import InvoiceDrawer from './InvoiceDrawer.vue'

const router = useRouter()

// State
const mobileMenuOpen = ref(false)
const showProfileDropdown = ref(false)
const showLanguageDropdown = ref(false)
const showSearchDialog = ref(false)
const showCartDrawer = ref(false)
const showPaymentDrawer = ref(false)
const showInvoiceDrawer = ref(false)
const selectedOrder = ref(null)

// Composables
const { user, isAuthenticated, logout } = useAuth()
const { cartCount } = useCart()
const { currentLanguage, setLanguage, t } = useI18n()
const { isDarkMode, toggleDarkMode } = useDarkMode()

// Computed
const customerName = computed(() => user.value?.name || 'Guest User')
const customerEmail = computed(() => user.value?.email || 'guest@example.com')
const customerInitials = computed(() => {
  if (!user.value?.name) return 'GU'
  const names = user.value.name.split(' ')
  return names.length >= 2
    ? (names[0][0] + names[1][0]).toUpperCase()
    : user.value.name.substring(0, 2).toUpperCase()
})

// Methods
const toggleProfileDropdown = () => {
  showProfileDropdown.value = !showProfileDropdown.value
  showLanguageDropdown.value = false
}

const toggleLanguageDropdown = () => {
  showLanguageDropdown.value = !showLanguageDropdown.value
  showProfileDropdown.value = false
}

const selectLanguage = (langCode) => {
  setLanguage(langCode)
  showLanguageDropdown.value = false
}

const viewOrders = () => {
  showProfileDropdown.value = false
  router.push('/order')
}

const viewOrderHistory = () => {
  showProfileDropdown.value = false
  router.push('/order-history')
}

const viewTracking = () => {
  showProfileDropdown.value = false
  router.push('/tracking')
}

const handleLogout = () => {
  logout()
  showProfileDropdown.value = false
  router.push('/login')
}

const openSearchDialog = () => {
  showSearchDialog.value = true
}

const closeSearchDialog = () => {
  showSearchDialog.value = false
}

const openCartDrawer = () => {
  showCartDrawer.value = true
}

const closeCartDrawer = () => {
  showCartDrawer.value = false
}

const openPaymentDrawer = () => {
  showCartDrawer.value = false
  showPaymentDrawer.value = true
}

const closePaymentDrawer = () => {
  showPaymentDrawer.value = false
}

const handlePaymentSuccess = (order) => {
  // Show invoice drawer with the created order
  selectedOrder.value = order
  closePaymentDrawer()
  showInvoiceDrawer.value = true
}

const closeInvoiceDrawer = () => {
  showInvoiceDrawer.value = false
  selectedOrder.value = null
}

const openInvoiceDrawer = (order) => {
  selectedOrder.value = order
  showInvoiceDrawer.value = true
}

// Keyboard shortcut handler for Ctrl+S
const handleKeyDown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault()
    openSearchDialog()
  }
}

const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    showProfileDropdown.value = false
    showLanguageDropdown.value = false
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeyDown)
})
</script>
