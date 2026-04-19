<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ticketsApi } from '../api/tickets';

const subject = ref('');
const message = ref('');
const deptid = ref<number>(1);
const submitting = ref(false);
const error = ref<string | null>(null);
const router = useRouter();

async function submit() {
  submitting.value = true;
  error.value = null;
  try {
    const { ticketid } = await ticketsApi.open({
      deptid: deptid.value,
      subject: subject.value,
      message: message.value,
    });
    router.push(`/tickets/${ticketid}`);
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to open ticket.';
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <form class="card stack" @submit.prevent="submit" style="max-width:640px">
    <h1 style="margin:0">New ticket</h1>
    <label>
      Department ID
      <input v-model.number="deptid" type="number" min="1" required />
    </label>
    <label>
      Subject
      <input v-model="subject" required />
    </label>
    <label>
      Message
      <textarea v-model="message" rows="8" required></textarea>
    </label>
    <p v-if="error" class="error">{{ error }}</p>
    <button type="submit" :disabled="submitting">{{ submitting ? 'Submitting…' : 'Open ticket' }}</button>
  </form>
</template>
