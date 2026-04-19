import { http } from './client';

export type InvoiceStatus = 'Unpaid' | 'Paid' | 'Cancelled' | 'Refunded' | 'Collections' | 'Draft';

export interface InvoiceSummary {
  id: number;
  invoicenum: string;
  date: string;
  duedate: string;
  total: string;
  status: InvoiceStatus;
}

export interface InvoiceItem {
  id: number;
  description: string;
  amount: string;
}

export interface Invoice extends InvoiceSummary {
  subtotal: string;
  tax: string;
  credit: string;
  items: InvoiceItem[];
}

export interface InvoiceListQuery {
  status?: InvoiceStatus;
  limit?: number;
  offset?: number;
}

export const invoicesApi = {
  list: (query: InvoiceListQuery = {}) =>
    http
      .get<{ invoices: InvoiceSummary[]; total: number }>('/invoices', { params: query })
      .then((r) => r.data),
  get: (id: number) => http.get<Invoice>(`/invoices/${id}`).then((r) => r.data),
};
