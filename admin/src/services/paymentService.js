import { httpClient } from '../lib/httpClient';

export const fetchAdminPaymentAnalytics = () =>
  httpClient.get('/payment/admin/analytics');
