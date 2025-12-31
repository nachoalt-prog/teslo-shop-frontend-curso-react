import axios from 'axios'

const tesloApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// esto, el interceptor de request, ocurre cada vez que se hace un request al tesloApi
// y básicamente va a revisar si hay un token en localStorage y si hay lo manda
tesloApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config;
})

export { tesloApi }