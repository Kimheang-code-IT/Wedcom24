<template>
  <div
    class="h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center px-4 py-8 overflow-y-auto relative">
    <!-- Back to Shop Link - Top Left -->
    <div class="absolute top-16 left-80 z-10">
      <router-link to="/shop"
        class="inline-flex items-center gap-2 px-4 py-2.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary hover:border-primary hover:bg-white dark:hover:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-200 group">
        <svg class="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>{{ t('auth.backToShop') }}</span>
      </router-link>
    </div>

    <div class="w-full max-w-md">
      <!-- Logo Section -->
      <div class="text-center mb-4">
        <div class="inline-flex items-center justify-center mb-2">
          <div class="bg-gradient-to-br from-primary to-primary-dark p-2   rounded-full shadow-lg">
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
        </div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-1">
          <span class="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">Webcam24</span>
        </h1>
        <p class="text-gray-600 dark:text-gray-300 text-sm">{{ t('auth.registerSubtitle') }}</p>
      </div>

      <!-- Register Card -->
      <div
        class="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        <!-- Decorative Top Bar -->
        <div class="h-1 bg-gradient-to-r from-primary via-primary-dark to-primary"></div>

        <div class="py-5 px-6">
          <!-- Step Indicator -->
          <div class="flex items-center justify-center mb-6">
            <div class="flex items-center">
              <!-- Step 1 -->
              <div class="flex items-center">
                <div :class="[
                  'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all',
                  currentStep >= 1 ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                ]">
                  <span v-if="currentStep > 1">✓</span>
                  <span v-else>1</span>
                </div>
                <span :class="[
                  'ml-2 text-xs font-medium',
                  currentStep >= 1 ? 'text-primary' : 'text-gray-500 dark:text-gray-400'
                ]">{{ t('auth.step1') }}</span>
              </div>
              <!-- Connector -->
              <div :class="[
                'w-12 h-0.5 mx-3 transition-all',
                currentStep > 1 ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'
              ]"></div>
              <!-- Step 2 -->
              <div class="flex items-center">
                <div :class="[
                  'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all',
                  currentStep >= 2 ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                ]">2</div>
                <span :class="[
                  'ml-2 text-xs font-medium',
                  currentStep >= 2 ? 'text-primary' : 'text-gray-500 dark:text-gray-400'
                ]">{{ t('auth.step2') }}</span>
              </div>
            </div>
          </div>

          <!-- Step 1: Personal Information -->
          <div v-show="currentStep === 1" class="space-y-3.5">
            <!-- Full Name -->
            <div>
              <label for="name" class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                {{ t('auth.name') }} <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input id="name" v-model="name" type="text" required :class="[
                  'w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500',
                  errors.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600'
                ]" :placeholder="t('auth.namePlaceholder')" @blur="validateName" @input="errors.name = ''" />
              </div>
              <p v-if="errors.name" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd" />
                </svg>
                {{ errors.name }}
              </p>
            </div>

            <!-- Phone -->
            <div>
              <label for="phone" class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                {{ t('auth.phone') }} <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <input id="phone" v-model="phone" type="tel" required :class="[
                  'w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all',
                  errors.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600'
                ]" :placeholder="t('auth.phonePlaceholder')" @blur="validatePhone" @input="errors.phone = ''" />
              </div>
              <p v-if="errors.phone" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd" />
                </svg>
                {{ errors.phone }}
              </p>
            </div>

            <!-- Province -->
            <div>
              <label for="province" class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                {{ t('auth.province') }} <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                  </svg>
                </div>
                <select id="province" v-model="province" required :class="[
                  'w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all appearance-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600',
                  errors.province ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600'
                ]" @change="onProvinceChange">
                  <option value="">{{ t('auth.selectProvince') }}</option>
                  <option v-for="p in provinces" :key="p.id" :value="p.id">{{ p.name }}</option>
                </select>
                <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              <p v-if="errors.province" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd" />
                </svg>
                {{ errors.province }}
              </p>
            </div>

            <!-- District and Commune in same line -->
            <div class="grid grid-cols-2 gap-3">
              <!-- District -->
              <div>
                <label for="district" class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {{ t('auth.district') }} <span class="text-red-500">*</span>
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                      viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <select id="district" v-model="district" :disabled="!province" required :class="[
                    'w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all appearance-none',
                    errors.district ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600',
                    province ? 'bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600 text-gray-900 dark:text-white' : 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed text-gray-500 dark:text-gray-400'
                  ]" @change="onDistrictChange">
                    <option value="">{{ t('auth.selectDistrict') }}</option>
                    <option v-for="d in availableDistricts" :key="d.id" :value="d.id">{{ d.name }}</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                      viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <p v-if="errors.district" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clip-rule="evenodd" />
                  </svg>
                  {{ errors.district }}
                </p>
              </div>

              <!-- Commune -->
              <div>
                <label for="commune" class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {{ t('auth.commune') }} <span class="text-red-500">*</span>
                </label>
                <div class="relative">
                  <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                      viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <select id="commune" v-model="commune" :disabled="!district" required :class="[
                    'w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all appearance-none',
                    errors.commune ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-300 dark:border-gray-600',
                    district ? 'bg-gray-50 dark:bg-gray-700 focus:bg-white dark:focus:bg-gray-600 text-gray-900 dark:text-white' : 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed text-gray-500 dark:text-gray-400'
                  ]">
                    <option value="">{{ t('auth.selectCommune') }}</option>
                    <option v-for="c in availableCommunes" :key="c.id" :value="c.id">{{ c.name }}</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                      viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <p v-if="errors.commune" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clip-rule="evenodd" />
                  </svg>
                  {{ errors.commune }}
                </p>
              </div>
            </div>

            <!-- Next Button -->
            <button type="button" @click="nextStep"
              class="w-full bg-gradient-to-r from-primary to-primary-dark text-white py-2.5 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-semibold text-sm flex items-center justify-center gap-2">
              <span>{{ t('auth.next') }}</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <!-- Step 2: Account Information -->
          <div v-show="currentStep === 2" class="space-y-3.5">
            <!-- Email -->
            <div>
              <label for="email" class="block text-xs font-semibold text-gray-700 mb-1">
                {{ t('auth.email') }} <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input id="email" v-model="email" type="email" required :class="[
                  'w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all',
                  errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50 focus:bg-white'
                ]" :placeholder="t('auth.emailPlaceholder')" @blur="validateEmail" @input="errors.email = ''" />
              </div>
              <p v-if="errors.email" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd" />
                </svg>
                {{ errors.email }}
              </p>
            </div>

            <!-- Password -->
            <div>
              <label for="password" class="block text-xs font-semibold text-gray-700 mb-1">
                {{ t('auth.password') }} <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" required :class="[
                  'w-full pl-9 pr-10 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all',
                  errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50 focus:bg-white'
                ]" :placeholder="t('auth.passwordPlaceholder')" @blur="validatePassword"
                  @input="errors.password = ''" />
                <button type="button" @click="showPassword = !showPassword"
                  class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                  <svg v-if="showPassword" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                  <svg v-else class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
              <p v-if="errors.password" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd" />
                </svg>
                {{ errors.password }}
              </p>
            </div>

            <!-- Confirm Password -->
            <div>
              <label for="confirmPassword" class="block text-xs font-semibold text-gray-700 mb-1">
                {{ t('auth.confirmPassword') }} <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <svg class="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <input id="confirmPassword" v-model="confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
                  required :class="[
                    'w-full pl-9 pr-10 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all',
                    errors.confirmPassword ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-gray-50 focus:bg-white'
                  ]" :placeholder="t('auth.confirmPasswordPlaceholder')" @blur="validateConfirmPassword"
                  @input="errors.confirmPassword = ''" />
                <button type="button" @click="showConfirmPassword = !showConfirmPassword"
                  class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                  <svg v-if="showConfirmPassword" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                  <svg v-else class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
              <p v-if="errors.confirmPassword" class="mt-1 text-xs text-red-600 flex items-center gap-1">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd" />
                </svg>
                {{ errors.confirmPassword }}
              </p>
            </div>

            <!-- Error Message -->
            <div v-if="errorMessage"
              class="bg-red-50 border-l-4 border-red-500 rounded-lg p-3 flex items-start gap-2 animate-fade-in">
              <svg class="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clip-rule="evenodd" />
              </svg>
              <p class="text-xs text-red-700">{{ errorMessage }}</p>
            </div>

            <!-- Success Message -->
            <div v-if="successMessage"
              class="bg-green-50 border-l-4 border-green-500 rounded-lg p-3 flex items-start gap-2 animate-fade-in">
              <svg class="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd" />
              </svg>
              <p class="text-xs text-green-700">{{ successMessage }}</p>
            </div>

            <!-- Navigation Buttons -->
            <div class="flex gap-3">
              <button type="button" @click="prevStep"
                class="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-lg hover:bg-gray-200 transition-all duration-200 font-semibold text-sm flex items-center justify-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
                <span>{{ t('auth.back') }}</span>
              </button>
              <button type="submit" @click="handleRegister" :disabled="isLoading"
                class="flex-1 bg-gradient-to-r from-primary to-primary-dark text-white py-2.5 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2">
                <svg v-if="isLoading" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none"
                  viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                  </path>
                </svg>
                <span>{{ isLoading ? t('auth.registering') : t('auth.register') }}</span>
              </button>
            </div>
          </div>

          <!-- Login Link -->
          <div class="text-center pt-3 border-t border-gray-200 mt-4">
            <p class="text-xs text-gray-600">
              {{ t('auth.haveAccount') }}
              <router-link to="/login"
                class="font-semibold text-primary hover:text-primary-dark transition-colors ml-1">
                {{ t('auth.login') }}
              </router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'
