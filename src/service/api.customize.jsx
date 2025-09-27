import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true
});

// Thêm request interceptor để gửi token
instance.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

// Add a response interceptor
instance.interceptors.response.use(
  function (response) {
    if(response?.data?.data) return response.data;
    return response;
  }, 
  function (error) {
    if (error?.response?.status === 401) {
      // Unauthorized: redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      localStorage.removeItem('userRole');
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }
    if(error?.response?.data) return error.response.data
    return Promise.reject(error);
  }
);

export default instance;