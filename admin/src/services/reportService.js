import { httpClient } from '../lib/httpClient';

export const fetchSummaryReport = () =>
  httpClient.get('/admin/reports/summary');

export const fetchRevenueReport = () =>
  httpClient.get('/admin/reports/revenue');

export const fetchBookingsReport = () =>
  httpClient.get('/admin/reports/bookings');
