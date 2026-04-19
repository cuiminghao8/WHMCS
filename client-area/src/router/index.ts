import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', redirect: '/invoices' },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue'), meta: { public: true } },
  { path: '/invoices', name: 'invoices', component: () => import('../views/InvoicesView.vue') },
  { path: '/invoices/:id', name: 'invoice', component: () => import('../views/InvoiceDetailView.vue'), props: true },
  { path: '/tickets', name: 'tickets', component: () => import('../views/TicketsView.vue') },
  { path: '/tickets/new', name: 'ticket-new', component: () => import('../views/TicketNewView.vue') },
  { path: '/tickets/:id', name: 'ticket', component: () => import('../views/TicketDetailView.vue'), props: true },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to: RouteLocationNormalized) => {
  const auth = useAuthStore();
  await auth.hydrate();
  if (to.meta.public) {
    if (to.name === 'login' && auth.isAuthenticated) return { name: 'invoices' };
    return true;
  }
  if (!auth.isAuthenticated) return { name: 'login', query: { redirect: to.fullPath } };
  return true;
});
