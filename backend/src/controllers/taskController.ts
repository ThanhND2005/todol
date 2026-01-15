import { Request, Response } from "express"
import Task from "~/models/Task"
import User from "~/models/User"
export const fetchTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await Task.find({ userId: (req as any).user._id });
    return res.status(200).json({ tasks })
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
}
export const addTask = async (req: Request, res: Response) => {
  try {
    const { title, detail } = req.body;
    const user = (req as any).user;
    if(!user)
    {
      return res.status(404).json({message:"không có thông tin người dùng"})
    }
    await Task.create({
      userId: (req as any).user._id,
      title,
      detail
    })
    return res.sendStatus(204);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
}
export const deleteTask = async (req : Request, res : Response) =>{
  try {
    const {taskId} = req.body;
    await Task.deleteOne({_id : taskId});
    return res.sendStatus(204);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Lỗi hệ thống" });
  }
}