// Centralized API client untuk komunikasi dengan Rails backend
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

// Helper: get token dari localStorage
const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

// Helper: base fetch wrapper
async function apiFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });

  const data = await res.json();
  if (!res.ok) throw { status: res.status, ...data };
  return data;
}

// ─── Auth ─────────────────────────────────────────────────────
export const authAPI = {
  register: (userData) =>
    apiFetch("/auth/register", { method: "POST", body: JSON.stringify({ user: userData }) }),

  login: (credentials) =>
    apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ user: credentials }) }),

  logout: () => apiFetch("/auth/logout", { method: "DELETE" }),

  me: () => apiFetch("/auth/me"),
};

// ─── Services ─────────────────────────────────────────────────
export const servicesAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/services${query ? `?${query}` : ""}`);
  },
  getOne: (id) => apiFetch(`/services/${id}`),
};

// ─── Barbers ──────────────────────────────────────────────────
export const barbersAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/barbers${query ? `?${query}` : ""}`);
  },
  getOne: (id)   => apiFetch(`/barbers/${id}`),
  getAvailability: (id, date) => apiFetch(`/barbers/${id}/availability?date=${date}`),
};

// ─── Bookings ─────────────────────────────────────────────────
export const bookingsAPI = {
  getAll:  (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/bookings${query ? `?${query}` : ""}`);
  },
  getOne:  (id)  => apiFetch(`/bookings/${id}`),
  create:  (data) =>
    apiFetch("/bookings", { method: "POST", body: JSON.stringify({ booking: data }) }),
  cancel:  (id, reason) =>
    apiFetch(`/bookings/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ booking: { status: "cancelled", cancellation_reason: reason } }),
    }),
};

// ─── Testimonials ─────────────────────────────────────────────
export const testimonialsAPI = {
  getAll:  () => apiFetch("/testimonials"),
  create:  (data) =>
    apiFetch("/testimonials", { method: "POST", body: JSON.stringify({ testimonial: data }) }),
};

// ─── Gallery ──────────────────────────────────────────────────
export const galleryAPI = {
  getAll: (category) =>
    apiFetch(`/galleries${category ? `?category=${category}` : ""}`),
};