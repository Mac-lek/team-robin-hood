import { useEffect, useState } from 'react';
import { fetchCars } from '../services/cars';

export function useFleetMetrics({ refreshInterval = 60000 } = {}) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let intervalId;

    const load = async () => {
      try {
        if (!active) return;
        setLoading(true);
        const data = await fetchCars();
        if (active) {
          setCars(data);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Failed to fetch fleet metrics');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    if (refreshInterval > 0) {
      intervalId = window.setInterval(load, refreshInterval);
    }

    return () => {
      active = false;
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [refreshInterval]);

  const totals = cars.reduce(
    (acc, car) => {
      const status = car.status || 'unknown';
      acc.total += 1;
      if (status === 'available') acc.available += 1;
      if (status === 'maintenance') acc.maintenance += 1;
      if (status === 'unavailable') acc.reserved += 1;
      const typeKey = car.carType || 'other';
      acc.byType[typeKey] = (acc.byType[typeKey] || 0) + 1;
      return acc;
    },
    { total: 0, available: 0, maintenance: 0, reserved: 0, byType: {} }
  );

  return { cars, metrics: totals, loading, error };
}
