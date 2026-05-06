import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8002"
});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem("access");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(

    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const refresh =
                localStorage.getItem("refresh");

            try {

                const response = await axios.post(
                    "http://localhost:8003/api/token/refresh/",
                    {
                        refresh
                    }
                );

                localStorage.setItem(
                    "access",
                    response.data.access
                );

                originalRequest.headers.Authorization =
                    `Bearer ${response.data.access}`;

                return api(originalRequest);

            } catch {

                localStorage.clear();

                window.location.href = "/";

            }
        }

        return Promise.reject(error);
    }
);

export default api;