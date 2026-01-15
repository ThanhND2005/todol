

import type { Task } from "./task"
import type { User } from "./user"
export interface authState {
    accessToken : string | null,
    user: User | null,
    loading: boolean,
    tasks : Task[] | null,
    clearState : () => void,
    setAccessToken: (accessToken: string) => void,
    signUp : (username: string, password: string, firstName: string, lastName: string) => Promise<void>,
    signIn : (username: string, password: string) => Promise<void>,
    signOut :() => Promise<void>,
    fetchMe: () => Promise<void>,
    refresh: () => Promise<void>,
    updateAvatar: (file : File) => Promise<void>,
    fetchTask: () => Promise<void>,
    addTask: (title: string, detail: string) => Promise<void>,
    deleteTask: (taskId: string) => Promise<void>
}