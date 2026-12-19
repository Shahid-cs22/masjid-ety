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

export async function createAnnouncement(payload) {
  return request('/api/announcements', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function updateAnnouncement(id, payload) {
  return request(`/api/announcements/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function deleteAnnouncement(id) {
  return request(`/api/announcements/${id}`, {
    method: 'DELETE'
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
