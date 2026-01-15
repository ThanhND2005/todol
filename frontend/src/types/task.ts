export interface Task { 
    _id : string,
    userId: string, 
    title: string, 
    detail: string, 
    createdAt?: string, 
    updatedAt?: string
}