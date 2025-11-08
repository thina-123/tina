<script setup>
import HelloWorld from '../components/HelloWorld.vue'
</script>

<template>
  <div class="home">
    <h1 class="text-3xl font-bold mb-6">Welcome Home</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="flex justify-center mb-4">
          <img src="/vite.svg" class="h-16" alt="Vite logo" />
        </div>
        <h2 class="text-xl font-semibold mb-2">Vite</h2>
        <p class="text-gray-600">Next Generation Frontend Tooling</p>
      </div>
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="flex justify-center mb-4">
          <img src="../assets/vue.svg" class="h-16" alt="Vue logo" />
        </div>
        <h2 class="text-xl font-semibold mb-2">Vue</h2>
        <p class="text-gray-600">The Progressive JavaScript Framework</p>
      </div>
    </div>
    <HelloWorld class="mt-8" msg="Welcome to Your Vue.js App" />
  </div>
</template>