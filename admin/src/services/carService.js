import { httpClient } from '../lib/httpClient';

const buildFormData = (payload = {}) => {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (key === 'photos' && Array.isArray(value)) {
      value.forEach((file) => {
        if (file instanceof File) {
          formData.append('photos', file);
        }
      });
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => formData.append(key, item));
      return;
    }

    formData.append(key, value);
  });

  return formData;
};

export const fetchCars = () => httpClient.get('/cars');

export const fetchCarById = (id) => httpClient.get(`/cars/${id}`);

export const createCar = (payload) => {
  const formData = buildFormData(payload);
  return httpClient.post('/cars', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const updateCar = (id, payload) => {
  const formData = buildFormData(payload);
  return httpClient.put(`/cars/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const deleteCar = (id) => httpClient.delete(`/cars/${id}`);
