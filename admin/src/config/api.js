const buildBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (!envUrl) {
    return 'http://localhost:4000/api';
  }

  try {
    const url = new URL(envUrl);
    const cleaned = url.toString().replace(/\/$/, '');
    return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
  } catch (error) {
    console.warn('Invalid VITE_API_BASE_URL provided, falling back to default.', error);
    return 'http://localhost:4000/api';
  }
};

export const API_BASE_URL = buildBaseUrl();
