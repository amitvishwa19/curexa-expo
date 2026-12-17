import axios from "axios";
import * as SecureStore from 'expo-secure-store';
import { baseApi } from "./api";
import { storageKey } from '~/utils/constants';
import { getSession, saveSession, clearSession } from '~/utils/authStorage';

const BASEURL = baseApi;

const instance = axios.create({
    baseURL: BASEURL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 30000,
});

let refreshPromise = null;

async function refreshAccessToken() {
    const session = await getSession();
    const refreshToken = session?.refreshToken;
    if (!refreshToken) return null;

    const { data } = await axios.post(`${BASEURL}/auth/refresh`, { refreshToken }, { timeout: 30000 });
    if (!data?.accessToken) return null;

    await saveSession({
        ...(session.user || {}),
        accessToken: data.accessToken,
        refreshToken: data.refreshToken || refreshToken,
    });

    await SecureStore.setItemAsync(storageKey.ACCESSTOKEN, data.accessToken);

    return data.accessToken;
}

instance.interceptors.request.use(
    async (config) => {
        try {
            const token = await SecureStore.getItemAsync(storageKey.ACCESSTOKEN);
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error fetching token in axios interceptor:', error);
        }
        return config;
    },
    (error) => Promise.reject(error)
);

instance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error?.config;
        const status = error?.response?.status;

        const isRefreshCall = originalRequest?.url?.includes('/auth/refresh');

        if (status === 401 && !originalRequest?._retry && !isRefreshCall) {
            originalRequest._retry = true;

            try {
                refreshPromise = refreshPromise || refreshAccessToken();
                const newToken = await refreshPromise;
                refreshPromise = null;

                if (newToken) {
                    originalRequest.headers = originalRequest.headers || {};
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    return instance(originalRequest);
                }
            } catch (refreshError) {
                refreshPromise = null;
                await clearSession();
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default instance;
