<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ticketsApi, type TicketSummary, type TicketStatus } from '../api/tickets';

const tickets = ref<TicketSummary[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const status = ref<TicketStatus | ''>('');

async function load() {
  loading.value = true;
  error.value = null;
  try {
    const data = await ticketsApi.list(status.value ? { status: status.value } : {});
    tickets.value = data.tickets;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load tickets.';
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<template>
  <div class="stack">
    <div class="row" style="justify-content:space-between">
      <h1 style="margin:0">Tickets</h1>
      <div class="row">
        <select v-model="status" @change="load" style="max-width:200px">
          <option value="">All statuses</option>
          <option value="Open">Open</option>
          <option value="Answered">Answered</option>
          <option value="Customer-Reply">Customer-Reply</option>
          <option value="Closed">Closed</option>
        </select>
        <RouterLink to="/tickets/new"><button>New ticket</button></RouterLink>
      </div>
    </div>
    <p v-if="loading" class="muted">Loading…</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <div v-else-if="tickets.length === 0" class="card muted">No tickets found.</div>
    <table v-else class="table card">
      <thead>
        <tr><th>#</th><th>Subject</th><th>Department</th><th>Last reply</th><th>Status</th></tr>
      </thead>
      <tbody>
        <tr v-for="t in tickets" :key="t.id">
          <td>{{ t.tid }}</td>
          <td><RouterLink :to="`/tickets/${t.id}`">{{ t.subject }}</RouterLink></td>
          <td>{{ t.department }}</td>
          <td>{{ t.lastreply }}</td>
          <td><span class="badge">{{ t.status }}</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
