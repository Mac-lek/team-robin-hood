'use client';

import { AdminUser } from './adminAuth';

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  'http://localhost:3000';

export type CreateCarInput = {
  make: string;
  model: string;
  year: string;
  color: string;
  licensePlate: string;
  vin: string;
  mileage: string;
  transmission: 'automatic' | 'manual';
  fuelType: 'gasoline' | 'diesel' | 'electric' | 'hybrid' | 'other';
  dailyRate: string;
  weeklyRate?: string;
  monthlyRate?: string;
  carType: 'sedan' | 'suv' | 'hatchback' | 'truck' | 'coupe' | 'convertible' | 'van' | 'wagon' | 'other';
  tag: 'economy' | 'business' | 'luxury' | 'family' | 'lifestyle';
  status: 'available' | 'unavailable' | 'maintenance';
  location: string;
  description?: string;
  photos: File[];
};

export type CarResponse = {
  id: number;
  make: string;
  model: string;
  year: number;
  color: string;
  carType: string;
  dailyRate: string;
  location: string;
  photos: string[] | null;
  status: string;
  tag: string;
};

async function postForm<T>(path: string, formData: FormData): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // ignore parse errors
  }

  if (!response.ok) {
    const message =
      (typeof body === 'object' && body && 'error' in body && (body as any).error) ||
      (typeof body === 'object' && body && 'message' in body && (body as any).message) ||
      'Request failed';
    throw new Error(message);
  }

  return body as T;
}

export async function createCar(payload: CreateCarInput): Promise<CarResponse> {
  const formData = new FormData();
  formData.append('make', payload.make);
  formData.append('model', payload.model);
  formData.append('year', payload.year);
  formData.append('color', payload.color);
  formData.append('licensePlate', payload.licensePlate);
  formData.append('vin', payload.vin);
  formData.append('mileage', payload.mileage);
  formData.append('transmission', payload.transmission);
  formData.append('fuelType', payload.fuelType);
  formData.append('dailyRate', payload.dailyRate);
  if (payload.weeklyRate) formData.append('weeklyRate', payload.weeklyRate);
  if (payload.monthlyRate) formData.append('monthlyRate', payload.monthlyRate);
  formData.append('carType', payload.carType);
  formData.append('tag', payload.tag);
  formData.append('status', payload.status);
  formData.append('location', payload.location);
  if (payload.description) formData.append('description', payload.description);
  payload.photos.forEach((file) => formData.append('photos', file));

  return postForm<CarResponse>('/api/admin/cars', formData);
}

export async function fetchCars(): Promise<CarResponse[]> {
  const response = await fetch(`${API_BASE}/api/cars`, {
    method: 'GET',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error('Failed to load cars');
  }
  return response.json();
}
