// axiosconfig
// apiService

import axios, { AxiosError } from "axios"
import { refreshTokens } from "./auth"

const api = axios.create({
    baseURL:"https://rad-sample-project-be-auv6.vercel.app/api/v1"
})

const PUBLIC_ENDPOINTS = ["/auth/login", "auth/register"]

// api.interceptors.request - frontend eken eliyata yanna kalin
// api.interceptors.response - request eka adala thanata yanna kalin
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken")

    const isPublic = PUBLIC_ENDPOINTS.some((url) => config.url?.includes(url))

    if (!isPublic && token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

// Interceptors
api.interceptors.response.use((response) => {
    return response
}, 
async (error: AxiosError) => {
    const originalRequest : any = error.config

    if (
        error.response?.status === 401 && 
        !PUBLIC_ENDPOINTS.some((url) => originalRequest.url?.includes(url)) && 
        !originalRequest._retry
    ) {
        originalRequest._retry = true
        
        try{
            const refreshToken = localStorage.getItem("refreshToken")
            if (!refreshToken) {
                throw new Error("No Refresh Token available")
            }

            const data = await refreshTokens(refreshToken)

            localStorage.setItem("accessToken", data.accessToken)

            originalRequest.headers.Authorization = `Bearer ${data.accessToken}`

            return axios(originalRequest)

        } catch (refreshError) {
            localStorage.removeItem("accessToken")
            localStorage.removeItem("refreshToken")

            window.location.href = "/login"

            console.error(refreshError)
            return Promise.reject(refreshError)
        }
    }
    return Promise.reject(error)
})

export default api