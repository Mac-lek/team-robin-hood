const STORAGE_KEY = 'customerAuth';

export function getStoredCustomer() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to parse stored customer auth', err);
    return null;
  }
}

export function storeCustomerAuth(profile) {
  if (!profile) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function clearCustomerAuth() {
  localStorage.removeItem(STORAGE_KEY);
}
