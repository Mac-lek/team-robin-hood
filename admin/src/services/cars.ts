'use client';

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

export type UpdateCarInput = Partial<Omit<CreateCarInput, 'photos'>> & {
  photos?: File[];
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

function buildFormData(payload: Record<string, string | undefined>, photos: File[] = []) {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });
  photos.forEach((file) => formData.append('photos', file));
  return formData;
}

async function requestWithForm<T>(
  path: string,
  method: 'POST' | 'PUT',
  payload: Record<string, string | undefined>,
  photos: File[] = []
): Promise<T> {
  const formData = buildFormData(payload, photos);
  const response = await fetch(`${API_BASE}${path}`, {
    method,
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
  const { photos, ...rest } = payload;
  return requestWithForm<CarResponse>('/api/admin/cars', 'POST', rest, photos);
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

export async function updateCar(carId: number, payload: UpdateCarInput): Promise<CarResponse> {
  const { photos = [], ...rest } = payload;
  const result = await requestWithForm<{ message: string; car: CarResponse }>(
    `/api/admin/cars/${carId}`,
    'PUT',
    rest,
    photos
  );
  return result.car;
}

export async function deleteCar(carId: number): Promise<void> {
  const response = await fetch(`${API_BASE}/api/admin/cars/${carId}`, {
    method: 'DELETE',
    credentials: 'include',
  });

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // ignore
  }

  if (!response.ok) {
    const message =
      (typeof body === 'object' && body && 'error' in body && (body as any).error) ||
      (typeof body === 'object' && body && 'message' in body && (body as any).message) ||
      'Request failed';
    throw new Error(message);
  }
}
