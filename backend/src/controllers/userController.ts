import { Request,Response,NextFunction } from "express"
import User from "~/models/User";
export const authMe = async (req: Request, res: Response) =>{
  try {
    const user = (req as any).user;
    return res.status(200).json({user})

  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"Lỗi hệ thống"})
  }
}
export const upAvatar = async (req : Request, res : Response) =>{
  if(req.file)
  {
    const avatarUrl = req.file.path
    try {
      await User.findByIdAndUpdate({_id : (req as any).user._id},{avatarUrl});
      return res.sendStatus(204);
    } catch (error) {
      console.log(error);
      return res.status(500).json({message:"Lỗi hệ thống"})
    }
  }
}
export const getWeather = async (req: Request,res : Response) =>{
  const url = "https://api.openweathermap.org/data/2.5/weather?q=h%C3%A0%20n%E1%BB%99i&appid=c34d0b30de706ed953190741dcd852f2&units=metric&lang=vi";
  const weth = await fetch(url);
  const weather = await (weth as any).json();
  return res.status(200).json({weather})
}
export const getAqi = async (req : Request, res: Response) =>{
  const url ="https://api.waqi.info/feed/A573400/?token=383e6bef50d0ff5818216f0adcf224a976a4c03d";
  const respone  = await fetch(url);
  const aqi  =  await respone.json();
  return res.status(200).json({aqi})
}