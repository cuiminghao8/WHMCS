<script setup lang="ts">
import { useRouter, RouterLink } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const router = useRouter();

async function handleLogout() {
  await auth.logout();
  router.push({ name: 'login' });
}
</script>

<template>
  <header style="background:#fff;border-bottom:1px solid #d0d7de">
    <div class="container row" style="justify-content:space-between">
      <nav class="row" style="gap:16px">
        <RouterLink to="/invoices">Invoices</RouterLink>
        <RouterLink to="/tickets">Tickets</RouterLink>
      </nav>
      <div class="row" v-if="auth.isAuthenticated">
        <span class="muted">{{ auth.user?.firstname }} {{ auth.user?.lastname }}</span>
        <button @click="handleLogout">Log out</button>
      </div>
    </div>
  </header>
</template>
