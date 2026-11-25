import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/",
});

api.interceptors.request.use((config) => {

  const accessToken =
    sessionStorage.getItem("accessToken");

  if (accessToken) {
    config.headers.Authorization =
      `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401
            && !originalRequest._retry) {

            originalRequest._retry = true;

            const refreshToken
                = sessionStorage.getItem("refreshToken");

            const response = await axios.post(
                "http://localhost:8080/api/auth/refresh",
                {refreshToken});

            const newAccessToken
                = response.data.accessToken;

            sessionStorage.setItem("accessToken",
                                   newAccessToken);

            originalRequest.headers.Authorization
                = `Bearer ${newAccessToken}`;

            return api(originalRequest);
        }

        return Promise.reject(error);
    });

export default api;