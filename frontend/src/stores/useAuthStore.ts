
import {create} from 'zustand'
import {toast} from 'sonner'
import { authService } from '@/services/authService';
import type { authState } from '@/types/store';


export const useAuthStore = create<authState>((set,get) =>({
    accessToken :null,
    user: null,
    loading:false,
    tasks: null,
    setAccessToken: (accessToken) =>{
        set({accessToken})
    },
    clearState : () =>{
        set({accessToken:null,user:null,loading:false,tasks:null})
    },
    signUp : async (username, password, firstName, lastName) => {
        try {
            set({loading : true})
            await authService.signUp(username,password,firstName,lastName)
            toast.success("Đăng kí thành công, bạn sẽ được chuyển sang trang đăng nhập !")
        } catch (error) {
            console.error(error)
            toast.error("Đăng kí thất bại")
        }
        finally {
            set({loading : false})
        }
    },
    signIn: async (username, password) =>{
        try {
            set({loading: true})
            const {accessToken} = await authService.signIn(username,password);
            set({accessToken})
            get().fetchMe()
            get().fetchTask()
            toast.success("Đăng nhập thành công")
        } catch (error) {
            console.error(error);
            toast.error("Đăng nhập thất bại")
        }
        finally{
            set({loading:false})
        }
    },
    signOut : async () =>{
        try {
            get().clearState();
            await authService.signOut();
            toast.success("Logout thành công")
        } catch (error) {
            console.error(error)
            toast.error("Có lỗi xảy ra khi đăng xuất")
        }
    },
    fetchMe : async() =>{
        try {
            set({loading:true})
            const user = await authService.fetchMe();
            set({user})

        } catch (error) {
            console.error(error)
            get().clearState()
            toast.error("Lấy thông tin thất bại")
        }
        finally{
            set({loading:true})
        }
    },
    refresh: async () =>{
        try {
            set({loading:true})
            const {user,tasks, fetchTask,fetchMe} = get() 
            const accessToken = await authService.refresh();
            set({accessToken})
            if(!user)
            {
                await fetchMe()
            }
            if(!tasks)
            {
                await fetchTask()
            }
        } catch (error) {
            console.error(error);
            get().clearState()
        }
        finally
        {
            set({loading:false})
        }
    },
    updateAvatar : async (file) => {
        try {
           set({loading:true})
           const {user,fetchMe} = get()
           await authService.updateAvatar(file)
           set({user:null})
           await fetchMe()
           toast.success("Cập nhập ảnh đại diện thành công")

        } catch (error) {
            console.error(error)
            toast.error("Lỗi khi cập nhập ảnh đại diện")
        }
        finally{
            set({loading:false})
        }
    },
    fetchTask: async () =>{
        try {
            set({loading: true})
            const tasks = await authService.fetchTask();
            console.log("Lấy task thành công")
            set({tasks})

        } catch (error) {
            console.log(error)
            toast.error("Lấy thông tin task thất bại")
        }
        finally
        {
            set({loading:false})
        }
    },
    addTask: async (title, detail) =>{
        try {
            set({loading: true});
            await authService.addTask(title,detail)
            set({tasks: null})
            get().fetchTask()
            toast.success("Thêm task mới thành công")
        } catch (error) {
            console.log(error)
            get().clearState()
            toast.error("Thêm task thất bại")
        }
        finally{
            set({loading:false})
        }
    },
    deleteTask : async(taskId) =>{
        try {
            set({loading:true})
            await authService.deleteTask(taskId);
            set({tasks:null})
            get().fetchTask()
            toast.success("Giỏi quá")
        } catch (error) {
            console.error(error);
            get().clearState()
            toast.error("Xóa task thất bại")
        }
        finally {
            set({loading:false})
            
        }
    }
}))