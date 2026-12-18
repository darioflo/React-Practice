import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});
const apiDrinks = axios.create({
  baseURL: 'https://www.thecocktaildb.com/api/json/v1/1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(config => {
  config.headers['X-App-Source'] = 'React-Logic-Lab';
  return config;
});

api.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;

      if (status === 401) {
        console.log('Usuario no identificado');
      }
      if (status === 403) {
        console.log('Usuario sin permisos');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
export { apiDrinks };
