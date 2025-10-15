'use client';

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  'http://localhost:3000';

export type UpcomingReservation = {
  id: number;
  startDate: string;
  endDate: string;
  status: string;
  pickupLocation: string;
  dropoffLocation: string;
  reservationType: string;
  createdAt: string;
  car: {
    id: number;
    make: string;
    model: string;
    year: number;
    photos?: string[] | null;
    location?: string;
  };
  user: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
  };
};

export async function fetchUpcomingReservations(limit = 15): Promise<UpcomingReservation[]> {
  const url = `${API_BASE}/api/admin/reservations/upcoming?limit=${limit}`;
  const response = await fetch(url, {
    method: 'GET',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Failed to load upcoming reservations');
  }

  const body = await response.json();
  return body.reservations ?? [];
}
