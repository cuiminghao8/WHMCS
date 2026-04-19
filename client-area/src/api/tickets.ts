import { http } from './client';

export type TicketStatus = 'Open' | 'Answered' | 'Customer-Reply' | 'Closed' | 'In Progress' | 'On Hold';

export interface TicketSummary {
  id: number;
  tid: string;
  subject: string;
  status: TicketStatus;
  lastreply: string;
  department: string;
}

export interface TicketReply {
  replyid: number;
  name: string;
  message: string;
  date: string;
  admin?: string;
}

export interface Ticket extends TicketSummary {
  message: string;
  replies: TicketReply[];
}

export interface TicketListQuery {
  status?: TicketStatus;
  limit?: number;
  offset?: number;
}

export const ticketsApi = {
  list: (query: TicketListQuery = {}) =>
    http
      .get<{ tickets: TicketSummary[]; total: number }>('/tickets', { params: query })
      .then((r) => r.data),
  get: (id: number) => http.get<Ticket>(`/tickets/${id}`).then((r) => r.data),
  open: (payload: { deptid: number; subject: string; message: string }) =>
    http.post<{ ticketid: number }>('/tickets', payload).then((r) => r.data),
  reply: (id: number, message: string) =>
    http.post(`/tickets/${id}/replies`, { message }).then(() => undefined),
};
