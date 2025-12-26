<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-5xl md:text-6xl font-bold mb-6">{{ t('about.heroTitleText') }}</h1>
          <p class="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
            {{ t('about.heroSubtitle') }}
          </p>
          <div class="flex justify-center gap-4">
            <router-link to="/shop"
              class="bg-white text-primary px-8 py-3 rounded-sm font-semibold hover:bg-gray-100 transition-colors">
              {{ t('about.exploreProducts') }}
            </router-link>
            <router-link to="/contact"
              class="bg-transparent border-2 border-white text-white px-8 py-3 rounded-sm font-semibold hover:bg-white/10 transition-colors">
              {{ t('about.contactUs') }}
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision Section -->
    <section class="py-16 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Mission -->
          <div class="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-sm p-8">
            <div class="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">{{ t('about.mission') }}</h2>
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              {{ t('about.missionText') }}
            </p>
          </div>

          <!-- Vision -->
          <div class="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-sm p-8">
            <div class="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">{{ t('about.vision') }}</h2>
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              {{ t('about.visionText') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Story Section -->
    <section class="py-16 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">{{ t('about.ourStory') }}</h2>
          <div class="w-24 h-1 bg-primary mx-auto"></div>
        </div>
        <div class="max-w-4xl mx-auto">
          <div class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-8 md:p-12">
            <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              {{ t('about.storyText1') }}
            </p>
            <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              {{ t('about.storyText2') }}
            </p>
            <p class="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {{ t('about.storyText3') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="py-16 bg-primary text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold mb-2">1000+</div>
            <div class="text-lg text-white/90">{{ t('about.happyCustomers') }}</div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold mb-2">500+</div>
            <div class="text-lg text-white/90">{{ t('about.products') }}</div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold mb-2">50+</div>
            <div class="text-lg text-white/90">{{ t('about.brands') }}</div>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold mb-2">5+</div>
            <div class="text-lg text-white/90">{{ t('about.yearsExperience') }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values Section -->
    <section class="py-16 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">{{ t('about.coreValues') }}</h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {{ t('about.coreValuesSubtitle') }}
          </p>
          <div class="w-24 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="value in coreValues" :key="value.title" class="text-center">
            <div class="bg-primary/10 dark:bg-primary/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="value.icon" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ value.title }}</h3>
            <p class="text-gray-600 dark:text-gray-300">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="py-16 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">{{ t('about.whyChooseUs') }}</h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {{ t('about.whyChooseUsSubtitle') }}
          </p>
          <div class="w-24 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="benefit in benefits" :key="benefit.title"
            class="bg-white dark:bg-gray-800 rounded-sm shadow-md p-6 hover:shadow-lg transition-shadow">
            <div class="bg-primary/10 dark:bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="benefit.icon" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ benefit.title }}</h3>
            <p class="text-gray-600 dark:text-gray-300">{{ benefit.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team/Founder Section -->
    <section class="py-16 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">{{ t('about.ourTeam') }}</h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {{ t('about.ourTeamSubtitle') }}
          </p>
          <div class="w-24 h-1 bg-primary mx-auto mt-4"></div>
        </div>
        <div class="max-w-4xl mx-auto">
          <div class="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-sm p-8 md:p-12">
            <div class="flex flex-col md:flex-row items-center gap-8">
              <div class="w-32 h-32 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span class="text-4xl font-bold text-white">W24</span>
              </div>
              <div class="text-center md:text-left">
                <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ t('about.founderName') }}</h3>
                <p class="text-primary font-semibold mb-4">{{ t('about.founderTitle') }}</p>
                <p class="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {{ t('about.founderBio') }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gradient-to-r from-primary to-primary-dark text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-bold mb-4">{{ t('about.ctaTitle') }}</h2>
        <p class="text-xl text-white/90 mb-8">
          {{ t('about.ctaSubtitle') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/shop"
            class="bg-white text-primary px-8 py-3 rounded-sm font-semibold hover:bg-gray-100 transition-colors">
            {{ t('about.startShopping') }}
          </router-link>
          <router-link to="/contact"
            class="bg-transparent border-2 border-white text-white px-8 py-3 rounded-sm font-semibold hover:bg-white/10 transition-colors">
            {{ t('about.getInTouch') }}
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

// Core Values Data
const coreValues = ref([
  {
    title: t('about.valueQuality'),
    description: t('about.valueQualityDesc'),
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    title: t('about.valueInnovation'),
    description: t('about.valueInnovationDesc'),
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  },
  {
    title: t('about.valueIntegrity'),
    description: t('about.valueIntegrityDesc'),
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
  },
  {
    title: t('about.valueExcellence'),
    description: t('about.valueExcellenceDesc'),
    icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
  }
])

// Benefits Data
const benefits = ref([
  {
    title: t('about.benefitExpert'),
    description: t('about.benefitExpertDesc'),
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
  },
  {
    title: t('about.benefitSupport'),
    description: t('about.benefitSupportDesc'),
    icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z'
  },
  {
    title: t('about.benefitQuality'),
    description: t('about.benefitQualityDesc'),
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z'
  }
])
</script>
