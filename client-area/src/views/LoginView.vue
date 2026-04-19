<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { ApiError } from '../api/client';

const email = ref('');
const password = ref('');
const error = ref<string | null>(null);
const submitting = ref(false);

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

async function submit() {
  error.value = null;
  submitting.value = true;
  try {
    await auth.login(email.value, password.value);
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/invoices';
    router.push(redirect);
  } catch (err) {
    error.value = err instanceof ApiError && err.status === 401
      ? 'Invalid email or password.'
      : 'Login failed. Try again.';
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="card stack" style="max-width:420px;margin:48px auto">
    <h1 style="margin:0">Sign in</h1>
    <form class="stack" @submit.prevent="submit">
      <label>
        Email
        <input v-model="email" type="email" autocomplete="username" required />
      </label>
      <label>
        Password
        <input v-model="password" type="password" autocomplete="current-password" required />
      </label>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="submitting">{{ submitting ? 'Signing in…' : 'Sign in' }}</button>
    </form>
  </div>
</template>
