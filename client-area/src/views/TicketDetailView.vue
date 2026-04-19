<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { ticketsApi, type Ticket } from '../api/tickets';

const props = defineProps<{ id: string }>();
const ticket = ref<Ticket | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const reply = ref('');
const sending = ref(false);
const replyError = ref<string | null>(null);

async function load() {
  loading.value = true;
  error.value = null;
  try {
    ticket.value = await ticketsApi.get(Number(props.id));
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load ticket.';
  } finally {
    loading.value = false;
  }
}

async function sendReply() {
  if (!reply.value.trim()) return;
  sending.value = true;
  replyError.value = null;
  try {
    await ticketsApi.reply(Number(props.id), reply.value);
    reply.value = '';
    await load();
  } catch (err) {
    replyError.value = err instanceof Error ? err.message : 'Failed to send reply.';
  } finally {
    sending.value = false;
  }
}

onMounted(load);
watch(() => props.id, load);
</script>

<template>
  <p v-if="loading" class="muted">Loading…</p>
  <p v-else-if="error" class="error">{{ error }}</p>
  <div v-else-if="ticket" class="stack">
    <div class="row" style="justify-content:space-between">
      <h1 style="margin:0">{{ ticket.subject }}</h1>
      <span class="badge">{{ ticket.status }}</span>
    </div>
    <div class="muted">#{{ ticket.tid }} · {{ ticket.department }}</div>

    <article class="card stack">
      <div class="muted">Opened by you</div>
      <div style="white-space:pre-wrap">{{ ticket.message }}</div>
    </article>

    <article
      v-for="r in ticket.replies"
      :key="r.replyid"
      class="card stack"
    >
      <div class="muted">{{ r.admin || r.name }} · {{ r.date }}</div>
      <div style="white-space:pre-wrap">{{ r.message }}</div>
    </article>

    <form class="card stack" @submit.prevent="sendReply">
      <label>
        Reply
        <textarea v-model="reply" rows="5" required></textarea>
      </label>
      <p v-if="replyError" class="error">{{ replyError }}</p>
      <button type="submit" :disabled="sending || !reply.trim()">
        {{ sending ? 'Sending…' : 'Send reply' }}
      </button>
    </form>
  </div>
</template>
