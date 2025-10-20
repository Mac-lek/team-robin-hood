import { httpClient } from '../lib/httpClient';

export const fetchReservations = () =>
  httpClient.get('/admin/reservations/all');

export const cancelReservation = (reservationId) =>
  httpClient.post(`/reservations/${reservationId}/cancel`);

export const reassignReservation = (reservationId, payload) =>
  httpClient.put(`/admin/reservations/${reservationId}/reassign`, payload);
