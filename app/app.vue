<script setup lang="ts">
// Element Plus menu is used for the main blog navigation.
const activeIndex = computed(() => {
  const path = useRoute().path;
  return path === '/' ? '/' : path;
});
const links = [
  { index: '/', label: 'Avaleht' },
  { index: '/cats', label: 'Cats' },
  { index: '/kittens', label: 'Kittens' },
  { index: '/nuustik', label: 'Nuustik' },
  { index: '/murka', label: 'Murka' },
];
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-gray-200">
      <div class="mx-auto flex max-w-7xl items-center gap-6 px-4 py-4">
        <NuxtLink to="/" class="text-xl font-bold">MM24 Blog</NuxtLink>
        <el-menu :default-active="activeIndex" mode="horizontal" router class="flex-1">
          <el-menu-item v-for="link in links" :key="link.index" :index="link.index">
            {{ link.label }}
          </el-menu-item>
        </el-menu>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-4 py-8">
      <NuxtPage />
    </main>
  </div>
</template>
