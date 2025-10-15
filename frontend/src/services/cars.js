const API_BASE =
  (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

async function handleResponse(response) {
  let body;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const message =
      (body && (body.message || body.error)) ||
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }
  return body;
}

export async function fetchAllCars() {
  const response = await fetch(`${API_BASE}/api/cars`, {
    credentials: 'include',
  });
  return handleResponse(response);
}

export async function fetchAvailableCars({ pickupAddress, pickupAt, dropoffAt, page = 1, limit = 20 }) {
  const params = new URLSearchParams({
    startDate: pickupAt,
    endDate: dropoffAt,
    page: String(page),
    limit: String(limit),
  });

  if (pickupAddress) {
    params.set('pickupLocation', pickupAddress);
  }

  const response = await fetch(`${API_BASE}/api/reservation/cars/available?${params.toString()}`, {
    credentials: 'include',
  });
  return handleResponse(response);
}

export async function fetchCarById(id) {
  const response = await fetch(`${API_BASE}/api/cars/${id}`, {
    credentials: 'include',
  });
  return handleResponse(response);
}

export async function createReservation(payload) {
  const response = await fetch(`${API_BASE}/api/reservation/createreservation`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}