import { useI18n } from '../composables/useI18n.js'
import { provinces, districts, communes } from '../data/cambodia-locations.js'

const router = useRouter()
const route = useRoute()
const { register } = useAuth()
const { t } = useI18n()

const currentStep = ref(1)
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const phone = ref('')
const province = ref('')
const district = ref('')
const commune = ref('')
const errors = ref({})
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

const availableDistricts = computed(() => {
  if (!province.value) return []
  return districts[province.value] || []
})

const availableCommunes = computed(() => {
  if (!district.value) return []
  return communes[district.value] || []
})

const onProvinceChange = () => {
  district.value = ''
  commune.value = ''
  errors.value.district = ''
  errors.value.commune = ''
}

const onDistrictChange = () => {
  commune.value = ''
  errors.value.commune = ''
}

const validateName = () => {
  if (!name.value.trim()) {
    errors.value.name = t('auth.nameRequired')
    return false
  }
  if (name.value.trim().length < 2) {
    errors.value.name = t('auth.nameMinLength')
    return false
  }
  return true
}

const validatePhone = () => {
  if (!phone.value.trim()) {
    errors.value.phone = t('auth.phoneRequired')
    return false
  }
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  if (!phoneRegex.test(phone.value.trim())) {
    errors.value.phone = t('auth.invalidPhone')
    return false
  }
  const digitsOnly = phone.value.replace(/\D/g, '')
  if (digitsOnly.length < 8) {
    errors.value.phone = t('auth.phoneMinLength')
    return false
  }
  return true
}

