<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { invoicesApi, type Invoice } from '../api/invoices';

const props = defineProps<{ id: string }>();
const invoice = ref<Invoice | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

async function load() {
  loading.value = true;
  error.value = null;
  try {
    invoice.value = await invoicesApi.get(Number(props.id));
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load invoice.';
  } finally {
    loading.value = false;
  }
}

onMounted(load);
watch(() => props.id, load);
</script>

<template>
  <p v-if="loading" class="muted">Loading…</p>
  <p v-else-if="error" class="error">{{ error }}</p>
  <div v-else-if="invoice" class="stack">
    <div class="row" style="justify-content:space-between">
      <h1 style="margin:0">Invoice {{ invoice.invoicenum || invoice.id }}</h1>
      <span class="badge">{{ invoice.status }}</span>
    </div>
    <div class="card stack">
      <div class="row" style="gap:32px">
        <div><div class="muted">Date</div><div>{{ invoice.date }}</div></div>
        <div><div class="muted">Due</div><div>{{ invoice.duedate }}</div></div>
        <div><div class="muted">Total</div><div>{{ invoice.total }}</div></div>
      </div>
    </div>
    <table class="table card">
      <thead><tr><th>Description</th><th style="text-align:right">Amount</th></tr></thead>
      <tbody>
        <tr v-for="item in invoice.items" :key="item.id">
          <td>{{ item.description }}</td>
          <td style="text-align:right">{{ item.amount }}</td>
        </tr>
      </tbody>
      <tfoot>
        <tr><td class="muted">Subtotal</td><td style="text-align:right">{{ invoice.subtotal }}</td></tr>
        <tr><td class="muted">Tax</td><td style="text-align:right">{{ invoice.tax }}</td></tr>
        <tr><td class="muted">Credit</td><td style="text-align:right">{{ invoice.credit }}</td></tr>
        <tr><td><strong>Total</strong></td><td style="text-align:right"><strong>{{ invoice.total }}</strong></td></tr>
      </tfoot>
    </table>
  </div>
</template>
