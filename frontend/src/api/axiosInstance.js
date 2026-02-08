import axios from 'axios';

// 1. 创建实例
const api = axios.create({
    baseURL: 'http://localhost:8080/api', // 以后请求只需写 '/cars'
    timeout: 8000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// 2. 请求拦截器 (Request Interceptor)
api.interceptors.request.use(
    (config) => {
        // 场景：如果本地存了用户信息，每次请求都带上用户的 ID 或 Token
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.id) {
            // 可以在自定义 Header 中携带，或者作为参数（取决于后端设计）
            config.headers['User-Id'] = user.id;
        }
        console.log('🚀 Sending Request:', config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. 响应拦截器 (Response Interceptor)
api.interceptors.response.use(
    (response) => {
        // 如果后端返回的数据包裹在多层里面，可以在这里脱壳
        // 比如后端返回 { status: 200, data: [...] }，这里直接返回 response.data
        console.log('✅ Response Received:', response.status);
        return response;
    },
    (error) => {
        // 统一错误处理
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