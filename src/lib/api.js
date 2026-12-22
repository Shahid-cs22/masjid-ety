const API_BASE = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://masjid-ety.onrender.com' : '')
).replace(/\/+$/, '');

export function resolveMediaUrl(src) {
  if (!src) return '';
  if (src.startsWith('/uploads/') && API_BASE) {
    return `${API_BASE}${src}`;
  }
  return src;
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 500 && !data.error && !API_BASE) {
      throw new Error('Backend server is not running on port 5000. Start it with: npm run server');
    }
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchAnnouncements() {
  const data = await request('/api/announcements');
  return data.announcements || [];
}

function getAdminAuthHeader(token) {
  const activeToken = token || (typeof window !== 'undefined' ? localStorage.getItem('masjid_ety_admin_token') : '');
  return activeToken ? { Authorization: `Bearer ${activeToken}` } : {};
}

export async function createAnnouncement(payload, token) {
  return request('/api/announcements', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAdminAuthHeader(token) },
    body: JSON.stringify(payload)
  });
}

export async function updateAnnouncement(id, payload, token) {
  return request(`/api/announcements/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...getAdminAuthHeader(token) },
    body: JSON.stringify(payload)
  });
}

export async function deleteAnnouncement(id, token) {
  return request(`/api/announcements/${id}`, {
    method: 'DELETE',
    headers: getAdminAuthHeader(token)
  });
}

export async function fetchGalleryItems() {
  const data = await request('/api/gallery');
  return data.items || [];
}

export async function sendGalleryOtp(email) {
  return request('/api/gallery/send-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
}

export async function verifyGalleryOtp(email, otp) {
  return request('/api/gallery/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp })
  });
}

export async function uploadGalleryItem(formData, token) {
  return request('/api/gallery', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  });
}

export async function submitContactMessage(payload) {
  return request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function subscribeWebsite(payload) {
  return request('/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function sendSubscribeOtp(email) {
  return request('/api/subscribe/send-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
}

export async function verifySubscribeOtp(payload) {
  return request('/api/subscribe/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function deleteGalleryItem(id, token) {
  return request(`/api/gallery/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function adminLogin(email, password) {
  return request('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
}

export async function adminVerifyOtp(email, otp) {
  return request('/api/admin/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp })
  });
}

export async function fetchAdminDashboard(token) {
  return request('/api/admin/dashboard', {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function deleteAdminContact(id, token) {
  return request(`/api/admin/contacts/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function deleteAdminSubscriber(id, token) {
  return request(`/api/admin/subscribers/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function loginSubscriber(email, password) {
  return request('/api/subscribe/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
}

export async function forgotSubscriberPassword(email) {
  return request('/api/subscribe/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
}

export async function resetSubscriberPassword(payload) {
  return request('/api/subscribe/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function forgotAdminPassword(email) {
  return request('/api/admin/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
}

export async function resetAdminPassword(payload) {
  return request('/api/admin/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function updateGalleryItem(id, payload, token) {
  return request(`/api/gallery/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
}

export async function fetchSiteContent() {
  const data = await request('/api/site-content');
  return data.siteContent || {};
}

export async function updateSiteContent(payload, token) {
  return request('/api/admin/site-content', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
}
