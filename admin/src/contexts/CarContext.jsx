import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createCar as apiCreateCar,
  updateCar as apiUpdateCar,
  deleteCar as apiDeleteCar,
  fetchCars as apiFetchCars,
  fetchCarById as apiFetchCarById,
} from '../services/carService';

const CarContext = createContext(null);

const sanitizePayload = (payload) => {
  if (!payload) return {};
  const result = {};

  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (key === 'photos') {
      if (Array.isArray(value) && value.length) {
        result[key] = value;
      }
      return;
    }

    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (!trimmed) return;
      result[key] = trimmed;
      return;
    }

    result[key] = value;
  });

  return result;
};

export const CarProvider = ({ children }) => {
  const [cars, setCars] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'create',
    car: null,
    isLoadingCar: false,
  });

  const loadCars = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const { data } = await apiFetchCars();
      setCars(Array.isArray(data) ? data : []);
    } catch (err) {
      const message = err?.response?.data?.error || err?.message || 'Failed to load cars';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCars();
  }, [loadCars]);

  const closeModal = useCallback(() => {
    setModalState((prev) => ({
      ...prev,
      isOpen: false,
      car: null,
      mode: 'create',
      isLoadingCar: false,
    }));
  }, []);

  const openCreateModal = useCallback(() => {
    setModalState({
      isOpen: true,
      mode: 'create',
      car: null,
      isLoadingCar: false,
    });
  }, []);

  const openEditModal = useCallback(
    async (car) => {
      if (!car) return;

      setModalState({
        isOpen: true,
        mode: 'edit',
        car,
        isLoadingCar: true,
      });

      try {
        const { data } = await apiFetchCarById(car.id);
        setModalState({
          isOpen: true,
          mode: 'edit',
          car: { ...car, ...data },
          isLoadingCar: false,
        });
      } catch (err) {
        console.warn('Failed to fetch full car details:', err);
        setModalState((prev) => ({
          ...prev,
          isLoadingCar: false,
        }));
      }
    },
    []
  );

  const createCar = useCallback(
    async (payload) => {
      const body = sanitizePayload(payload);
      if (!body.photos) {
        throw new Error('Please include at least one photo.');
      }

      try {
        await apiCreateCar(body);
        await loadCars();
        closeModal();
      } catch (err) {
        const message = err?.response?.data?.error || err?.message || 'Failed to create car';
        throw new Error(message);
      }
    },
    [closeModal, loadCars]
  );

  const updateCar = useCallback(
    async (carId, payload) => {
      const body = sanitizePayload(payload);

      try {
        await apiUpdateCar(carId, body);
        await loadCars();
        closeModal();
      } catch (err) {
        const message = err?.response?.data?.error || err?.message || 'Failed to update car';
        throw new Error(message);
      }
    },
    [closeModal, loadCars]
  );

  const deleteCar = useCallback(
    async (carId) => {
      if (!carId) return;

      try {
        await apiDeleteCar(carId);
        setCars((prev) => prev.filter((car) => car.id !== carId));
      } catch (err) {
        const message = err?.response?.data?.error || err?.message || 'Failed to delete car';
        throw new Error(message);
      }
    },
    []
  );

  const submitCar = useCallback(
    async (payload) => {
      if (modalState.mode === 'edit' && modalState.car) {
        await updateCar(modalState.car.id, payload);
      } else {
        await createCar(payload);
      }
    },
    [createCar, modalState, updateCar]
  );

  const value = useMemo(
    () => ({
      cars,
      isLoading,
      error,
      refresh: loadCars,
      deleteCar,
      openCreateModal,
      openEditModal,
      closeModal,
      submitCar,
      isModalOpen: modalState.isOpen,
      modalMode: modalState.mode,
      selectedCar: modalState.car,
      isLoadingSelectedCar: modalState.isLoadingCar,
    }),
    [
      cars,
      isLoading,
      error,
      loadCars,
      deleteCar,
      openCreateModal,
      openEditModal,
      closeModal,
      submitCar,
      modalState,
    ]
  );

  return <CarContext.Provider value={value}>{children}</CarContext.Provider>;
};

export const useCars = () => {
  const context = useContext(CarContext);
  if (!context) {
    throw new Error('useCars must be used within a CarProvider');
  }
  return context;
};
