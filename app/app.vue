<script setup lang="ts">
// PrimeVue Menubar is used for the main blog navigation.
const items = [
  { label: 'Avaleht', icon: 'pi pi-home', to: '/' },
  { label: 'Cats', icon: 'pi pi-images', to: '/cats' },
  { label: 'Kittens', icon: 'pi pi-heart', to: '/kittens' },
  { label: 'Nuustik', icon: 'pi pi-paw', to: '/nuustik' },
  { label: 'Murka', icon: 'pi pi-cat', to: '/murka' },
];
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-surface-200 bg-surface-0">
      <div class="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">
        <NuxtLink to="/" class="text-xl font-bold">MM24 Blog</NuxtLink>
        <Menubar :model="items" class="flex-1">
          <template #item="{ item, props }">
            <NuxtLink v-if="item.to" :to="item.to" v-bind="props.action">
              <span v-if="item.icon" :class="item.icon" />
              <span>{{ item.label }}</span>
            </NuxtLink>
            <a v-else v-bind="props.action">
              <span>{{ item.label }}</span>
            </a>
          </template>
        </Menubar>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-4 py-8">
      <NuxtPage />
    </main>
  </div>
</template>
