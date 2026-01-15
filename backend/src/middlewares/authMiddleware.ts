import jwt,{ JwtPayload } from 'jsonwebtoken'
import User from '~/models/User'
import { Request,Response,NextFunction } from 'express'
interface DecodedToken extends JwtPayload {
  userId: string;
}

export interface AuthRequest extends Request {
  user?: any; 
}
export const protectedRoute = (req: Request,res:Response,next:NextFunction) =>{
  try {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(" ")[1]
    if(!token)
    {
      return res.status(401).json({message:"Không tìm thấy accesstoken"});
    }
    const decoded = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET as string,async (err, decodeUser) =>{
      if(err)
      {
        console.log(err);
        return res.status(403).json({message:"token không hợp lệ hoặc đã hết hạn"});
      }
      const payload = decodeUser as DecodedToken;
      const user = await User.findById(payload.userId);
      if(!user)
      {
        return res.status(404).json({message:"không tìm thấy người dùng"});
      }
      (req as any).user = user;
      next();
    
    })
  } catch (error) {
    console.error(error);
    return res.status(500).json({message:"lỗi hệ thống"});
  }
}