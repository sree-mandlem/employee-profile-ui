import axios from 'axios';

const apiClient = axios.create({
    baseURL: '/api', // use Vite proxy
});

apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;
