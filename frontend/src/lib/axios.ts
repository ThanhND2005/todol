import { useAuthStore } from '@/stores/useAuthStore'
import axios from 'axios'



const api = axios.create({
    baseURL: import.meta.env.MODE === 'development' ? 'http://localhost:5001/api' : '/api',
    withCredentials: true
})
//gan access token vao tat ca request
api.interceptors.request.use((config) =>{
    const {accessToken} = useAuthStore.getState()
    if(accessToken)
    {
        config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
})
//tu dong goi api sau khi access token het han 
api.interceptors.response.use((res) => res,async (error) => {
    const originalRequest = error.config
    if(originalRequest.url.includes("/auth/signin") || originalRequest.url.includes("/auth/signup") ||originalRequest.url.includes("/auth/refresh"))
    {
        return Promise.reject(error);
    }
    if(error.respone?.status === 403)
    {
        try {
            const res = await api.post("/auth/refresh",{},{withCredentials:true})
            const newAccessToken = res.data.accessToken;
            useAuthStore.getState().setAccessToken(newAccessToken)
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
        } catch (refreshError) {
            console.error(refreshError)
            useAuthStore.getState().clearState()
            return Promise.reject(refreshError)
        }
    }
    return Promise.reject(error)
})
export default api