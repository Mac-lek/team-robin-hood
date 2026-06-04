/**
 * Thin helpers for direct API calls used in test setup/teardown.
 * Keeps test bodies clean — UI tests should test the UI, not re-test the API.
 */
export async function apiPost(request, path, body) {
  const res = await request.post(`${process.env.API_BASE_URL}${path}`, { data: body });
  if (!res.ok()) throw new Error(`API POST ${path} failed: ${res.status()}`);
  return res.json();
}

export async function apiDelete(request, path) {
  const res = await request.delete(`${process.env.API_BASE_URL}${path}`);
  if (!res.ok()) throw new Error(`API DELETE ${path} failed: ${res.status()}`);
}

/** Seed a property and return its id, for tests that need an existing property. */
export async function seedProperty(request, overrides = {}) {
  return apiPost(request, '/api/properties', {
    name: 'Test Property',
    address: '1 Test Street, London, E1 1AA',
    type: 'flat',
    bedrooms: 2,
    rent: 1500,
    ...overrides,
  });
}

/** Seed a tenant and return their id. */
export async function seedTenant(request, propertyId, overrides = {}) {
  return apiPost(request, '/api/tenants', {
    propertyId,
    name: 'Jane Tenant',
    email: `tenant-${Date.now()}@example.com`,
    phone: '07700900000',
    ...overrides,
  });
}
