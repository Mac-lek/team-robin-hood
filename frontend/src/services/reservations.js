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

export async function fetchUpcomingReservations(limit = 15) {
  const params = new URLSearchParams({ limit: String(limit) });
  const response = await fetch(`${API_BASE}/api/admin/reservations/upcoming?${params.toString()}`, {
    credentials: 'include',
  });
  const body = await handleResponse(response);
  return Array.isArray(body?.reservations) ? body.reservations : [];
}
