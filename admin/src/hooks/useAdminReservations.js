import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchReservations } from '../services/reservationService';

export const useAdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const loadReservations = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const { data } = await fetchReservations();
      const list = Array.isArray(data?.reservations)
        ? data.reservations
        : Array.isArray(data)
        ? data
        : [];
      setReservations(list);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        'Failed to load reservations.';
      setError(message);
      setReservations([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReservations();
  }, [loadReservations]);

  const value = useMemo(
    () => ({ reservations, isLoading, error, refresh: loadReservations }),
    [reservations, isLoading, error, loadReservations]
  );

  return value;
};
