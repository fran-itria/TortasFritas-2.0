import axios from 'axios'

const baseURL = import.meta.env.VITE_API_LOCAL

if (!baseURL) {
  console.warn('Falta VITE_API_LOCAL en apps/web/.env')
}

/** Cliente HTTP de toda la web. Usar este en lugar de importar axios directo. */
export const api = axios.create({ baseURL })
