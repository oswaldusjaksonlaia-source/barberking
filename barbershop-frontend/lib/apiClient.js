const BASE = "http://localhost:3001/api/v1";

const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

async function call(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export const servicesAPI = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return call(`/services${qs ? "?" + qs : ""}`);
  },
};

export const barbersAPI = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return call(`/barbers${qs ? "?" + qs : ""}`);
  },
  getAvailability: (id, date) =>
    call(`/barbers/${id}/availability?date=${date}`),
};

export const authAPI = {
  login: (body) =>
    call("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  register: (body) =>
    call("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  me: () => call("/auth/me"),
};

export const bookingsAPI = {
  getAll: () => call("/bookings"),
  getOne: (id) => call(`/bookings/${id}`),
  create: (body) =>
    call("/bookings", {
      method: "POST",
      body: JSON.stringify({ booking: body }),
    }),
  cancel: (id) =>
    call(`/bookings/${id}`, { method: "DELETE" }),
};
