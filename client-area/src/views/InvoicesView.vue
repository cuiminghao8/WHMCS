<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { invoicesApi, type InvoiceSummary, type InvoiceStatus } from '../api/invoices';

const invoices = ref<InvoiceSummary[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);
const status = ref<InvoiceStatus | ''>('');

async function load() {
  loading.value = true;
  error.value = null;
  try {
    const data = await invoicesApi.list(status.value ? { status: status.value } : {});
    invoices.value = data.invoices;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load invoices.';
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<template>
  <div class="stack">
    <div class="row" style="justify-content:space-between">
      <h1 style="margin:0">Invoices</h1>
      <select v-model="status" @change="load" style="max-width:180px">
        <option value="">All statuses</option>
        <option value="Unpaid">Unpaid</option>
        <option value="Paid">Paid</option>
        <option value="Cancelled">Cancelled</option>
        <option value="Refunded">Refunded</option>
      </select>
    </div>
    <p v-if="loading" class="muted">Loading…</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <div v-else-if="invoices.length === 0" class="card muted">No invoices found.</div>
    <table v-else class="table card">
      <thead>
        <tr><th>Number</th><th>Date</th><th>Due</th><th>Total</th><th>Status</th></tr>
      </thead>
      <tbody>
        <tr v-for="inv in invoices" :key="inv.id">
          <td><RouterLink :to="`/invoices/${inv.id}`">{{ inv.invoicenum || inv.id }}</RouterLink></td>
          <td>{{ inv.date }}</td>
          <td>{{ inv.duedate }}</td>
          <td>{{ inv.total }}</td>
          <td><span class="badge">{{ inv.status }}</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
