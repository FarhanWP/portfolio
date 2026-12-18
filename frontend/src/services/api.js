const TOKEN_KEY = 'farhan_cms_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const token = getToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }

  return data;
}

export const api = {
  getPortfolio: () => request('/api/portfolio'),
  updateProfile: (payload) =>
    request('/api/portfolio/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  updatePortfolioPage: (payload) =>
    request('/api/portfolio/page', { method: 'PUT', body: JSON.stringify(payload) }),
  updateAboutPage: (payload) =>
    request('/api/portfolio/about', { method: 'PUT', body: JSON.stringify(payload) }),

  login: (credentials) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  me: () => request('/api/auth/me'),
  changePassword: (payload) =>
    request('/api/auth/password', { method: 'PUT', body: JSON.stringify(payload) }),

  getAdminProjects: () => request('/api/projects'),
  getProjectBySlug: (slug) => request(`/api/projects/slug/${encodeURIComponent(slug)}`),
  createProject: (payload) =>
    request('/api/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProject: (id) => request(`/api/projects/${id}`, { method: 'DELETE' }),

  createSkill: (payload) =>
    request('/api/skills', { method: 'POST', body: JSON.stringify(payload) }),
  updateSkill: (id, payload) =>
    request(`/api/skills/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSkill: (id) => request(`/api/skills/${id}`, { method: 'DELETE' }),

  createExperience: (payload) =>
    request('/api/experiences', { method: 'POST', body: JSON.stringify(payload) }),
  updateExperience: (id, payload) =>
    request(`/api/experiences/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteExperience: (id) => request(`/api/experiences/${id}`, { method: 'DELETE' }),

  sendMessage: (payload) =>
    request('/api/messages', { method: 'POST', body: JSON.stringify(payload) }),
  getMessages: () => request('/api/messages'),
  toggleMessageRead: (id, read) =>
    request(`/api/messages/${id}`, { method: 'PATCH', body: JSON.stringify({ read }) }),
  deleteMessage: (id) => request(`/api/messages/${id}`, { method: 'DELETE' }),

  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return request('/api/upload', { method: 'POST', body: formData });
  },
  uploadImages: (files) => {
    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append('images', file));
    return request('/api/upload/multiple', { method: 'POST', body: formData });
  },
};
