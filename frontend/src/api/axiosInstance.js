import axios from 'axios';

// 1. Create Axios Instance
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    timeout: 8000,
    headers: {
        'Content-Type': 'application/json'
    }
});

/**
 * 2. Request Interceptor
 * Automatically attaches user credentials to every outgoing request.
 */
api.interceptors.request.use(
    (config) => {
        // Retrieve user context from localStorage (Session persistence)
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.id) {
            // Inject User-Id into custom headers for backend authorization
            config.headers['User-Id'] = user.id;
        }
        console.log('🚀 Sending Request:', config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * 3. Response Interceptor
 * Centralized handling for data extraction and global error management.
 */
api.interceptors.response.use(
    (response) => {
        // Data unwrapping can be performed here if the backend uses a custom envelope
        // e.g., mapping { status: 200, data: [...] } directly to the data array
        console.log('✅ Response Received:', response.status);
        return response;
    },
    (error) => {
        // Global error handling strategy
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    alert("Session expired, please login again.");
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                    break;
                case 404:
                    console.error("Resource not found");
                    break;
                case 500:
                    alert("Server error, please try again later.");
                    break;
                default:
                    console.error("An unexpected error occurred");
            }
        }
        return Promise.reject(error);
    }
);

export default api;