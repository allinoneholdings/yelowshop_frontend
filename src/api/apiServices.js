import axios from "axios";
//import showToast from "../utils/toast";

const BASE_URL = process.env.VITE_API_BASE_UR;

const apiServiceInstance = axios.create({
    baseURL: `${BASE_URL}`,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor for adding authorization headers
apiServiceInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for handling responses and errors
apiServiceInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            if (error.response.status === 401) {
                console.error("Unauthorized. You cannot make this request");
                //showToast("error", "Unauthorized. You cannot make this request");
                // Redirect to login or handle unauthorized
            }
        } else if (error.request) {
            console.error("Network error. Please try again later.");
            //showToast("error", "Network error. Please try again later.");
        } else {
            console.error("An unexpected error occurred:", error.message);
            // showToast("error", error.message);
        }

        return Promise.reject(error);
    }
);

const apiService = {
    get: (url, params = {}) => apiServiceInstance.get(url, { params }),
    post: (url, data = {}, config = {}) => apiServiceInstance.post(url, data, config),
    put: (url, data = {}, config = {}) => apiServiceInstance.put(url, data, config),
    patch: (url, data = {}, config = {}) => apiServiceInstance.patch(url, data, config),
    delete: (url, config = {}) => apiServiceInstance.delete(url, config),
};

export default apiService;
