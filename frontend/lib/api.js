import axios from 'axios'

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle auth errors globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── Invoice APIs ──
export const invoiceAPI = {
  getAll:  ()         => API.get('/invoices'),
  getOne:  (id)       => API.get(`/invoices/${id}`),
  create:  (data)     => API.post('/invoices', data),
  update:  (id, data) => API.put(`/invoices/${id}`, data),
  delete:  (id)       => API.delete(`/invoices/${id}`),
  sendEmail: (id)     => API.post(`/invoices/${id}/send`),
}

// ── Auth APIs ──
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login:    (data) => API.post('/auth/login', data),
  me:       ()     => API.get('/auth/me'),
}

// ── Client APIs ──
export const clientAPI = {
  getAll:  ()         => API.get('/clients'),
  create:  (data)     => API.post('/clients', data),
  update:  (id, data) => API.put(`/clients/${id}`, data),
  delete:  (id)       => API.delete(`/clients/${id}`),
}

// ── Upload API ──
export const uploadAPI = {
  logo: (formData) => API.post('/upload/logo', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
}

export default API