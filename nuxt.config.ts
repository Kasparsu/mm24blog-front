import Aura from '@primevue/themes/aura';

// PrimeVue Nuxt module with Aura theme and PrimeIcons.
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  telemetry: false,
  css: ['primeicons/primeicons.css'],
  modules: ['@primevue/nuxt-module'],
  primevue: {
    options: {
      theme: {
        preset: Aura,
      },
    },
  },
});
