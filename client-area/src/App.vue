<script setup lang="ts">
import { onMounted } from 'vue';
import { RouterView } from 'vue-router';
import AppNav from './components/AppNav.vue';
import { useAuthStore } from './stores/auth';

const auth = useAuthStore();
onMounted(() => auth.hydrate());
</script>

<template>
  <AppNav />
  <main class="container">
    <RouterView v-if="!auth.loading" />
    <p v-else class="muted">Loading…</p>
  </main>
</template>
