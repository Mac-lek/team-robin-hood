import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchUsers } from '../services/userService';

export const useAdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const loadUsers = useCallback(async (nextPage = page) => {
    setIsLoading(true);
    setError('');

    try {
      const { data } = await fetchUsers({ page: nextPage });
      setUsers(Array.isArray(data?.users) ? data.users : []);
      setPage(data?.page || nextPage);
      setPages(data?.pages || 1);
      setTotal(data?.total || 0);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        'Failed to load users.';
      setError(message);
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadUsers(1);
  }, [loadUsers]);

  const value = useMemo(
    () => ({
      users,
      isLoading,
      error,
      page,
      pages,
      total,
      refresh: loadUsers,
    }),
    [users, isLoading, error, page, pages, total, loadUsers]
  );

  return value;
};
