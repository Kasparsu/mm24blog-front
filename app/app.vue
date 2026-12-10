<script setup lang="ts">
// Nuxt UI NavigationMenu links to each page required by the assignment.
const links = [
  { label: 'Avaleht', to: '/' },
  { label: 'Cats', to: '/cats' },
  { label: 'Kittens', to: '/kittens' },
  { label: 'Nuustik', to: '/nuustik' },
  { label: 'Murka', to: '/murka' },
];
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-gray-200 bg-white dark:bg-gray-950">
      <UContainer class="flex flex-wrap items-center justify-between gap-4 py-4">
        <NuxtLink to="/" class="text-xl font-bold">MM24 Blog</NuxtLink>
        <UNavigationMenu :items="links" />
      </UContainer>
    </header>
    <main>
      <UContainer class="py-8">
        <NuxtPage />
      </UContainer>
    </main>
  </div>
</template>
