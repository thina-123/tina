<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-white shadow-md">
      <div class="p-4 font-bold text-xl">My Dashboard</div>
      <nav class="mt-6">
        <RouterLink to="/" class="block px-4 py-2 hover:bg-gray-200">🏠 Dashboard</RouterLink>
        <RouterLink to="/reports" class="block px-4 py-2 hover:bg-gray-200">📊 Reports</RouterLink>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <header class="bg-white shadow p-4 flex justify-between">
        <h1 class="text-lg font-semibold">Dashboard</h1>
        <div>User</div>
      </header>

      <main class="p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>