const validateProvince = () => {
  if (!province.value) {
    errors.value.province = t('auth.provinceRequired')
    return false
  }
  return true
}

const validateDistrict = () => {
  if (!district.value) {
    errors.value.district = t('auth.districtRequired')
    return false
  }
  return true
}

const validateCommune = () => {
  if (!commune.value) {
    errors.value.commune = t('auth.communeRequired')
    return false
  }
  return true
}

const validateEmail = () => {
  if (!email.value) {
    errors.value.email = t('auth.emailRequired')
    return false
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) {
    errors.value.email = t('auth.invalidEmail')
    return false
  }
  return true
}

const validatePassword = () => {
  if (!password.value) {
    errors.value.password = t('auth.passwordRequired')
    return false
  }
  if (password.value.length < 6) {
    errors.value.password = t('auth.passwordMinLength')
    return false
  }
  return true
}

const validateConfirmPassword = () => {
  if (!confirmPassword.value) {
    errors.value.confirmPassword = t('auth.confirmPasswordRequired')
    return false
  }
  if (password.value !== confirmPassword.value) {
    errors.value.confirmPassword = t('auth.passwordsDoNotMatch')
    return false
  }
  return true
}

const validateStep1 = () => {
  errors.value = {}
  return validateName() && validatePhone() && validateProvince() && validateDistrict() && validateCommune()
}

const validateStep2 = () => {
  errors.value = {}
  return validateEmail() && validatePassword() && validateConfirmPassword()
}

const nextStep = () => {
  if (validateStep1()) {
    currentStep.value = 2
  }
}

const prevStep = () => {
  currentStep.value = 1
}

const handleRegister = async (e) => {
  e.preventDefault()
  errors.value = {}
  errorMessage.value = ''
  successMessage.value = ''

  if (!validateStep2()) {
    return
  }

  isLoading.value = true

  try {
    // Get location names
    const selectedProvince = provinces.find(p => p.id === province.value)
    const selectedDistrict = availableDistricts.value.find(d => d.id === district.value)
    const selectedCommune = availableCommunes.value.find(c => c.id === commune.value)

    // Build full address from location selections
    const fullAddress = `${selectedCommune?.name || commune.value}, ${selectedDistrict?.name || district.value}, ${selectedProvince?.name || province.value}`

    const result = register({
      name: name.value.trim(),
      email: email.value.trim(),
      password: password.value,
      phone: phone.value.trim(),
      address: fullAddress
    })

    if (result.success) {
      successMessage.value = t('auth.registerSuccess')
      setTimeout(() => {
        const redirectTo = route.query.redirect || '/shop'
        router.push(redirectTo)
      }, 1500)
    } else {
      errorMessage.value = result.message || t('auth.registerError')
    }
  } catch (error) {
    errorMessage.value = t('auth.registerError')
  } finally {
    isLoading.value = false
  }
}
</script>
