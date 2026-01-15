
import api from "@/lib/axios";



export const authService = {
    signUp: async (username : string, password: string, firstName: string, lastName: string) =>{
        const res = await api.post('/auth/signup',{username,password,firstName,lastName},{withCredentials: true})
        return res.data
    },
    signIn: async (username: string, password: string) =>{
        const res = await api.post('/auth/signin',{username,password},{withCredentials:true})
        return res.data
    },
    signOut: async () =>{
        return api.post('/auth/signout',{},{withCredentials:true})
    },
    fetchMe: async () =>{
        const res = await api.get('/users/fetchMe',{withCredentials:true})
        return res.data.user
    },
    refresh: async () =>{
        const res = await api.post('/auth/refresh',{},{withCredentials:true})
        return res.data.accessToken
    },
    updateAvatar: async (file : File) =>{
        const formData = new FormData()
        formData.append('avatar',file)
        const res = await api.patch('users/upAvatar',formData,{withCredentials:true})
        return res.data
    },
    fetchTask : async () =>{
        const res = await api.get('task/taskMe',{withCredentials:true})
        return res.data.tasks
    },
    addTask : async (title :string, detail: string) =>{
        const res = await api.post('task/add',{title,detail},{withCredentials:true})
        return res.data
    },
    deleteTask : async (taskId: string) =>{
        return api.delete('task/delete',{data:{taskId},withCredentials: true})
    }
}