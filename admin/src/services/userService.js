import { httpClient } from '../lib/httpClient';

export const fetchUsers = ({ page = 1, limit = 20, search = '' } = {}) =>
  httpClient.get('/user/all', {
    params: { page, limit, search },
  });
